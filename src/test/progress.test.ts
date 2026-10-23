import { beforeEach, describe, expect, it, vi } from "vitest";
import { hasCompletedJourney, completedLevelCount, isLevelUnlocked } from "@/lib/levels";

beforeEach(() => { window.localStorage.clear(); vi.resetModules(); });

const read = () => JSON.parse(window.localStorage.getItem("eloquence:v1") ?? "{}");

describe("progress rules", () => {
  it("keeps levels 4–15 locked even after earlier levels pass", () => {
    for (let id = 4; id <= 15; id++) expect(isLevelUnlocked(id, [1, 2, 3])).toBe(false);
    expect(isLevelUnlocked(0, [])).toBe(false);
  });
  it("requires all 15 distinct valid levels for a certificate", () => {
    expect(hasCompletedJourney([1, 2, 3])).toBe(false);
    expect(hasCompletedJourney(Array(15).fill(1))).toBe(false);
    expect(hasCompletedJourney(Array.from({length: 15}, (_, i) => i + 2))).toBe(false);
    expect(hasCompletedJourney(Array.from({length: 15}, (_, i) => i + 1))).toBe(true);
    expect(completedLevelCount([1, 1, 2, 99])).toBe(2);
  });
  it("awards XP and badges once and only for unlocked completions", async () => {
    const { actions } = await import("@/lib/store");
    actions.saveProfile({name: "Aisha", companion: null});
    actions.completeLevel(2, 100, "Grammar Voyager");
    expect(read().progress.xp).toBe(0);
    actions.completeLevel(1, 80, "Wordwood Explorer");
    actions.completeLevel(1, 100, "Wordwood Explorer");
    expect(read().progress).toMatchObject({xp: 80, completedLevels: [1], badges: ["Wordwood Explorer"]});
  });
  it("refuses certificate issuance after only three levels", async () => {
    const { actions } = await import("@/lib/store");
    actions.saveProfile({name: "Aisha", companion: null});
    for (const id of [1, 2, 3]) actions.completeLevel(id, 100, `Badge ${id}`);
    actions.issueCertificate("ELQ-TEST", "2026-10-23T08:20:00Z");
    expect(read().progress.certificateId).toBeUndefined();
  });
  it("issues and preserves a certificate ID once eligible", async () => {
    window.localStorage.setItem("eloquence:v1", JSON.stringify({profile: {name: "Aisha", companion: null}, progress: {completedLevels: Array.from({length: 15}, (_, i) => i + 1), xp: 1500, badges: []}}));
    const { actions } = await import("@/lib/store");
    actions.issueCertificate("ELQ-FIRST", "2026-10-23T08:20:00Z");
    actions.issueCertificate("ELQ-SECOND", "2026-10-24T08:20:00Z");
    expect(read().progress.certificateId).toBe("ELQ-FIRST");
    expect(read().progress.certificateIssuedAt).toBe("2026-10-23T08:20:00Z");
  });
  it("persists original score and missed-question queue", async () => {
    const { actions } = await import("@/lib/store");
    actions.saveQuizAttempt(1, {queue: [6,7,8,9], index: 1, picked: null, runCorrect: [6], correctIndices: [0,1,2,3,4,5], firstAttempt: 6, roundDone: false, done: false});
    expect(read().quizAttempts[1]).toMatchObject({queue: [6,7,8,9], firstAttempt: 6, index: 1});
  });
  it("saves edited learning choices and resets only ELOQUENCE data", async () => {
    window.localStorage.setItem("unrelated", "keep");
    const { actions } = await import("@/lib/store");
    actions.saveProfile({name: "Aisha", companion: null, englishLevel: "advanced", goals: ["writing", "other"], customGoal: "Read novels"});
    expect(read().profile).toMatchObject({englishLevel: "advanced", goals: ["writing", "other"], customGoal: "Read novels"});
    actions.resetAll();
    expect(read()).toMatchObject({profile: null, theme: "warm-light", progress: {xp: 0, badges: [], completedLevels: []}, quizAttempts: {}});
    expect(window.localStorage.getItem("unrelated")).toBe("keep");
  });
});
