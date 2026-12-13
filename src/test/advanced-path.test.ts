import { describe, expect, it } from "vitest";
import { ADVANCED_BANK } from "@/lib/question-banks/advanced";
import { validateAdvancedSelection } from "@/lib/question-banks/advanced-answers.server";
import {
  getPathQuiz,
  isPathLevelUnlocked,
  PATH_BANKS,
  PATH_PASS_MARK,
  validatePathBanks,
} from "@/lib/paths";
import {
  advanceQuizSession,
  newQuizSession,
  resumeQuizSession,
  retryQuizSession,
  selectQuizAnswer,
} from "@/lib/quiz-session";
import { checkpointPath, emptyPathProgress, recordPathSelection } from "@/lib/path-progress";

const suppliedAnswers = [
  "BBBDBBCCAB",
  "AAACBBBCAB",
  "AABABCBBAB",
  "AAADBBBBBA",
  "AABABBBBBB",
  "BAABABBBAB",
  "BAACBBBBBB",
  "AAABBBBCAB",
  "BABABBBAAB",
  "BAAAAAAABB",
  "BAACAABBAB",
  "BABABBBBAB",
  "AAAAABABAB",
  "BAACBBBAAB",
  "AAAABBBBAB",
];

describe("Advanced question bank", () => {
  it("contains all 15 levels and exactly 150 supplied questions", () => {
    expect(Object.keys(ADVANCED_BANK)).toHaveLength(15);
    expect(Object.values(ADVANCED_BANK).reduce((sum, quiz) => sum + quiz.questions.length, 0)).toBe(
      150,
    );
    expect(validatePathBanks(PATH_BANKS)).toEqual([]);
  });

  it("gives every level 10 questions and exactly two supplied listening scripts", () => {
    for (const quiz of Object.values(ADVANCED_BANK)) {
      expect(quiz.questions).toHaveLength(10);
      const listening = quiz.questions.filter((q) => q.kind === "listening");
      expect(listening).toHaveLength(2);
      expect(listening.every((q) => q.script)).toBe(true);
    }
    // The supplied Level 1 numbering places listening at Q8 and Q10; all others use Q7 and Q8.
    expect(
      ADVANCED_BANK[1]!.questions
        .map((q, i) => (q.kind === "listening" ? i + 1 : null))
        .filter(Boolean),
    ).toEqual([8, 10]);
    for (const quiz of Object.values(ADVANCED_BANK).slice(1))
      expect(
        quiz.questions.map((q, i) => (q.kind === "listening" ? i + 1 : null)).filter(Boolean),
      ).toEqual([7, 8]);
  });

  it("keeps all answer keys and explanations out of learner-facing question data", () => {
    for (const quiz of Object.values(ADVANCED_BANK))
      for (const question of quiz.questions) {
        expect(question).not.toHaveProperty("answer");
        expect(question).not.toHaveProperty("explain");
      }
  });

  it("matches every supplied answer letter and provides a teaching explanation", () => {
    for (let level = 1; level <= 15; level++) {
      for (let question = 1; question <= 10; question++) {
        const expected = suppliedAnswers[level - 1]!.charCodeAt(question - 1) - 65;
        const result = validateAdvancedSelection(level, question, expected);
        expect(result.correct).toBe(true);
        expect(result.correctIndex).toBe(expected);
        expect(result.explanation.length).toBeGreaterThan(20);
        expect(validateAdvancedSelection(level, question, (expected + 1) % 4).correct).toBe(false);
      }
    }
  });

  it("uses a 7/10 pass mark and sequential unlocking", () => {
    expect(PATH_PASS_MARK).toBe(7);
    expect(getPathQuiz("advanced", 1)?.passMark).toBe(7);
    expect(getPathQuiz("advanced", 1)).toBe(getPathQuiz("advanced", 1));
    expect(isPathLevelUnlocked(1, [])).toBe(true);
    expect(isPathLevelUnlocked(2, [])).toBe(false);
    expect(isPathLevelUnlocked(2, [1])).toBe(true);
  });
});

describe("Advanced scoring, retries and mistakes", () => {
  it("passes a first attempt with exactly seven correct answers and awards once", () => {
    const quiz = getPathQuiz("advanced", 1)!;
    let session = newQuizSession(quiz);
    let progress = emptyPathProgress();
    for (let index = 0; index < 10; index++) {
      const answer = validateAdvancedSelection(1, index + 1, 0);
      const selected = index < 7 ? answer.correctIndex : (answer.correctIndex + 1) % 4;
      const outcome = validateAdvancedSelection(1, index + 1, selected);
      session = selectQuizAnswer(session, quiz, selected, outcome.correct);
      progress = recordPathSelection(
        progress,
        "advanced",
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
    expect(progress.mistakes[0]).toMatchObject({
      levelId: 1,
      questionNumber: 8,
      selectedAnswer:
        quiz.questions[7]!.options[(validateAdvancedSelection(1, 8, 0).correctIndex + 1) % 4],
      correctAnswer: quiz.questions[7]!.options[validateAdvancedSelection(1, 8, 0).correctIndex],
    });
    const once = checkpointPath(progress, quiz, session);
    expect(once.xp).toBe(70);
    expect(once.badges).toHaveLength(1);
  });

  it("retries only missed questions and preserves the first score and mistake history", () => {
    const quiz = getPathQuiz("advanced", 2)!;
    let session = newQuizSession(quiz);
    let progress = emptyPathProgress();
    for (let index = 0; index < 10; index++) {
      const key = validateAdvancedSelection(2, index + 1, 0);
      const selected = index < 6 ? key.correctIndex : (key.correctIndex + 1) % 4;
      const outcome = validateAdvancedSelection(2, index + 1, selected);
      session = selectQuizAnswer(session, quiz, selected, outcome.correct);
      progress = recordPathSelection(
        progress,
        "advanced",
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
      const key = validateAdvancedSelection(2, index + 1, 0);
      const outcome = validateAdvancedSelection(2, index + 1, key.correctIndex);
      session = selectQuizAnswer(session, quiz, key.correctIndex, true);
      progress = recordPathSelection(
        progress,
        "advanced",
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
    expect(
      progress.mistakes.every(
        (mistake) => mistake.explanation && mistake.correctAnswer && mistake.answeredAt,
      ),
    ).toBe(true);
  });

  it("resumes a saved Advanced position without exposing or rechecking prior answers", () => {
    const quiz = getPathQuiz("advanced", 3)!;
    let session = newQuizSession(quiz);
    for (let index = 0; index < 4; index++) {
      const key = validateAdvancedSelection(3, index + 1, 0);
      session = selectQuizAnswer(session, quiz, key.correctIndex, true);
      session = advanceQuizSession(session, quiz);
    }
    const resumed = resumeQuizSession(quiz, session);
    expect(resumed.i).toBe(4);
    expect(resumed.answers).toEqual({ 0: 0, 1: 0, 2: 1, 3: 0 });
    expect(resumed.runCorrect).toEqual([0, 1, 2, 3]);
  });
});
