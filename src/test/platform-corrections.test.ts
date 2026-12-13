import { describe, expect, it } from "vitest";
import { canImportGuest, chooseProgress } from "@/lib/cloud-progress";
import { emptyAppState } from "@/lib/store";
import { checkpointPath, emptyPathProgress } from "@/lib/path-progress";
import { getPathQuiz, isPathLevelUnlocked } from "@/lib/paths";
import { newQuizSession } from "@/lib/quiz-session";
import { ELEMENTARY_EXPLANATIONS } from "@/lib/question-banks/elementary-explanations.server";
import { validateElementarySelection } from "@/lib/question-banks/elementary-answers.server";

const quiz = getPathQuiz("elementary", 1);
if (!quiz) throw new Error("Missing Elementary quiz");

describe("requested progress rules", () => {
  it("marks 7/10 passed immediately and awards 70 XP, one badge and the next level", () => {
    const session = {
      ...newQuizSession(quiz),
      correct: [0, 1, 2, 3, 4, 5, 6],
      done: true,
      firstAttempt: 7,
    };
    const result = checkpointPath(emptyPathProgress(), quiz, session, 1000);
    expect(result.completedLevels).toEqual([1]);
    expect(result.xp).toBe(70);
    expect(result.badges).toEqual([quiz.badge]);
    expect(isPathLevelUnlocked(2, result.completedLevels)).toBe(true);
    expect(checkpointPath(result, quiz, session, 2000)).toEqual(result);
  });
  it("does not complete or unlock after 6/10 and preserves that failed attempt", () => {
    const session = {
      ...newQuizSession(quiz),
      correct: [0, 1, 2, 3, 4, 5],
      roundDone: true,
      firstAttempt: 6,
    };
    const result = checkpointPath(emptyPathProgress(), quiz, session, 1000);
    expect(result.completedLevels).toEqual([]);
    expect(result.xp).toBe(0);
    expect(isPathLevelUnlocked(2, result.completedLevels)).toBe(false);
    expect(result.attempts?.[1]?.[0]).toMatchObject({ score: 6, passed: false });
  });
  it("preserves previous attempts and best scores without duplicate rewards on replay", () => {
    let result = checkpointPath(
      emptyPathProgress(),
      quiz,
      { ...newQuizSession(quiz), correct: [0, 1, 2, 3, 4, 5, 6], done: true, firstAttempt: 7 },
      1000,
    );
    result = checkpointPath(
      result,
      quiz,
      {
        ...newQuizSession(quiz),
        correct: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
        done: true,
        firstAttempt: 10,
      },
      2000,
    );
    expect(result.scores[1]).toEqual({ firstAttempt: 7, score: 10 });
    expect(result.attempts?.[1]).toHaveLength(2);
    expect(result.xp).toBe(70);
    expect(result.badges).toHaveLength(1);
    expect(JSON.parse(JSON.stringify(result)).scores[1].score).toBe(10);
  });
});

describe("learner account isolation", () => {
  it("never imports a previous learner's guest records into another account", () => {
    expect(canImportGuest(null, "learner-a")).toBe(true);
    expect(canImportGuest("learner-a", "learner-a")).toBe(true);
    expect(canImportGuest("learner-a", "learner-b")).toBe(false);
  });
  it("loads database progress unless an account-specific offline save is newer", () => {
    const remote = {
      ...emptyAppState(),
      paths: { elementary: { ...emptyPathProgress(), completedLevels: [1], xp: 70 } },
    };
    const cached = {
      ...emptyAppState(),
      paths: { elementary: { ...emptyPathProgress(), completedLevels: [1, 2], xp: 140 } },
    };
    expect(chooseProgress(remote, { state: cached, updatedAt: 1 }, 2)).toBe(remote);
    expect(chooseProgress(remote, { state: cached, updatedAt: 3 }, 2)).toBe(cached);
  });
});

describe("Elementary explanations", () => {
  for (let level = 1; level <= 15; level++)
    it(`level ${level} has 10 exact-identity explanations for correct and incorrect selections`, () => {
      const explanations = ELEMENTARY_EXPLANATIONS[level];
      expect(explanations).toHaveLength(10);
      for (let question = 1; question <= 10; question++) {
        const key = validateElementarySelection(level, question, 0).correctIndex;
        expect(validateElementarySelection(level, question, key).explanation).toBe(
          explanations?.[question - 1],
        );
        expect(validateElementarySelection(level, question, (key + 1) % 4).explanation).toContain(
          explanations?.[question - 1],
        );
      }
    });
});
