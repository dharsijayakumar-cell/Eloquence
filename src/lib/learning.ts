import type { BaseQuestion, Quiz } from "./quizzes";

export const CATEGORIES = ["Grammar", "Vocabulary", "Reading", "Listening"] as const;
export type Category = (typeof CATEGORIES)[number];
export function isCategory(value: unknown): value is Category {
  return CATEGORIES.some((category) => category === value);
}
export const STREAK_MILESTONES = [
  { count: 3, name: "Quick Learner" },
  { count: 5, name: "Sharp Mind" },
  { count: 10, name: "Perfect Streak" },
  { count: 15, name: "Champion" },
  { count: 20, name: "Mastermind" },
  { count: 50, name: "Streak Legend" },
] as const;
export type Activity = "correct" | "incorrect" | "level" | "streak";
export interface AnswerRecord {
  attempted: number;
  correct: number;
  incorrect: number;
}
export interface LearningProgress {
  answers: Record<string, AnswerRecord>;
  categories: Record<string, Category>;
  currentStreak: number;
  highestStreak: number;
  streakBadges: number[];
  lastActiveAt: number | null;
  activity: Activity | null;
}
export const EMPTY_LEARNING: LearningProgress = {
  answers: {},
  categories: {},
  currentStreak: 0,
  highestStreak: 0,
  streakBadges: [],
  lastActiveAt: null,
  activity: null,
};
/** Existing questions only; future levels are included automatically when authored. */
export function questionCatalogue(quizzes: Record<number, Quiz<BaseQuestion>>) {
  return Object.values(quizzes).flatMap((quiz) =>
    quiz.questions.map((question, index) => ({
      key: `${quiz.levelId}:${index + 1}`,
      levelId: quiz.levelId,
      number: index + 1,
      question,
    })),
  );
}
export function recordAnswer(
  progress: LearningProgress,
  key: string,
  correct: boolean,
  now: number,
) {
  const old = progress.answers[key] ?? { attempted: 0, correct: 0, incorrect: 0 };
  const currentStreak = correct ? progress.currentStreak + 1 : 0;
  const earned = STREAK_MILESTONES.find(
    (badge) => badge.count === currentStreak && !progress.streakBadges.includes(badge.count),
  );
  const learning: LearningProgress = {
    ...progress,
    answers: {
      ...progress.answers,
      [key]: {
        attempted: old.attempted + 1,
        correct: old.correct + (correct ? 1 : 0),
        incorrect: old.incorrect + (correct ? 0 : 1),
      },
    },
    currentStreak,
    highestStreak: Math.max(progress.highestStreak, currentStreak),
    streakBadges: earned ? [...progress.streakBadges, earned.count] : progress.streakBadges,
    lastActiveAt: now,
    activity: earned ? "streak" : correct ? "correct" : "incorrect",
  };
  return { learning, earned };
}
export function categoryStats(
  quizzes: Record<number, Quiz<BaseQuestion>>,
  progress: LearningProgress,
) {
  const catalogue = questionCatalogue(quizzes);
  return CATEGORIES.map((category) => {
    const questions = catalogue.filter(
      ({ key, question }) => (progress.categories[key] ?? question.category) === category,
    );
    const totals = questions.reduce(
      (sum, { key }) => {
        const answer = progress.answers[key];
        return {
          attempted: sum.attempted + (answer?.attempted ?? 0),
          correct: sum.correct + (answer?.correct ?? 0),
          incorrect: sum.incorrect + (answer?.incorrect ?? 0),
          completed: sum.completed + (answer && answer.attempted > 0 ? 1 : 0),
        };
      },
      { attempted: 0, correct: 0, incorrect: 0, completed: 0 },
    );
    return {
      category,
      ...totals,
      total: questions.length,
      completion: questions.length ? (totals.completed / questions.length) * 100 : 0,
      accuracy: totals.attempted ? (totals.correct / totals.attempted) * 100 : 0,
    };
  });
}
export const COMPANION_MESSAGES = {
  ready: "Ready to learn something new today?",
  correct: "Amazing work! Keep going!",
  incorrect: "Don't worry! Every mistake helps you learn.",
  level: "Fantastic! You have conquered another level!",
  streak: "You're amazing! You've earned a new streak badge!",
  returning: "Welcome back! Let's learn something new today!",
};
export function dashboardMessage(progress: LearningProgress, now: number) {
  if (progress.lastActiveAt !== null && now - progress.lastActiveAt >= 4 * 60 * 60 * 1000)
    return COMPANION_MESSAGES.returning;
  return progress.activity ? COMPANION_MESSAGES[progress.activity] : COMPANION_MESSAGES.ready;
}
