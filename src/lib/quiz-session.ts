import { hasPassed, isScored, PASS_MARK, type Quiz } from "./quizzes";

/** Serializable runner state; animation and media state deliberately stay transient. */
export interface QuizSession {
  queue: number[];
  i: number;
  picked: number | null;
  answers: Record<number, number>;
  runCorrect: number[];
  correct: number[];
  firstAttempt: number | null;
  roundDone: boolean;
  done: boolean;
}

export function newQuizSession(quiz: Quiz): QuizSession {
  return { queue: quiz.questions.map((_, i) => i), i: 0, picked: null, answers: {}, runCorrect: [], correct: [], firstAttempt: null, roundDone: false, done: false };
}

export function selectQuizAnswer(session: QuizSession, quiz: Quiz, picked: number): QuizSession {
  const index = session.queue[session.i];
  const question = index === undefined ? undefined : quiz.questions[index];
  if (index === undefined || !question || session.picked !== null || session.done || session.roundDone) return session;
  return { ...session, picked, answers: { ...session.answers, [index]: picked }, runCorrect: isScored(question) && picked === question.answer ? [...session.runCorrect, index] : session.runCorrect };
}

export function advanceQuizSession(session: QuizSession, quiz: Quiz): QuizSession {
  if (session.picked === null || session.done || session.roundDone) return session;
  if (session.i + 1 < session.queue.length) return { ...session, i: session.i + 1, picked: null };
  const correct = [...new Set([...session.correct, ...session.runCorrect])];
  const passed = hasPassed(correct.length, quiz.passMark ?? PASS_MARK);
  return { ...session, correct, firstAttempt: session.firstAttempt ?? session.runCorrect.length, roundDone: !passed && quiz.passMark != null, done: passed || quiz.passMark == null };
}

export function resumeQuizSession(quiz: Quiz, saved?: QuizSession): QuizSession {
  if (!saved || saved.done) return newQuizSession(quiz);
  // A submitted answer is already saved, even if Next was never clicked.
  return saved.picked !== null && !saved.roundDone ? advanceQuizSession(saved, quiz) : saved;
}

export function retryQuizSession(session: QuizSession, quiz: Quiz): QuizSession {
  return { ...session, queue: quiz.questions.flatMap((q, index) => isScored(q) && !session.correct.includes(index) ? [index] : []), i: 0, picked: null, runCorrect: [], roundDone: false };
}