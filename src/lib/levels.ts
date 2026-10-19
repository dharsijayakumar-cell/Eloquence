export type LevelTone = "coral" | "lavender" | "sky" | "peach" | "ink";

export interface Level {
  id: number;
  title: string;
  focus: string;
  tone: LevelTone;
}

const T: LevelTone[] = ["coral", "lavender", "sky", "peach", "ink"];

export const LEVELS: Level[] = [
  ["First Words", "Everyday vocabulary"],
  ["Sentence Builders", "Basic grammar"],
  ["Present Moments", "Present tenses"],
  ["Daily Talk", "Everyday conversation"],
  ["Stories of the Past", "Past tenses"],
  ["Word Families", "Vocabulary building"],
  ["Colourful Idioms", "Common idioms"],
  ["Looking Ahead", "Future forms"],
  ["Read Between the Lines", "Comprehension"],
  ["Phrasal Verbs", "Verb + particle"],
  ["Polite & Precise", "Formal communication"],
  ["Conditionals", "If, would, could"],
  ["Nuance & Tone", "Advanced vocabulary"],
  ["Fluent Expression", "Idioms in context"],
  ["Eloquence", "Mastery challenge"],
].map(([title, focus], i) => ({ id: i + 1, title: title!, focus: focus!, tone: T[i % T.length]! }));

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

export const toneClasses: Record<LevelTone, { soft: string; text: string; solid: string }> = {
  coral: { soft: "bg-coral-soft", text: "text-coral", solid: "bg-coral" },
  lavender: { soft: "bg-lavender-soft", text: "text-lavender", solid: "bg-lavender" },
  sky: { soft: "bg-sky-soft", text: "text-sky", solid: "bg-sky" },
  peach: { soft: "bg-peach-soft", text: "text-peach", solid: "bg-peach" },
  ink: { soft: "bg-primary-soft", text: "text-primary", solid: "bg-primary" },
};
