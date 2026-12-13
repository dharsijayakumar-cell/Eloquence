import { beforeEach, describe, expect, it, vi } from "vitest";
import { categoryStats, EMPTY_LEARNING, recordAnswer } from "@/lib/learning";
import { PATH_BANKS, PATHS, getPathQuiz } from "@/lib/paths";
import { checkpointPath, emptyPathProgress } from "@/lib/path-progress";
import { isPathComplete, nextProficiency, remainingPathLevels } from "@/lib/path-certificates";
import { newQuizSession } from "@/lib/quiz-session";
import { buildCertificatePdf } from "@/lib/certificate";
import type { Quiz } from "@/lib/quizzes";

const completionTime = Date.parse("2026-12-04T17:36:00.000Z");
function quizAt(levelId: number): Quiz {
  // Rule fixture, not learner content or a substitute for missing owner banks.
  return {
    levelId,
    badge: `Level ${levelId}`,
    passMark: 7,
    questions: Array.from({ length: 10 }, (_, index) => ({
      prompt: `Fixture ${index}`,
      options: ["A", "B"],
      answer: 0,
      explain: "Fixture explanation",
    })),
  };
}
function finished(quiz: Quiz, score = 7) {
  return {
    ...newQuizSession(quiz),
    done: true,
    correct: Array.from({ length: score }, (_, index) => index),
    firstAttempt: score,
  };
}

describe("path-specific category tracking", () => {
  it("reads all 150 existing Intermediate assignments without rewriting them", () => {
    const stats = categoryStats(PATH_BANKS.intermediate, EMPTY_LEARNING);
    expect(stats.map((stat) => stat.total)).toEqual([45, 45, 30, 30]);
    expect(getPathQuiz("intermediate", 1)?.questions.map((q) => q.category)).toEqual([
      "Grammar",
      "Grammar",
      "Grammar",
      "Vocabulary",
      "Vocabulary",
      "Vocabulary",
      "Reading",
      "Reading",
      "Listening",
      "Listening",
    ]);
  });
  it("counts unique questions, total attempts, correct, incorrect, accuracy and completion immediately", () => {
    let learning = recordAnswer(EMPTY_LEARNING, "1:1", false, 1).learning;
    learning = recordAnswer(learning, "1:1", true, 2).learning;
    const grammar = categoryStats(PATH_BANKS.intermediate, learning)[0];
    expect(grammar).toMatchObject({
      total: 45,
      completed: 1,
      attempted: 2,
      correct: 1,
      incorrect: 1,
      accuracy: 50,
    });
    expect(grammar?.completion).toBeCloseTo(100 / 45);
    expect(categoryStats(PATH_BANKS.intermediate, EMPTY_LEARNING)[0]?.attempted).toBe(0);
  });
  it("classifies every available Advanced question while keeping listening and question identities intact", () => {
    const quizzes = Object.values(PATH_BANKS.advanced);
    expect(quizzes.flatMap((quiz) => quiz.questions)).toHaveLength(150);
    expect(
      quizzes.every((quiz) =>
        quiz.questions.every((q) =>
          ["Grammar", "Vocabulary", "Reading", "Listening"].includes(q.category ?? ""),
        ),
      ),
    ).toBe(true);
    expect(
      quizzes.every((quiz) =>
        quiz.questions
          .filter((q) => q.kind === "listening")
          .every((q) => q.category === "Listening"),
      ),
    ).toBe(true);
    expect(
      categoryStats(PATH_BANKS.advanced, EMPTY_LEARNING).reduce((sum, stat) => sum + stat.total, 0),
    ).toBe(150);
  });
  it("counts all 150 supplied Beginner assignments", () => {
    expect(categoryStats(PATH_BANKS.beginner, EMPTY_LEARNING).map((stat) => stat.total)).toEqual([
      45, 45, 30, 30,
    ]);
  });
});

