import { describe, expect, it } from "vitest";
import { BEGINNER_BANK } from "@/lib/question-banks/beginner";
import { validateBeginnerSelection } from "@/lib/question-banks/beginner-answers.server";
import { categoryStats, EMPTY_LEARNING } from "@/lib/learning";
import { PATH_BANKS, PATH_LEVELS, PATH_PASS_MARK, validatePathBanks } from "@/lib/paths";

const suppliedAnswers = ["BBBCACBCBC","ACBBABBABC","AADCBBACAB","ACABACBDAC","CABCABABDB","BBDDCACABB","BACAAACACB","BBDBAACABB","BABBACBABB","BBBBACBACB","AABCBBBACB","CAABAACACA","ABBCABBACC","BABBABBABC","BABAACBACB"];

describe("Beginner question bank", () => {
  it("has 15 levels of 10 four-option questions with 3/3/2/2 categories", () => {
    expect(Object.keys(BEGINNER_BANK)).toHaveLength(15);
    expect(validatePathBanks(PATH_BANKS)).toEqual([]);
    expect(PATH_LEVELS.beginner[0]!.title).toBe("Everyday English Foundations");
    for (let level = 1; level <= 15; level++) {
      const qs = BEGINNER_BANK[level]!.questions;
      expect(qs).toHaveLength(10);
      expect(qs.every((q) => q.options.length === 4)).toBe(true);
      for (const [cat, n] of [["Grammar", 3], ["Vocabulary", 3], ["Reading", 2], ["Listening", 2]] as const) expect(qs.filter((q) => q.category === cat)).toHaveLength(n);
    }
    expect(Object.fromEntries(categoryStats(PATH_BANKS.beginner, EMPTY_LEARNING).map((s) => [s.category, s.total]))).toEqual({ Grammar: 45, Vocabulary: 45, Reading: 30, Listening: 30 });
    expect(Object.values(BEGINNER_BANK).flatMap((q) => q.questions).filter((q) => q.kind === "listening" && q.script)).toHaveLength(30);
    expect(PATH_PASS_MARK).toBe(7);
  });

  it("keeps answers off the learner bank and validates every supplied key with an explanation", () => {
    expect(JSON.stringify(BEGINNER_BANK)).not.toMatch(/"answer"|"explain"/);
    suppliedAnswers.forEach((keys, l) => [...keys].forEach((letter, q) => {
      const idx = "ABCD".indexOf(letter);
      const ok = validateBeginnerSelection(l + 1, q + 1, idx);
      expect(ok.correct).toBe(true);
      expect(ok.explanation.length).toBeGreaterThan(10);
      expect(validateBeginnerSelection(l + 1, q + 1, (idx + 1) % 4).correct).toBe(false);
    }));
  });
});
