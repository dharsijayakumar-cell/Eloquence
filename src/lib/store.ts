import { useSyncExternalStore } from "react";
import type { CompanionId } from "./companions";
import {
  EMPTY_LEARNING,
  isCategory,
  recordAnswer,
  type Category,
  type LearningProgress,
} from "./learning";
import { QUIZZES, isScored } from "./quizzes";
import type { QuizSession } from "./quiz-session";
import { getPathQuiz, isPathLevelUnlocked, type PathId } from "./paths";
import {
  checkpointPath,
  emptyPathProgress,
  recordPathSelection,
  type PathAnswerOutcome,
  type PathProgress,
} from "./path-progress";
import { isPathComplete, nextProficiency } from "./path-certificates";

export type ThemeName = "warm-light" | "night-shade";

export interface Profile {
  name: string;
  email?: string | undefined;
  companion: CompanionId;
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
  learning: LearningProgress;
  quizSessions: Record<number, QuizSession>;
  paths: Partial<Record<PathId, PathProgress>>;
}

const KEY = "eloquence:v1";
const EMPTY_PROGRESS: Progress = { completedLevels: [], xp: 0, badges: [] };
const DEFAULT_STATE: AppState = {
  profile: null,
  theme: "warm-light",
  progress: EMPTY_PROGRESS,
  learning: EMPTY_LEARNING,
  quizSessions: {},
  paths: {},
};

export const emptyAppState = (): AppState => ({
  profile: null,
  theme: "warm-light",
  progress: { completedLevels: [], xp: 0, badges: [] },
  learning: { ...EMPTY_LEARNING, answers: {}, categories: {}, streakBadges: [] },
  quizSessions: {},
  paths: {},
});
let persistProgress: ((state: AppState) => void) | null = null;
export function setProgressPersistence(save: ((state: AppState) => void) | null) {
  persistProgress = save;
}
export function getCurrentState(): AppState {
  load();
  return state;
}
export function replaceAppState(next: AppState) {
  loaded = true;
  state = { ...emptyAppState(), ...next };
  if (typeof window !== "undefined") window.localStorage.setItem(KEY, JSON.stringify(state));
  applyTheme(state.theme);
  listeners.forEach((listener) => listener());
}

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
        learning: { ...EMPTY_LEARNING, ...parsed.learning },
        quizSessions: parsed.quizSessions ?? {},
        paths: parsed.paths ?? {},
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
  persistProgress?.(state);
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
  continuePath(pathId: PathId) {
    load();
    const next = nextProficiency(pathId);
    if (!state.profile || !next || !isPathComplete(state.paths[pathId])) return;
    setState({ profile: { ...state.profile, englishLevel: next } });
    return next;
  },
  resetAll() {
    setState({
      profile: null,
      progress: EMPTY_PROGRESS,
      learning: EMPTY_LEARNING,
      quizSessions: {},
      paths: {},
    });
  },
  savePathSession(pathId: PathId, levelId: number, session: QuizSession) {
    load();
    const quiz = getPathQuiz(pathId, levelId);
    const progress = state.paths[pathId] ?? emptyPathProgress();
    if (
      state.profile?.englishLevel !== pathId ||
      !quiz ||
      !isPathLevelUnlocked(levelId, progress.completedLevels)
    )
      return;
    setState({ paths: { ...state.paths, [pathId]: checkpointPath(progress, quiz, session) } });
  },
  recordPathAnswer(
    pathId: PathId,
    levelId: number,
    session: QuizSession,
    outcome?: PathAnswerOutcome,
  ) {
    load();
    const quiz = getPathQuiz(pathId, levelId);
    const progress = state.paths[pathId] ?? emptyPathProgress();
    if (
      state.profile?.englishLevel !== pathId ||
      !quiz ||
      !isPathLevelUnlocked(levelId, progress.completedLevels)
    )
      return;
    const result = recordPathSelection(progress, pathId, quiz, session, Date.now(), outcome);
    setState({ paths: { ...state.paths, [pathId]: result.progress } });
    return result.earned;
  },
  saveQuizSession(levelId: number, session: QuizSession) {
    load();
    if (!QUIZZES[levelId]) return;
    const quizSessions = { ...state.quizSessions };
    if (session.done) delete quizSessions[levelId];
    else quizSessions[levelId] = session;
    setState({ quizSessions });
  },
  assignCategory(levelId: number, number: number, category: Category | null) {
    load();
    if (!QUIZZES[levelId]?.questions[number - 1] || (category !== null && !isCategory(category)))
      return;
    const categories = { ...state.learning.categories };
    const key = `${levelId}:${number}`;
    if (category === null) delete categories[key];
    else categories[key] = category;
    setState({ learning: { ...state.learning, categories } });
  },
  recordQuizAnswer(levelId: number, number: number, correct: boolean, session?: QuizSession) {
    load();
    const question = QUIZZES[levelId]?.questions[number - 1];
    if (!question || !isScored(question)) return;
    const result = recordAnswer(state.learning, `${levelId}:${number}`, correct, Date.now());
    setState({
      learning: result.learning,
      ...(session ? { quizSessions: { ...state.quizSessions, [levelId]: session } } : {}),
    });
    return result.earned;
  },
  touchActivity() {
    load();
    setState({ learning: { ...state.learning, lastActiveAt: Date.now() } });
  },
  /** Issues the completion certificate exactly once; later calls are ignored. */
  issueCertificate(id: string, issuedAt: string) {
    load();
    if (state.progress.certificateId) return;
    setState({ progress: { ...state.progress, certificateId: id, certificateIssuedAt: issuedAt } });
  },
  /** Records a passed level; XP only counts the first completion. */
  completeLevel(levelId: number, xp: number, badge: string) {
    load();
    const p = state.progress;
    if (p.completedLevels.includes(levelId)) return;
    setState({
      learning: { ...state.learning, activity: "level", lastActiveAt: Date.now() },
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
