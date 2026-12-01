import type { Level } from "./levels";
import type { EnglishLevel } from "./recommendations";
import type { Quiz } from "./quizzes";
import { BEGINNER_BANK } from "./question-banks/beginner";
import { ELEMENTARY_BANK } from "./question-banks/elementary";
import { INTERMEDIATE_BANK } from "./question-banks/intermediate";
import { ADVANCED_BANK } from "./question-banks/advanced";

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
export function isPathId(value: unknown): value is PathId { return PATHS.some((path) => path.id === value); }
export const PATH_BANKS: Record<PathId, Record<number, Quiz>> = {
  beginner: BEGINNER_BANK, elementary: ELEMENTARY_BANK, intermediate: INTERMEDIATE_BANK, advanced: ADVANCED_BANK,
};
const TITLES: Record<PathId, string[]> = {
  beginner: ["Everyday Foundations", "People and Places", "Everyday Actions", "Questions That Connect", "Describing Your World", "Time and Routines", "Past Experiences", "Plans and Possibilities", "Everyday Comparisons", "Clear Instructions", "Reading Everyday Messages", "Practical Conversations", "Connecting Ideas", "Finding Your Voice", "Everyday Confidence"],
  elementary: ["Practical Grammar", "Vocabulary in Action", "Present and Past", "Everyday Expressions", "Making Comparisons", "Future Choices", "Modal Meanings", "Sentence Connections", "Reading for Detail", "Phrasal Verbs in Context", "Solving Misunderstandings", "Work and Travel", "Explaining Your Views", "Independent Communication", "The Everyday Communicator"],
  intermediate: ["Precision in Context", "Tense and Aspect", "Vocabulary with Purpose", "Idiomatic Connections", "Conditional Thinking", "Reported Perspectives", "Passive and Active Voices", "Reading Between Lines", "Argument and Evidence", "Register and Tone", "Professional Correspondence", "Complex Sentence Craft", "Critical Comprehension", "Nuanced Communication", "The Confident Professional"],
  advanced: ["Lexical Precision", "Grammatical Nuance", "Subtle Distinctions", "Idioms and Implication", "Rhetorical Structures", "Complex Syntax", "Inference and Ambiguity", "Critical Reading", "Academic Arguments", "Evaluating Evidence", "Style and Register", "Meaning Beyond Words", "Synthesis and Interpretation", "Mastering Nuance", "The Art of Eloquence"],
};
export const PATH_LEVELS: Record<PathId, Level[]> = {
  beginner: makeLevels("beginner"), elementary: makeLevels("elementary"), intermediate: makeLevels("intermediate"), advanced: makeLevels("advanced"),
};
function makeLevels(pathId: PathId): Level[] {
  const path = PATHS.find((p) => p.id === pathId);
  return TITLES[pathId].map((title, index) => ({ id: index + 1, title, focus: `${path?.label ?? pathId} · Stage ${index + 1} of 15`, badge: `${path?.label ?? pathId}: ${title}`, tone: path?.tone ?? "coral" }));
}
/** Reject partial, duplicated, incorrectly mapped or speaking banks instead of silently publishing them. */
export function validatePathBanks(banks: Record<PathId, Record<number, Quiz>>): string[] {
  const issues: string[] = [];
  const prompts = new Set<string>();
  for (const path of PATHS) for (const [id, quiz] of Object.entries(banks[path.id])) {
    const level = Number(id);
    if (!Number.isInteger(level) || level < 1 || level > 15 || quiz.levelId !== level) issues.push(`${path.id}:${id}: invalid level`);
    if (quiz.questions.length !== 10) issues.push(`${path.id}:${id}: expected 10 questions`);
    for (const q of quiz.questions) {
      const key = q.prompt.trim().toLowerCase().replace(/\s+/g, " ");
      if (!key || prompts.has(key)) issues.push(`${path.id}:${id}: empty or duplicate question`);
      prompts.add(key);
      if (q.kind === "speaking") issues.push(`${path.id}:${id}: speaking is not allowed`);
      if (!q.explain.trim() || !Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length || q.options.length < 2 || q.options.some((o) => !o.trim()) || new Set(q.options).size !== q.options.length) issues.push(`${path.id}:${id}: invalid answer mapping`);
    }
  }
  return issues;
}
export function getPathQuiz(pathId: PathId, levelId: number): Quiz | undefined {
  const quiz = PATH_BANKS[pathId][levelId];
  if (!quiz || validatePathBanks(PATH_BANKS).length) return undefined;
  return { ...quiz, passMark: PATH_PASS_MARK, badge: PATH_LEVELS[pathId].find((l) => l.id === levelId)?.badge ?? quiz.badge };
}
export function isPathLevelUnlocked(levelId: number, completed: number[]): boolean {
  return Number.isInteger(levelId) && levelId >= 1 && levelId <= 15 && (levelId === 1 || completed.includes(levelId - 1));
}