import type { Category } from "../learning";
import type { BaseQuestion, Quiz } from "../quizzes";

// Editorial classifications using the owner's definitions, in the authored order.
// G = grammar/transformations, V = words/idioms, R = comprehension/reasoning,
// L = audio comprehension. Supplied categories always take precedence.
const ADVANCED_CATEGORIES = [
  "VGVGVRRLGL",
  "VGVGVRLLGR",
  "VGVVGRLLRV",
  "VGVGVRLLGR",
  "VGVGVRLLRR",
  "VGVRVRLLRG",
  "VGVGVRLLRV",
  "VGVRVRLLGR",
  "VGVRVRLLRR",
  "VGRVVRLLGR",
  "VGVGVRLLRR",
  "VGVGVRLLRR",
  "VGRVVRLLRV",
  "VGVGVRLLRG",
  "VGVRRRLLRR",
] as const;
const CATEGORY_CODES: Record<string, Category> = {
  G: "Grammar",
  V: "Vocabulary",
  R: "Reading",
  L: "Listening",
};

export function categoriseAdvanced(
  banks: Record<number, Quiz<BaseQuestion>>,
): Record<number, Quiz<BaseQuestion>> {
  return Object.fromEntries(
    Object.entries(banks).map(([level, quiz]) => [
      level,
      {
        ...quiz,
        questions: quiz.questions.map((question, index) => {
          const code = ADVANCED_CATEGORIES[Number(level) - 1]?.[index];
          const category = question.category ?? (code ? CATEGORY_CODES[code] : undefined);
          return category ? { ...question, category } : question;
        }),
      },
    ]),
  );
}
