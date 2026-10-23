export type LevelTone = "coral" | "lavender" | "sky" | "peach" | "ink";

export interface Level {
  id: number;
  title: string;
  focus: string;
  tone: LevelTone;
  /** Unique badge name earned on passing this level. */
  badge: string;
}

const T = ["coral", "lavender", "sky", "peach", "ink"] as const;

export const LEVELS: Level[] = ([
  ["Wordwood Welcome", "Everyday vocabulary in context", "Wordwood Explorer"],
  ["Grammar Galaxy", "Core grammar structures", "Grammar Voyager"],
  ["The Vocabulary Vault", "Building a richer vocabulary", "Vault Keyholder"],
  ["Idiom Island", "Idioms and everyday expressions", "Island Insider"],
  ["Sentence Safari", "Crafting clear, natural sentences", "Sentence Scout"],
  ["The Tense Temple", "Past, present and future tenses", "Tense Keeper"],
  ["Phrase Potion Lab", "Phrasal verbs and set phrases", "Potion Brewer"],
  ["The Context Code", "Meaning from context clues", "Code Breaker"],
  ["Mystery Manuscripts", "Reading comprehension", "Manuscript Sleuth"],
  ["The Word Detective", "Spelling and word usage", "Chief Detective"],
  ["The Fluent Forest", "Everyday conversation skills", "Forest Fluent"],
  ["Riddle Realm", "Nuance, inference and tone", "Riddle Solver"],
  ["The Expression Express", "Advanced expressions in context", "Express Passenger"],
  ["The Eloquence Enigma", "Formal and professional English", "Enigma Unravelled"],
  ["The Crown of Eloquence", "The mastery challenge", "Crowned Eloquent"],
] satisfies [string, string, string][]).map(([title, focus, badge], i) => ({
  id: i + 1,
  title,
  focus,
  badge,
  tone: T[i % T.length] ?? "coral",
}));

export const TOTAL_LEVELS = LEVELS.length;
export const PLAYABLE_LEVELS = 3;

export function completedLevelCount(completed: number[]): number {
  return LEVELS.filter((level) => completed.includes(level.id)).length;
}

export function hasCompletedJourney(completed: number[]): boolean {
  return LEVELS.every((level) => completed.includes(level.id));
}

/** A level is unlocked when it's the first level or the previous one is completed. */
export function isLevelUnlocked(id: number, completed: number[]): boolean {
  return Number.isInteger(id) && id >= 1 && id <= PLAYABLE_LEVELS && (id === 1 || completed.includes(id - 1));
}

/** The next level to play: lowest unlocked, not-yet-completed level. */
export function nextLevelId(completed: number[]): number {
  const next = LEVELS.find((l) => !completed.includes(l.id) && isLevelUnlocked(l.id, completed));
  return next?.id ?? PLAYABLE_LEVELS;
}

export const toneClasses: Record<LevelTone, { soft: string; text: string; solid: string }> = {
  coral: { soft: "bg-coral-soft", text: "text-coral", solid: "bg-coral" },
  lavender: { soft: "bg-lavender-soft", text: "text-lavender", solid: "bg-lavender" },
  sky: { soft: "bg-sky-soft", text: "text-sky", solid: "bg-sky" },
  peach: { soft: "bg-peach-soft", text: "text-peach", solid: "bg-peach" },
  ink: { soft: "bg-primary-soft", text: "text-primary", solid: "bg-primary" },
};
