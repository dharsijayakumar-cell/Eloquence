import { EMPTY_LEARNING, recordAnswer, type Category, type LearningProgress } from "./learning";
import { advanceQuizSession, type QuizSession } from "./quiz-session";
import { PATH_PASS_MARK, type PathId } from "./paths";
import { XP_PER_CORRECT, type BaseQuestion, type Quiz } from "./quizzes";
import { isPathComplete, type PathCertificate } from "./path-certificates";
import { newCertificateId } from "./certificate";

export interface Mistake {
  pathId: PathId;
  levelId: number;
  questionNumber: number;
  prompt: string;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  answeredAt: string;
  /** Present only when the owner has explicitly assigned a category. */
  category?: Category;
}
export interface PathProgress {
  completedLevels: number[];
  xp: number;
  badges: string[];
  scores: Record<number, { firstAttempt: number; score: number }>;
  sessions: Record<number, QuizSession>;
  mistakes: Mistake[];
  learning: LearningProgress;
  attempts?: Record<
    number,
    { id: string; score: number; firstAttempt: number; passed: boolean; completedAt: string }[]
  >;
  certificate?: PathCertificate;
}
export interface PathAnswerOutcome {
  correct: boolean;
  correctIndex: number;
  explanation: string;
}
export function emptyPathProgress(): PathProgress {
  return {
    completedLevels: [],
    xp: 0,
    badges: [],
    scores: {},
    sessions: {},
    mistakes: [],
    learning: { ...EMPTY_LEARNING },
  };
}
export function checkpointPath(
  progress: PathProgress,
  quiz: Quiz<BaseQuestion>,
  session: QuizSession,
  now: number = Date.now(),
): PathProgress {
  const sessions = { ...progress.sessions };
  if (session.done) delete sessions[quiz.levelId];
  else sessions[quiz.levelId] = session;
  if (!session.done && !session.roundDone) return { ...progress, sessions };
  const score = session.correct.length;
  const passed = session.done && score >= PATH_PASS_MARK;
  const oldScore = progress.scores[quiz.levelId];
  const oldAttempts = progress.attempts?.[quiz.levelId] ?? [];
  const id = session.attemptId ?? `legacy-${quiz.levelId}-${session.firstAttempt ?? score}`;
  const oldAttempt = oldAttempts.find((attempt) => attempt.id === id);
  const attempt = {
    id,
    score: Math.max(oldAttempt?.score ?? 0, score),
    firstAttempt: oldAttempt?.firstAttempt ?? session.firstAttempt ?? score,
    passed: passed || oldAttempt?.passed === true,
    completedAt: oldAttempt?.completedAt ?? new Date(now).toISOString(),
  };
  const attempts = {
    ...progress.attempts,
    [quiz.levelId]: [...oldAttempts.filter((item) => item.id !== id), attempt],
  };
  const scores = {
    ...progress.scores,
    [quiz.levelId]: {
      firstAttempt: oldScore?.firstAttempt ?? session.firstAttempt ?? score,
      score: Math.max(oldScore?.score ?? 0, score),
    },
  };
  const reward = passed && !progress.completedLevels.includes(quiz.levelId);
  const completed: PathProgress = {
    ...progress,
    sessions,
    attempts,
    scores,
    completedLevels: reward
      ? [...progress.completedLevels, quiz.levelId].sort((a, b) => a - b)
      : progress.completedLevels,
    xp: progress.xp + (reward ? score * XP_PER_CORRECT : 0),
    badges:
      reward && !progress.badges.includes(quiz.badge)
        ? [...progress.badges, quiz.badge]
        : progress.badges,
  };
  if (isPathComplete(completed) && !completed.certificate) {
    completed.certificate = {
      id: newCertificateId(new Date(now)),
      completedAt: new Date(now).toISOString(),
    };
  }
  return completed;
}
export function recordPathSelection(
  progress: PathProgress,
  pathId: PathId,
  quiz: Quiz<BaseQuestion>,
  session: QuizSession,
  now: number,
  outcome?: PathAnswerOutcome,
) {
  const index = session.queue[session.i];
  const question = index === undefined ? undefined : quiz.questions[index];
  if (index === undefined || !question || session.picked === null)
    return { progress, earned: undefined };
  const previous = progress.sessions[quiz.levelId];
  if (
    previous?.i === session.i &&
    previous.picked !== null &&
    previous.picked !== undefined &&
    !previous.roundDone
  )
    return { progress, earned: undefined };
  const hasLocalAnswer = "answer" in question && typeof question.answer === "number";
  const correct = outcome?.correct ?? (hasLocalAnswer && session.picked === question.answer);
  const localAnswer = hasLocalAnswer ? (question.options[question.answer as number] ?? "") : "";
  const correctAnswer = outcome ? (question.options[outcome.correctIndex] ?? "") : localAnswer;
  const explanation =
    outcome?.explanation ??
    ("explain" in question && typeof question.explain === "string" ? question.explain : "");
  const result = recordAnswer(progress.learning, `${quiz.levelId}:${index + 1}`, correct, now);
  const mistake: Mistake = {
    pathId,
    levelId: quiz.levelId,
    questionNumber: index + 1,
    prompt: question.prompt,
    selectedAnswer: question.options[session.picked] ?? "",
    correctAnswer,
    explanation,
    answeredAt: new Date(now).toISOString(),
    ...(question.category ? { category: question.category } : {}),
  };
  // Final answers complete atomically, even if the learner leaves before See results.
  const checkpoint =
    session.i + 1 === session.queue.length ? advanceQuizSession(session, quiz) : session;
  return {
    progress: checkpointPath(
      {
        ...progress,
        learning: result.learning,
        mistakes: correct ? progress.mistakes : [...progress.mistakes, mistake],
      },
      quiz,
      checkpoint,
      now,
    ),
    earned: result.earned,
  };
}
