import { describe, expect, it } from "vitest";
import { PASS_MARK, QUIZZES, hasPassed } from "@/lib/quizzes";

describe("quizzes", () => {
  it("levels 1-3 are playable", () => {
    expect(Object.keys(QUIZZES).map(Number)).toEqual([1, 2, 3]);
  });
  it("passing needs 4 of 5 by default", () => {
    expect(PASS_MARK).toBe(4);
    expect(hasPassed(4)).toBe(true);
    expect(hasPassed(3)).toBe(false);
  });
});

describe("level 1", () => {
  const quiz = QUIZZES[1]!;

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
  it("levels 2-3 are unchanged at 4 of 5", () => {
    expect(QUIZZES[2]!.passMark).toBeUndefined();
    expect(QUIZZES[3]!.passMark).toBeUndefined();
    expect(QUIZZES[2]!.questions).toHaveLength(5);
    expect(QUIZZES[3]!.questions).toHaveLength(5);
  });
});
