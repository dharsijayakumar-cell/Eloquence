import { describe, expect, it } from "vitest";
import { getPathQuiz, PATH_LEVELS } from "@/lib/paths";
import { INTERMEDIATE_EXPLANATIONS } from "@/lib/question-banks/intermediate-explanations";
import { hasPassed, type Question } from "@/lib/quizzes";
import { newQuizSession, resumeQuizSession, shuffleQuizOrder } from "@/lib/quiz-session";

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

describe("Intermediate path bank", () => {
  it("has 15 playable levels of 10 four-option categorised questions with 7/10 pass", () => {
    for (const level of PATH_LEVELS.intermediate) {
      const quiz = getPathQuiz("intermediate", level.id);
      expect(quiz?.questions).toHaveLength(10);
      expect(quiz?.passMark).toBe(7);
      expect(quiz!.questions.every((q) => q.options.length === 4)).toBe(true);
      const cats = quiz!.questions.map((q) => q.category);
      expect([...cats].sort()).toEqual(
        [
          "Grammar",
          "Grammar",
          "Grammar",
          "Listening",
          "Listening",
          "Reading",
          "Reading",
          "Vocabulary",
          "Vocabulary",
          "Vocabulary",
        ].sort(),
      );
      expect(quiz!.questions.filter((q) => q.kind === "listening").every((q) => q.script)).toBe(
        true,
      );
    }
  });

  it("links all 150 supplied explanations to their exact authored questions", () => {
    for (const level of PATH_LEVELS.intermediate) {
      const questions = getPathQuiz("intermediate", level.id)!.questions as Question[];
      expect(INTERMEDIATE_EXPLANATIONS[level.id]).toHaveLength(10);
      questions.forEach((question, index) => {
        expect(question.explain).toBe(INTERMEDIATE_EXPLANATIONS[level.id]?.[index]);
        expect(question.explain.length).toBeGreaterThan(40);
      });
    }
  });

  it("keeps the supplied answer key and the 7/10 threshold", () => {
    const q = getPathQuiz("intermediate", 1)!.questions as Question[];
    expect(q.map((x) => "ABCD"[x.answer]).join("")).toBe("BCDABCBCCB");
    expect(hasPassed(6, 7)).toBe(false);
    expect(hasPassed(7, 7)).toBe(true);
    expect(hasPassed(10, 7)).toBe(true);
  });

  it("mixes categories without adjacent duplicates while preserving every question identity", () => {
    for (const level of PATH_LEVELS.intermediate) {
      const quiz = getPathQuiz("intermediate", level.id)!;
      for (let seed = 1; seed <= 5; seed++) {
        const order = shuffleQuizOrder(quiz, undefined, seededRandom(seed + level.id * 20));
        expect([...order].sort((a, b) => a - b)).toEqual(
          Array.from({ length: 10 }, (_, index) => index),
        );
        const categories = order.map((index) => quiz.questions[index]?.category);
        expect(
          categories.every((category, index) => index === 0 || category !== categories[index - 1]),
        ).toBe(true);
      }
    }
  });

  it("uses a fresh order for new attempts but resumes the saved order and position", () => {
    const quiz = getPathQuiz("intermediate", 1)!;
    const first = shuffleQuizOrder(quiz, undefined, seededRandom(11));
    const second = shuffleQuizOrder(quiz, undefined, seededRandom(29));
    expect(second).not.toEqual(first);
    const started = { ...newQuizSession(quiz, true), queue: first, i: 4 };
    const resumed = resumeQuizSession(quiz, started, true);
    expect(resumed.queue).toEqual(first);
    expect(resumed.i).toBe(4);
    expect(resumed.queue[resumed.i]).toBe(first[4]);
  });
});
