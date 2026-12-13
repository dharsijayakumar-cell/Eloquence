import { describe, expect, it } from "vitest";
import {
  CATEGORIES,
  EMPTY_LEARNING,
  categoryStats,
  dashboardMessage,
  questionCatalogue,
  recordAnswer,
  type LearningProgress,
} from "@/lib/learning";
import { QUIZZES, type Quiz } from "@/lib/quizzes";

function answerMany(count: number) {
  let progress = EMPTY_LEARNING;
  for (let index = 0; index < count; index++)
    progress = recordAnswer(progress, `1:${(index % 10) + 1}`, true, index).learning;
  return progress;
}

describe("category progress", () => {
  it("uses only Grammar, Vocabulary, Reading and Listening", () => {
    expect(CATEGORIES).toEqual(["Grammar", "Vocabulary", "Reading", "Listening"]);
  });
  it("counts only the 30 existing questions and invents no assignments", () => {
    expect(questionCatalogue(QUIZZES)).toHaveLength(30);
    expect(categoryStats(QUIZZES, EMPTY_LEARNING).map((stat) => stat.total)).toEqual([0, 0, 0, 0]);
  });
  it("tracks attempts, correct, incorrect, unique completion and accuracy independently", () => {
    let progress: LearningProgress = {
      ...EMPTY_LEARNING,
      categories: {
        "1:1": "Vocabulary",
        "1:2": "Vocabulary",
        "2:1": "Reading",
        "15:1": "Vocabulary",
      },
    };
    progress = recordAnswer(progress, "1:1", false, 1).learning;
    progress = recordAnswer(progress, "1:1", true, 2).learning;
    progress = recordAnswer(progress, "2:1", true, 3).learning;
    const vocabulary = categoryStats(QUIZZES, progress).find(
      (stat) => stat.category === "Vocabulary",
    );
    expect(vocabulary).toMatchObject({
      total: 2,
      completed: 1,
      completion: 50,
      attempted: 2,
      correct: 1,
      incorrect: 1,
      accuracy: 50,
    });
    const reading = categoryStats(QUIZZES, progress).find((stat) => stat.category === "Reading");
    expect(reading).toMatchObject({
      total: 1,
      completion: 100,
      attempted: 1,
      correct: 1,
      incorrect: 0,
      accuracy: 100,
    });
  });
  it("includes newly authored levels and explicit categories automatically", () => {
    const quizzes: Record<number, Quiz> = {
      ...QUIZZES,
      15: {
        levelId: 15,
        badge: "Final",
        questions: [
          {
            prompt: "Example",
            options: ["a", "b"],
            answer: 0,
            explain: "Example",
            category: "Grammar",
          },
        ],
      },
    };
    expect(
      categoryStats(quizzes, EMPTY_LEARNING).find((stat) => stat.category === "Grammar")?.total,
    ).toBe(1);
  });
  it("retains recorded answers when an unassigned question is categorised later", () => {
    const progress = recordAnswer(EMPTY_LEARNING, "1:1", true, 1).learning;
    expect(categoryStats(QUIZZES, progress).every((stat) => stat.attempted === 0)).toBe(true);
    expect(
      categoryStats(QUIZZES, { ...progress, categories: { "1:1": "Vocabulary" } }).find(
        (stat) => stat.category === "Vocabulary",
      ),
    ).toMatchObject({ attempted: 1, completion: 100 });
  });
});

describe("correct-answer streak rules", () => {
  it.each([
    [3, "Quick Learner"],
    [5, "Sharp Mind"],
    [10, "Perfect Streak"],
    [15, "Champion"],
    [20, "Mastermind"],
    [50, "Streak Legend"],
  ])("awards %i correct answers as %s", (count, name) => {
    const threshold = Number(count);
    const before = answerMany(threshold - 1);
    expect(before.streakBadges).not.toContain(threshold);
    const result = recordAnswer(before, "3:1", true, 30);
    expect(result.earned).toEqual({ count: threshold, name });
    expect(result.learning.currentStreak).toBe(threshold);
    expect(result.learning.highestStreak).toBe(threshold);
    expect(result.learning.streakBadges).toContain(threshold);
  });
  it("resets only current streak on an incorrect answer, retaining the highest and badges", () => {
    const result = recordAnswer(answerMany(5), "2:1", false, 20);
    expect(result.learning.currentStreak).toBe(0);
    expect(result.learning.highestStreak).toBe(5);
    expect(result.learning.streakBadges).toEqual([3, 5]);
  });
  it("continues across levels", () => {
    const first = answerMany(2);
    expect(recordAnswer(first, "2:1", true, 20).learning.currentStreak).toBe(3);
  });
  it("awards each badge once, even after resetting and reaching it again", () => {
    let progress = recordAnswer(answerMany(50), "1:1", false, 50).learning;
    for (let index = 0; index < 50; index++) {
      const result = recordAnswer(progress, "1:1", true, index);
      expect(result.earned).toBeUndefined();
      progress = result.learning;
    }
    expect(progress.streakBadges).toEqual([3, 5, 10, 15, 20, 50]);
  });
});

describe("companion activity", () => {
  it("welcomes returning learners after a break", () => {
    expect(dashboardMessage({ ...EMPTY_LEARNING, lastActiveAt: 1 }, 4 * 60 * 60 * 1000 + 1)).toBe(
      "Welcome back! Let's learn something new today!",
    );
  });
  it("connects recent activity to the appropriate encouragement", () => {
    expect(dashboardMessage(recordAnswer(EMPTY_LEARNING, "1:1", false, 10).learning, 11)).toBe(
      "Don't worry! Every mistake helps you learn.",
    );
    expect(dashboardMessage(answerMany(3), 4)).toBe(
      "You're amazing! You've earned a new streak badge!",
    );
  });
});
