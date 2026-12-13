import { describe, expect, it } from "vitest";
import { ELEMENTARY_BANK } from "@/lib/question-banks/elementary";
import { validateElementarySelection } from "@/lib/question-banks/elementary-answers.server";
import { categoryStats, EMPTY_LEARNING } from "@/lib/learning";
import {
  getPathQuiz,
  isPathLevelUnlocked,
  PATH_BANKS,
  PATH_LEVELS,
  PATH_PASS_MARK,
  validatePathBanks,
} from "@/lib/paths";
import { checkpointPath, emptyPathProgress, recordPathSelection } from "@/lib/path-progress";
import {
  advanceQuizSession,
  newQuizSession,
  resumeQuizSession,
  retryQuizSession,
  selectQuizAnswer,
} from "@/lib/quiz-session";

const suppliedAnswers = [
  "CBBBBABCCA",
  "BCCBBCCACB",
  "BCABBBCBCA",
  "BBCBCABCBA",
  "BCBCBABBAA",
  "CBBBABBCBA",
  "BCBBCBBBCA",
  "BBBBACBBBA",
  "BBCBABBBAB",
  "ABCBCABBBA",
  "BABBABBBBA",
  "BBBBABBBCA",
  "BBAAAABBBA",
  "AABBABBBCA",
  "ABBBABBABA",
];
const suppliedCategoryOrder = [
  "GVRLGVRGLV",
  "VGLRGVGRLV",
  "RGVLGVRLGV",
  "GVLRGVRGLV",
  "VGRLGVGRLV",
  "GVLRVGRLGV",
  "VGRLGVRLGV",
  "GVLRVGRLGV",
  "RVGLVRGLGV",
  "VGLRGVRLGV",
  "GVRLVGRLGV",
  "VGLRVGRLGV",
  "RGVLGVRLGV",
  "VGRLVGRLGV",
  "GVRLVGRLGV",
];
const categoryCode = { Grammar: "G", Vocabulary: "V", Reading: "R", Listening: "L" } as const;

describe("Elementary question bank", () => {
  it("contains exactly 15 levels and 150 supplied questions in the original mixed order", () => {
    expect(Object.keys(ELEMENTARY_BANK)).toHaveLength(15);
    expect(
      Object.values(ELEMENTARY_BANK).reduce((sum, quiz) => sum + quiz.questions.length, 0),
    ).toBe(150);
    expect(validatePathBanks(PATH_BANKS)).toEqual([]);
    for (let level = 1; level <= 15; level++) {
      const quiz = ELEMENTARY_BANK[level]!;
      expect(quiz.questions).toHaveLength(10);
      expect(quiz.questions.every((question) => question.options.length === 4)).toBe(true);
      expect(quiz.questions.map((question) => categoryCode[question.category!]).join("")).toBe(
        suppliedCategoryOrder[level - 1],
      );
    }
  });

  it("has exactly 45 Grammar, 45 Vocabulary, 30 Reading and 30 Listening questions", () => {
    const questions = Object.values(ELEMENTARY_BANK).flatMap((quiz) => quiz.questions);
    expect(
      Object.fromEntries(
        categoryStats(PATH_BANKS.elementary, EMPTY_LEARNING).map((stat) => [
          stat.category,
          stat.total,
        ]),
      ),
    ).toEqual({ Grammar: 45, Vocabulary: 45, Reading: 30, Listening: 30 });
    expect(
      questions.filter(
        (question) => question.category === "Reading" && question.prompt.includes("\n\n"),
      ),
    ).toHaveLength(30);
    expect(
      questions.filter(
        (question) =>
          question.kind === "listening" && question.category === "Listening" && question.script,
      ),
    ).toHaveLength(30);
  });

  it("keeps every answer key and explanation out of learner-facing data", () => {
    for (const quiz of Object.values(ELEMENTARY_BANK))
      for (const question of quiz.questions) {
        expect(question).not.toHaveProperty("answer");
        expect(question).not.toHaveProperty("explain");
      }
  });

  it("matches all 150 supplied answer letters and rejects a different option", () => {
    for (let level = 1; level <= 15; level++) {
      for (let question = 1; question <= 10; question++) {
        const expected = suppliedAnswers[level - 1]!.charCodeAt(question - 1) - 65;
        const result = validateElementarySelection(level, question, expected);
        expect(result.correct).toBe(true);
        expect(result.correctIndex).toBe(expected);
        expect(result.explanation.length).toBeGreaterThan(30);
        expect(
          validateElementarySelection(level, question, (expected + 1) % 4).explanation,
        ).toContain("does not fit");
        expect(validateElementarySelection(level, question, (expected + 1) % 4).correct).toBe(
          false,
        );
      }
    }
  });

  it("uses the supplied level titles, 7/10 pass mark and sequential unlocking", () => {
    expect(PATH_LEVELS.elementary.map((level) => level.title)).toEqual([
      "Building Confidence",
      "Expressing Yourself",
      "Using English in Context",
      "Accuracy and Clarity",
      "Developing Independence",
      "Communicating with Precision",
      "Understanding Nuance",
      "Structured Thinking",
      "Developing Analytical Skills",
      "Contextual Fluency",
      "Interpreting Information",
      "Reasoning Through Language",
      "Critical Comprehension",
      "Refining Language Skills",
      "Elementary Mastery",
    ]);
    expect(PATH_PASS_MARK).toBe(7);
    expect(getPathQuiz("elementary", 1)?.passMark).toBe(7);
    expect(getPathQuiz("elementary", 1)).toBe(getPathQuiz("elementary", 1));
    expect(isPathLevelUnlocked(1, [])).toBe(true);
    expect(isPathLevelUnlocked(2, [])).toBe(false);
    expect(isPathLevelUnlocked(2, [1])).toBe(true);
  });
});

