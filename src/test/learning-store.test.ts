import { beforeEach, describe, expect, it, vi } from "vitest";

function saved() {
  const raw = window.localStorage.getItem("eloquence:v1");
  if (!raw) throw new Error("Progress was not saved");
  return JSON.parse(raw) as import("@/lib/store").AppState;
}

beforeEach(() => {
  window.localStorage.clear();
  vi.resetModules();
});

describe("integrated learning persistence", () => {
  it("migrates existing profiles and progress without losing their rewards", async () => {
    window.localStorage.setItem(
      "eloquence:v1",
      JSON.stringify({
        profile: { name: "Learner", companion: "fox", createdAt: "2026-01-01" },
        theme: "night-shade",
        progress: {
          completedLevels: [1],
          xp: 80,
          badges: ["Wordwood Explorer"],
          certificateId: "existing-id",
        },
      }),
    );
    const { actions } = await import("@/lib/store");
    actions.recordQuizAnswer(2, 1, true);
    expect(saved().profile?.companion).toBe("fox");
    expect(saved().theme).toBe("night-shade");
    expect(saved().progress).toMatchObject({
      completedLevels: [1],
      xp: 80,
      badges: ["Wordwood Explorer"],
      certificateId: "existing-id",
    });
    expect(saved().learning.currentStreak).toBe(1);
  });
  it("persists streaks, highest streak, assignments and attempts across refreshes", async () => {
    const { actions } = await import("@/lib/store");
    actions.assignCategory(1, 1, "Vocabulary");
    for (let index = 0; index < 3; index++) actions.recordQuizAnswer(1, index + 1, true);
    vi.resetModules();
    const reloaded = await import("@/lib/store");
    reloaded.actions.touchActivity();
    expect(saved().learning).toMatchObject({
      currentStreak: 3,
      highestStreak: 3,
      streakBadges: [3],
      categories: { "1:1": "Vocabulary" },
      answers: { "1:1": { attempted: 1, correct: 1, incorrect: 0 } },
    });
    reloaded.actions.recordQuizAnswer(2, 1, true);
    expect(saved().learning.currentStreak).toBe(4);
  });
  it("keeps all five streak badges separate from level badges, XP and completion", async () => {
    const { actions } = await import("@/lib/store");
    for (let index = 0; index < 20; index++) actions.recordQuizAnswer(1, (index % 10) + 1, true);
    expect(saved().learning.streakBadges).toEqual([3, 5, 10, 15, 20]);
    expect(saved().progress).toEqual({ completedLevels: [], xp: 0, badges: [] });
    actions.completeLevel(1, 100, "Wordwood Explorer");
    actions.completeLevel(1, 100, "Wordwood Explorer");
    expect(saved().progress).toMatchObject({
      completedLevels: [1],
      xp: 100,
      badges: ["Wordwood Explorer"],
    });
    expect(saved().learning.currentStreak).toBe(20);
    expect(saved().progress.certificateId).toBeUndefined();
  });
  it("does not record missing questions or assignments for absent levels", async () => {
    const { actions } = await import("@/lib/store");
    actions.touchActivity();
    actions.recordQuizAnswer(15, 1, true);
    actions.assignCategory(15, 1, "Grammar");
    expect(saved().learning.answers).toEqual({});
    expect(saved().learning.categories).toEqual({});
    expect(saved().learning.currentStreak).toBe(0);
  });
  it("reset clears learning history along with the original profile and progress", async () => {
    const { actions } = await import("@/lib/store");
    actions.recordQuizAnswer(1, 1, true);
    actions.resetAll();
    expect(saved().learning.currentStreak).toBe(0);
    expect(saved().learning.answers).toEqual({});
    expect(saved().profile).toBeNull();
    expect(saved().progress.xp).toBe(0);
  });
});
