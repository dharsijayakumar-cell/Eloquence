import { EMPTY_LEARNING, recordAnswer, type LearningProgress } from "./learning";
import { advanceQuizSession, type QuizSession } from "./quiz-session";
import { PATH_PASS_MARK, type PathId } from "./paths";
import { XP_PER_CORRECT, type Quiz } from "./quizzes";

export interface Mistake {
  pathId: PathId;
  levelId: number;
  questionNumber: number;
  prompt: string;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  answeredAt: string;
}
export interface PathProgress {
  completedLevels: number[];
  xp: number;
  badges: string[];
  scores: Record<number, { firstAttempt: number; score: number }>;
  sessions: Record<number, QuizSession>;
  mistakes: Mistake[];
  learning: LearningProgress;
}
export function emptyPathProgress(): PathProgress {
  return { completedLevels: [], xp: 0, badges: [], scores: {}, sessions: {}, mistakes: [], learning: { ...EMPTY_LEARNING } };
}
export function checkpointPath(progress: PathProgress, quiz: Quiz, session: QuizSession): PathProgress {
  const sessions = { ...progress.sessions };
  if (session.done) delete sessions[quiz.levelId];
  else sessions[quiz.levelId] = session;
  if (!session.done || session.correct.length < PATH_PASS_MARK || progress.completedLevels.includes(quiz.levelId)) return { ...progress, sessions };
  return { ...progress, sessions, completedLevels: [...progress.completedLevels, quiz.levelId].sort((a, b) => a - b), xp: progress.xp + session.correct.length * XP_PER_CORRECT, badges: [...progress.badges, quiz.badge], scores: { ...progress.scores, [quiz.levelId]: { firstAttempt: session.firstAttempt ?? session.correct.length, score: session.correct.length } } };
}
export function recordPathSelection(progress: PathProgress, pathId: PathId, quiz: Quiz, session: QuizSession, now: number) {
  const index = session.queue[session.i];
  const question = index === undefined ? undefined : quiz.questions[index];
  if (index === undefined || !question || session.picked === null) return { progress, earned: undefined };
  const previous = progress.sessions[quiz.levelId];
  if (previous?.i === session.i && previous.picked !== null && previous.picked !== undefined && !previous.roundDone) return { progress, earned: undefined };
  const correct = session.picked === question.answer;
  const result = recordAnswer(progress.learning, `${quiz.levelId}:${index + 1}`, correct, now);
  const mistake: Mistake = { pathId, levelId: quiz.levelId, questionNumber: index + 1, prompt: question.prompt, selectedAnswer: question.options[session.picked] ?? "", correctAnswer: question.options[question.answer] ?? "", explanation: question.explain, answeredAt: new Date(now).toISOString() };
  // Final answers complete atomically, even if the learner leaves before See results.
  const checkpoint = session.i + 1 === session.queue.length ? advanceQuizSession(session, quiz) : session;
  return { progress: checkpointPath({ ...progress, learning: result.learning, mistakes: correct ? progress.mistakes : [...progress.mistakes, mistake] }, quiz, checkpoint), earned: result.earned };
}