describe("four proficiency certificate rules", () => {
  for (const path of PATHS) {
    it(`${path.label}: issues once only after all 15 levels pass with at least 7/10`, () => {
      let progress = emptyPathProgress();
      for (let level = 1; level <= 14; level++) {
        const quiz = quizAt(level);
        progress = checkpointPath(progress, quiz, finished(quiz), completionTime - 1000);
        expect(progress.certificate).toBeUndefined();
      }
      const quiz = quizAt(15);
      expect(
        checkpointPath(progress, quiz, finished(quiz, 6), completionTime).certificate,
      ).toBeUndefined();
      expect(remainingPathLevels(progress)).toBe(1);
      const completed = checkpointPath(progress, quiz, finished(quiz), completionTime);
      expect(isPathComplete(completed)).toBe(true);
      expect(completed.certificate?.completedAt).toBe("2026-12-04T17:36:00.000Z");
      expect(completed.certificate?.id).toMatch(/^ELQ-2026-[A-Z0-9]{6}$/);
      expect(completed.xp).toBe(1050);
      expect(completed.badges).toHaveLength(15);
      const replay = checkpointPath(completed, quiz, finished(quiz, 10), completionTime + 100000);
      expect(replay.xp).toBe(completed.xp);
      expect(replay.badges).toEqual(completed.badges);
      expect(replay.certificate).toEqual(completed.certificate);
      expect(replay.scores[15]?.score).toBe(10);
    });
  }
  it("requires all 15 distinct valid levels and qualifying scores, not badge counts", () => {
    const invalid = {
      completedLevels: Array(15).fill(1) as number[],
      scores: { 1: { score: 10 } },
    };
    expect(isPathComplete(invalid)).toBe(false);
    expect(
      isPathComplete({ completedLevels: Array.from({ length: 15 }, (_, i) => i + 1), scores: {} }),
    ).toBe(false);
  });
  it("offers the next path in order, and no path after Advanced", () => {
    expect(nextProficiency("beginner")).toBe("elementary");
    expect(nextProficiency("elementary")).toBe("intermediate");
    expect(nextProficiency("intermediate")).toBe("advanced");
    expect(nextProficiency("advanced")).toBeUndefined();
  });
  for (const path of PATHS)
    it(`creates a landscape A4 ${path.label} PDF with completion data`, async () => {
      const doc = await buildCertificatePdf({
        name: "Certificate Test Learner",
        date: "4 December 2026",
        id: `ELQ-2026-${path.id}`,
        pathLabel: path.label,
      });
      expect(doc.internal.pageSize.getWidth()).toBeCloseTo(297, 0);
      expect(doc.internal.pageSize.getHeight()).toBeCloseTo(210, 0);
      expect(doc.getNumberOfPages()).toBe(1);
      const content = doc.output();
      expect(content).toContain(`${path.label} English Learning Path`);
      expect(content).toContain("Certificate Test Learner");
      expect(content).toContain("4 December 2026");
      expect(content).toContain(`ELQ-2026-${path.id}`);
    });
});

describe("saved learner continuation", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.resetModules();
  });
  for (const path of PATHS.slice(0, 3))
    it(`preserves ${path.label} certificates, scores and badges when continuing without download`, async () => {
      let progress = emptyPathProgress();
      for (let level = 1; level <= 15; level++) {
        const quiz = quizAt(level);
        progress = checkpointPath(progress, quiz, finished(quiz), completionTime);
      }
      window.localStorage.setItem(
        "eloquence:v1",
        JSON.stringify({
          profile: {
            name: "Test Learner",
            companion: "fox",
            englishLevel: path.id,
            createdAt: "2026-12-01",
          },
          paths: { [path.id]: progress },
          progress: { completedLevels: [1], xp: 80, badges: ["existing"] },
        }),
      );
      const { actions } = await import("@/lib/store");
      expect(actions.continuePath(path.id)).toBe(nextProficiency(path.id));
      const raw = window.localStorage.getItem("eloquence:v1");
      if (!raw) throw new Error("Missing saved progress");
      const saved = JSON.parse(raw) as import("@/lib/store").AppState;
      expect(saved.paths[path.id]).toEqual(progress);
      expect(saved.progress).toMatchObject({ completedLevels: [1], xp: 80, badges: ["existing"] });
      expect(saved.profile?.englishLevel).toBe(nextProficiency(path.id));
      vi.resetModules();
      const reloaded = await import("@/lib/store");
      reloaded.actions.touchActivity();
      const reopened = JSON.parse(
        window.localStorage.getItem("eloquence:v1") ?? "{}",
      ) as import("@/lib/store").AppState;
      expect(reopened.paths[path.id]?.certificate).toEqual(progress.certificate);
    });
});
