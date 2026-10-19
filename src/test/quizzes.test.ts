import { describe, expect, it } from "vitest";
import { QUIZZES, hasPassed } from "@/lib/quizzes";

describe("quizzes", () => {
  it("levels 1-3 are playable", () => {
    expect(Object.keys(QUIZZES).map(Number)).toEqual([1, 2, 3]);
  });
  it("passing needs 4 of 5", () => {
    expect(hasPassed(4)).toBe(true);
    expect(hasPassed(3)).toBe(false);
  });
});
