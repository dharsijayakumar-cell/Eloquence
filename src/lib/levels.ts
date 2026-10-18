export type LevelTone = "primary" | "coral" | "lavender";

export interface Level {
  id: number;
  title: string;
  focus: string;
  tone: LevelTone;
}

export const LEVELS: Level[] = [
  { id: 1, title: "First Words", focus: "Everyday vocabulary", tone: "primary" },
  { id: 2, title: "Sentence Builders", focus: "Basic grammar", tone: "coral" },
  { id: 3, title: "Present Moments", focus: "Present tenses", tone: "lavender" },
  { id: 4, title: "Daily Talk", focus: "Everyday conversation", tone: "primary" },
  { id: 5, title: "Stories of the Past", focus: "Past tenses", tone: "coral" },
  { id: 6, title: "Word Families", focus: "Vocabulary building", tone: "lavender" },
  { id: 7, title: "Colourful Idioms", focus: "Common idioms", tone: "primary" },
  { id: 8, title: "Looking Ahead", focus: "Future forms", tone: "coral" },
  { id: 9, title: "Read Between the Lines", focus: "Comprehension", tone: "lavender" },
  { id: 10, title: "Phrasal Verbs", focus: "Verb + particle", tone: "primary" },
  { id: 11, title: "Polite & Precise", focus: "Formal communication", tone: "coral" },
  { id: 12, title: "Conditionals", focus: "If, would, could", tone: "lavender" },
  { id: 13, title: "Nuance & Tone", focus: "Advanced vocabulary", tone: "primary" },
  { id: 14, title: "Fluent Expression", focus: "Idioms in context", tone: "coral" },
  { id: 15, title: "Eloquence", focus: "Mastery challenge", tone: "lavender" },
];

export const TOTAL_LEVELS = LEVELS.length;

/** A level is unlocked when it's the first level or the previous one is completed. */
export function isLevelUnlocked(id: number, completed: number[]): boolean {
  return id === 1 || completed.includes(id - 1);
}

/** The next level to play: lowest unlocked, not-yet-completed level. */
export function nextLevelId(completed: number[]): number {
  const next = LEVELS.find((l) => !completed.includes(l.id) && isLevelUnlocked(l.id, completed));
  return next?.id ?? TOTAL_LEVELS;
}

export const toneClasses: Record<LevelTone, { soft: string; text: string }> = {
  primary: { soft: "bg-primary-soft", text: "text-primary" },
  coral: { soft: "bg-coral-soft", text: "text-coral" },
  lavender: { soft: "bg-lavender-soft", text: "text-lavender" },
};
