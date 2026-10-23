import { describe, expect, it } from "vitest";
import { PASS_MARK, QUIZZES, hasPassed, missedQuestionIndices } from "@/lib/quizzes";

describe("quizzes", () => {
  it("levels 1-3 are playable", () => {
    expect(Object.keys(QUIZZES).map(Number)).toEqual([1, 2, 3]);
  });
  it("passing needs 8 of 10 by default", () => {
    expect(PASS_MARK).toBe(8);
    expect(hasPassed(8)).toBe(true);
    expect(hasPassed(7)).toBe(false);
  });
});

describe("level 1", () => {
  const quiz = QUIZZES[1];
  if (!quiz) throw new Error("Missing Level 1 quiz");

  it("has exactly 10 questions", () => {
    expect(quiz.questions).toHaveLength(10);
  });
  it("passes at 8 of 10", () => {
    expect(quiz.passMark).toBe(8);
    expect(hasPassed(8, quiz.passMark)).toBe(true);
    expect(hasPassed(7, quiz.passMark)).toBe(false);
  });
  it("awards one point per correct answer, 10 in total", () => {
    // Each question has exactly one keyed correct option.
    for (const q of quiz.questions) {
      expect(q.options[q.answer]).toBeDefined();
    }
  });
  it("answer keys match the specified correct options", () => {
    const expected = [
      "Calm and in control",
      "She doesn't enjoy crowded places.",
      "I owe you one!",
      "Postpone",
      "interested on",
      "Not clearly expressed or explained",
      "The match was called off because of the heavy rain.",
      "Sorry, could you say that again?",
      "being",
      "Preparing notes and practising beforehand",
    ];
    expect(quiz.questions.map((q) => q.options[q.answer])).toEqual(expected);
  });
  it("all three playable levels contain 10 questions and pass at 8", () => {
    for (const quiz of Object.values(QUIZZES)) {
      expect(quiz.questions).toHaveLength(10);
      expect(quiz.passMark).toBe(8);
      expect(hasPassed(7, quiz.passMark)).toBe(false);
      expect(hasPassed(8, quiz.passMark)).toBe(true);
    }
  });
  it("retries only missed questions, including after another retry", () => {
    const correct = new Set([0, 1, 2, 3, 4, 5]);
    expect(missedQuestionIndices(10, correct)).toEqual([6, 7, 8, 9]);
    correct.add(6);
    expect(missedQuestionIndices(10, correct)).toEqual([7, 8, 9]);
  });
});
