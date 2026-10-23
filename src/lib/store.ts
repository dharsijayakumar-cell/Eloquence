import { useSyncExternalStore } from "react";
import type { CompanionId } from "./companions";
import { hasCompletedJourney, isLevelUnlocked } from "./levels";

export type ThemeName = "warm-light" | "night-shade";

export interface Profile {
  name: string;
  email?: string | undefined;
  companion: CompanionId | null;
  createdAt: string;
  englishLevel?: "beginner" | "elementary" | "intermediate" | "advanced" | undefined;
  goals?: string[] | undefined;
  customGoal?: string | undefined;
  specifics?: string | undefined;
}

export interface Progress {
  completedLevels: number[];
  xp: number;
  badges: string[];
  /** Set once, when the certificate is genuinely unlocked. */
  certificateId?: string | undefined;
  certificateIssuedAt?: string | undefined;
}

export interface AppState {
  profile: Profile | null;
  theme: ThemeName;
  progress: Progress;
  quizAttempts: Record<number, QuizAttempt>;
}

export interface QuizAttempt {
  queue: number[];
  index: number;
  picked: number | null;
  runCorrect: number[];
  correctIndices: number[];
  firstAttempt: number | null;
  roundDone: boolean;
  done: boolean;
}

const KEY = "eloquence:v1";
const EMPTY_PROGRESS: Progress = { completedLevels: [], xp: 0, badges: [] };
const DEFAULT_STATE: AppState = { profile: null, theme: "warm-light", progress: EMPTY_PROGRESS, quizAttempts: {} };

let state: AppState = DEFAULT_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      state = {
        profile: parsed.profile ?? null,
        theme: parsed.theme === "night-shade" ? "night-shade" : "warm-light",
        progress: { ...EMPTY_PROGRESS, ...parsed.progress },
        quizAttempts: parsed.quizAttempts ?? {},
      };
    }
  } catch {
    state = DEFAULT_STATE;
  }
  applyTheme(state.theme);
}

export function applyTheme(theme: ThemeName) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", theme === "night-shade");
}

function setState(patch: Partial<AppState>) {
  load();
  state = { ...state, ...patch };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable */
  }
  applyTheme(state.theme);
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => DEFAULT_STATE;
const hydratedSnapshot = () => true;
const notHydrated = () => false;

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** True once local storage has been read on the client. */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, hydratedSnapshot, notHydrated);
}

export const actions = {
  saveProfile(profile: Omit<Profile, "createdAt"> & { createdAt?: string }) {
    setState({
      profile: { ...profile, createdAt: profile.createdAt ?? new Date().toISOString() },
    });
  },
  setTheme(theme: ThemeName) {
    setState({ theme });
  },
  resetAll() {
    setState({ profile: null, progress: EMPTY_PROGRESS, quizAttempts: {}, theme: "warm-light" });
  },
  saveQuizAttempt(levelId: number, attempt: QuizAttempt) {
    load();
    setState({ quizAttempts: { ...state.quizAttempts, [levelId]: attempt } });
  },
  /** Issues the completion certificate exactly once; later calls are ignored. */
  issueCertificate(id: string, issuedAt: string) {
    load();
    if (!state.profile || !hasCompletedJourney(state.progress.completedLevels) || state.progress.certificateId) return;
    setState({ progress: { ...state.progress, certificateId: id, certificateIssuedAt: issuedAt } });
  },
  /** Records a passed level; XP only counts the first completion. */
  completeLevel(levelId: number, xp: number, badge: string) {
    load();
    const p = state.progress;
    if (!state.profile || !isLevelUnlocked(levelId, p.completedLevels) || p.completedLevels.includes(levelId)) return;
    setState({
      progress: {
        ...p,
        completedLevels: [...p.completedLevels, levelId].sort((a, b) => a - b),
        xp: p.xp + xp,
        badges: p.badges.includes(badge) ? p.badges : [...p.badges, badge],
      },
    });
  },
};

/** Inline script that applies the saved theme before first paint. */
export const THEME_BOOT_SCRIPT = `try{var s=JSON.parse(localStorage.getItem("${KEY}")||"{}");if(s.theme==="night-shade")document.documentElement.classList.add("dark")}catch(e){}`;
