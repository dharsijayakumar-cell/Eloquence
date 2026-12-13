import type { Profile } from "./store";

export type EnglishLevel = "beginner" | "elementary" | "intermediate" | "advanced";

export const ENGLISH_LEVELS: { id: EnglishLevel; label: string; blurb: string }[] = [
  { id: "beginner", label: "Beginner", blurb: "I know basic words and simple sentences." },
  {
    id: "elementary",
    label: "Elementary",
    blurb: "I understand simple English but struggle to speak confidently.",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    blurb: "I can communicate, but I sometimes make mistakes or hesitate.",
  },
  { id: "advanced", label: "Advanced", blurb: "I communicate well and want to refine my fluency." },
];

export const GOALS: { id: string; label: string }[] = [
  { id: "speak", label: "Speak confidently in everyday conversations." },
  { id: "academics", label: "Improve English for college or academics." },
  { id: "interviews", label: "Prepare for interviews and career opportunities." },
  { id: "grammar", label: "Improve grammar and vocabulary." },
  { id: "presentations", label: "Give presentations and speak in public." },
  { id: "writing", label: "Write better and express my ideas clearly." },
  { id: "confidence", label: "Feel more confident communicating with others." },
  { id: "other", label: "Other" },
];

export function englishLevelLabel(id: EnglishLevel | undefined): string | undefined {
  return ENGLISH_LEVELS.find((l) => l.id === id)?.label;
}

export function goalLabel(id: string): string {
  return GOALS.find((g) => g.id === id)?.label ?? id;
}

/** Picks one honest recommendation from the learner's stated level and goals. */
export function recommendationFor(profile: Pick<Profile, "englishLevel" | "goals">): string {
  const goals = profile.goals ?? [];
  if (profile.englishLevel === "beginner")
    return "Let's build your English foundations, one step at a time.";
  if (goals.includes("interviews")) return "Let's practise clear, professional communication.";
  if (goals.includes("academics"))
    return "Let's strengthen your grammar, vocabulary and written expression.";
  if (goals.some((g) => g === "speak" || g === "confidence" || g === "presentations"))
    return "Let's turn what you know into confident everyday communication.";
  if (profile.englishLevel === "advanced")
    return "Let's refine your fluency and polish your expression.";
  return "Let's keep building your English, one level at a time.";
}
