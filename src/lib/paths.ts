import type { Level } from "./levels";
import type { EnglishLevel } from "./recommendations";
import type { BaseQuestion, Question, Quiz } from "./quizzes";
import { BEGINNER_BANK } from "./question-banks/beginner";
import { ELEMENTARY_BANK } from "./question-banks/elementary";
import { INTERMEDIATE_BANK } from "./question-banks/intermediate";
import { ADVANCED_BANK } from "./question-banks/advanced";
import { categoriseAdvanced } from "./question-banks/categories";
import { INTERMEDIATE_EXPLANATIONS } from "./question-banks/intermediate-explanations";

export type PathId = EnglishLevel;
export const PATH_PASS_MARK = 7;
export const PATH_LEVEL_COUNT = 15;
export const QUESTIONS_PER_LEVEL = 10;
export const PATHS: { id: PathId; label: string; tagline: string; tone: Level["tone"] }[] = [
  { id: "beginner", label: "Beginner", tagline: "Start with Confidence", tone: "coral" },
  { id: "elementary", label: "Elementary", tagline: "Build Your Skills", tone: "peach" },
  { id: "intermediate", label: "Intermediate", tagline: "Take It Further", tone: "sky" },
  { id: "advanced", label: "Advanced", tagline: "Challenge Your Mastery", tone: "lavender" },
];
export function isPathId(value: unknown): value is PathId {
  return PATHS.some((path) => path.id === value);
}
export const PATH_BANKS: Record<PathId, Record<number, Quiz<BaseQuestion>>> = {
  beginner: BEGINNER_BANK,
  elementary: ELEMENTARY_BANK,
  intermediate: INTERMEDIATE_BANK,
  advanced: categoriseAdvanced(ADVANCED_BANK),
};
const TITLES: Record<PathId, string[]> = {
  beginner: [
    "Everyday English Foundations",
    "Building Daily Communication",
    "Understanding Everyday Situations",
    "Improving Sentence Accuracy",
    "Confident Everyday English",
    "Talking About Routines",
    "Asking and Giving Information",
    "Making Simple Plans",
    "Understanding Instructions",
    "Describing Experiences",
    "Simple Problem-Solving English",
    "Understanding Simple Comparisons",
    "Communicating with Confidence",
    "Using English in Different Settings",
    "Beginner Confidence Check",
  ],
  elementary: [
    "Building Confidence",
    "Expressing Yourself",
    "Using English in Context",
    "Accuracy and Clarity",
    "Developing Independence",
    "Communicating with Precision",
    "Understanding Nuance",
    "Structured Thinking",
    "Developing Analytical Skills",
    "Contextual Fluency",
    "Interpreting Information",
    "Reasoning Through Language",
    "Critical Comprehension",
    "Refining Language Skills",
    "Elementary Mastery",
  ],
  intermediate: [
    "Building Accuracy",
    "Expressing Ideas Clearly",
    "Understanding Context",
    "Applying Grammar and Vocabulary",
    "Sentence Structure and Interpretation",
    "Understanding Nuances",
    "Advanced Intermediate Expressions",
    "Critical Understanding",
    "Complex Language Use",
    "Inference and Precision",
    "Evaluating Arguments",
    "Advanced Intermediate Comprehension",
    "Subtle Meaning and Reasoning",
    "Complex Interpretation",
    "Intermediate Mastery Challenge",
  ],
  advanced: [
    "Linguistic Precision",
    "The Art of Expression",
    "Beyond Literal Meaning",
    "Precision and Perspective",
    "The Power of Nuance",
    "Rhetoric and Reasoning",
    "Academic Mastery",
    "Language in Context",
    "Critical Interpretation",
    "The Art of Persuasion",
    "Intellectual Discourse",
    "Advanced Comprehension",
    "Language and Influence",
    "Mastering Complexity",
    "The Pinnacle of Eloquence",
  ],
};
export const PATH_LEVELS: Record<PathId, Level[]> = {
  beginner: makeLevels("beginner"),
  elementary: makeLevels("elementary"),
  intermediate: makeLevels("intermediate"),
  advanced: makeLevels("advanced"),
};
function makeLevels(pathId: PathId): Level[] {
  const path = PATHS.find((p) => p.id === pathId);
  return TITLES[pathId].map((title, index) => ({
    id: index + 1,
    title,
    focus: `${path?.label ?? pathId} · Stage ${index + 1} of 15`,
    badge: `${path?.label ?? pathId}: ${title}`,
    tone: path?.tone ?? "coral",
  }));
}
/** Reject partial, duplicated, incorrectly mapped or speaking banks instead of silently publishing them. */
/** Owner-supplied repeats kept verbatim (path:level:question). Beginner L7 Q5 repeats L5 Q2. */
const SUPPLIED_REPEATS = new Set(["beginner:7:5"]);
export function validatePathBanks(
  banks: Record<PathId, Record<number, Quiz<BaseQuestion>>>,
): string[] {
  const issues: string[] = [];
  const prompts = new Set<string>();
  for (const path of PATHS)
    for (const [id, quiz] of Object.entries(banks[path.id])) {
      const level = Number(id);
      if (!Number.isInteger(level) || level < 1 || level > 15 || quiz.levelId !== level)
        issues.push(`${path.id}:${id}: invalid level`);
      if (quiz.questions.length !== 10) issues.push(`${path.id}:${id}: expected 10 questions`);
      for (const [qIndex, q] of quiz.questions.entries()) {
        const key = `${q.prompt.trim().toLowerCase().replace(/\s+/g, " ")}|${q.options.map((option) => option.trim().toLowerCase()).join("|")}`;
        if (!key || (prompts.has(key) && !SUPPLIED_REPEATS.has(`${path.id}:${id}:${qIndex + 1}`)))
          issues.push(`${path.id}:${id}: empty or duplicate question`);
        prompts.add(key);
        if (q.kind === "speaking") issues.push(`${path.id}:${id}: speaking is not allowed`);
        if (
          q.options.length < 2 ||
          q.options.some((o) => !o.trim()) ||
          new Set(q.options).size !== q.options.length
        )
          issues.push(`${path.id}:${id}: invalid options`);
        if (!quiz.secure) {
          const authored = q as Question;
          if (
            !authored.explain?.trim() ||
            !Number.isInteger(authored.answer) ||
            authored.answer < 0 ||
            authored.answer >= q.options.length
          )
            issues.push(`${path.id}:${id}: invalid answer mapping`);
        }
      }
    }
  return issues;
}
const PATH_BANK_ISSUES = validatePathBanks(PATH_BANKS);
const PATH_QUIZ_CACHE = new Map<string, Quiz<BaseQuestion>>();
export function getPathQuiz(pathId: PathId, levelId: number): Quiz<BaseQuestion> | undefined {
  const key = `${pathId}:${levelId}`;
  const cached = PATH_QUIZ_CACHE.get(key);
  if (cached) return cached;
  const quiz = PATH_BANKS[pathId][levelId];
  if (!quiz || PATH_BANK_ISSUES.length) return undefined;
  const explanations = pathId === "intermediate" ? INTERMEDIATE_EXPLANATIONS[levelId] : undefined;
  const resolved: Quiz<BaseQuestion> = {
    ...quiz,
    questions: explanations
      ? quiz.questions.map((question, index) =>
          "explain" in question
            ? { ...question, explain: explanations[index] ?? question.explain }
            : question,
        )
      : quiz.questions,
    passMark: PATH_PASS_MARK,
    badge: PATH_LEVELS[pathId].find((l) => l.id === levelId)?.badge ?? quiz.badge,
  };
  PATH_QUIZ_CACHE.set(key, resolved);
  return resolved;
}
export function isPathLevelUnlocked(levelId: number, completed: number[]): boolean {
  return (
    Number.isInteger(levelId) &&
    levelId >= 1 &&
    levelId <= 15 &&
    (levelId === 1 || completed.includes(levelId - 1))
  );
}
