import { describe, expect, it } from "vitest";
import { getPathQuiz, PATH_LEVELS } from "@/lib/paths";
import type { Question } from "@/lib/quizzes";

describe("Intermediate path bank", () => {
  it("has 15 playable levels of 10 categorised questions with 7/10 pass", () => {
    for (const level of PATH_LEVELS.intermediate) {
      const quiz = getPathQuiz("intermediate", level.id);
      expect(quiz?.questions).toHaveLength(10);
      expect(quiz?.passMark).toBe(7);
      const cats = quiz!.questions.map((q) => q.category);
      expect(cats).toEqual(["Grammar", "Grammar", "Grammar", "Vocabulary", "Vocabulary", "Vocabulary", "Reading", "Reading", "Listening", "Listening"]);
      expect(quiz!.questions.filter((q) => q.kind === "listening").every((q) => q.script)).toBe(true);
    }
  });
  it("keeps the supplied answer key", () => {
    const q = getPathQuiz("intermediate", 1)!.questions as Question[];
    expect(q.map((x) => "ABCD"[x.answer]).join("")).toBe("BCDABCBCCB");
  });
});