describe("Elementary scoring, retries, resume and category tracking", () => {
  it("passes with exactly seven, awards once, unlocks the next level and updates statistics", () => {
    const quiz = getPathQuiz("elementary", 1)!;
    let session = newQuizSession(quiz);
    let progress = emptyPathProgress();
    for (let index = 0; index < 10; index++) {
      const key = validateElementarySelection(1, index + 1, 0);
      const selected = index < 7 ? key.correctIndex : (key.correctIndex + 1) % 4;
      const outcome = validateElementarySelection(1, index + 1, selected);
      session = selectQuizAnswer(session, quiz, selected, outcome.correct);
      progress = recordPathSelection(
        progress,
        "elementary",
        quiz,
        session,
        1_800_000_000_000 + index,
        outcome,
      ).progress;
      session = advanceQuizSession(session, quiz);
      progress = checkpointPath(progress, quiz, session);
    }
    expect(session.done).toBe(true);
    expect(session.correct).toHaveLength(7);
    expect(progress.completedLevels).toEqual([1]);
    expect(progress.xp).toBe(70);
    expect(progress.badges).toEqual([quiz.badge]);
    expect(progress.mistakes).toHaveLength(3);
    expect(isPathLevelUnlocked(2, progress.completedLevels)).toBe(true);
    const stats = categoryStats(PATH_BANKS.elementary, progress.learning);
    expect(stats.reduce((sum, stat) => sum + stat.attempted, 0)).toBe(10);
    expect(stats.reduce((sum, stat) => sum + stat.correct, 0)).toBe(7);
    expect(stats.reduce((sum, stat) => sum + stat.incorrect, 0)).toBe(3);
    expect(checkpointPath(progress, quiz, session)).toEqual(progress);
  });

  it("fails with six, retries only the four missed questions and preserves the first score", () => {
    const quiz = getPathQuiz("elementary", 2)!;
    let session = newQuizSession(quiz);
    let progress = emptyPathProgress();
    for (let index = 0; index < 10; index++) {
      const key = validateElementarySelection(2, index + 1, 0);
      const selected = index < 6 ? key.correctIndex : (key.correctIndex + 1) % 4;
      const outcome = validateElementarySelection(2, index + 1, selected);
      session = selectQuizAnswer(session, quiz, selected, outcome.correct);
      progress = recordPathSelection(
        progress,
        "elementary",
        quiz,
        session,
        1_800_000_000_000 + index,
        outcome,
      ).progress;
      session = advanceQuizSession(session, quiz);
    }
    expect(session.roundDone).toBe(true);
    expect(session.firstAttempt).toBe(6);
    expect(progress.completedLevels).toEqual([]);
    session = retryQuizSession(session, quiz);
    expect(session.queue).toEqual([6, 7, 8, 9]);
    for (const index of [6, 7, 8, 9]) {
      const key = validateElementarySelection(2, index + 1, 0);
      const outcome = validateElementarySelection(2, index + 1, key.correctIndex);
      session = selectQuizAnswer(session, quiz, key.correctIndex, true);
      progress = recordPathSelection(
        progress,
        "elementary",
        quiz,
        session,
        1_800_000_100_000 + index,
        outcome,
      ).progress;
      session = advanceQuizSession(session, quiz);
      progress = checkpointPath(progress, quiz, session);
    }
    expect(session.done).toBe(true);
    expect(session.correct).toHaveLength(10);
    expect(session.firstAttempt).toBe(6);
    expect(progress.completedLevels).toEqual([2]);
    expect(progress.mistakes).toHaveLength(4);
  });

  it("resumes the saved position and submitted answers in the supplied order", () => {
    const quiz = getPathQuiz("elementary", 3)!;
    let session = newQuizSession(quiz);
    for (let index = 0; index < 4; index++) {
      const key = validateElementarySelection(3, index + 1, 0);
      session = selectQuizAnswer(session, quiz, key.correctIndex, true);
      session = advanceQuizSession(session, quiz);
    }
    const resumed = resumeQuizSession(quiz, session);
    expect(resumed.queue).toEqual(Array.from({ length: 10 }, (_, index) => index));
    expect(resumed.i).toBe(4);
    expect(resumed.answers).toEqual({ 0: 1, 1: 2, 2: 0, 3: 1 });
    expect(resumed.runCorrect).toEqual([0, 1, 2, 3]);
  });
});
