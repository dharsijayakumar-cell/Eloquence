import { hasPassed, isScored, PASS_MARK, type BaseQuestion, type Quiz } from "./quizzes";

/** Serializable runner state; animation and media state deliberately stay transient. */
export interface QuizSession {
  attemptId?: string;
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

function randomised(indexes: number[], random: () => number): number[] {
  const result = [...indexes];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j] as number, result[i] as number];
  }
  return result;
}

/** Shuffle question identities only, avoiding adjacent categories whenever the bank allows it. */
export function shuffleQuizOrder(
  quiz: Quiz<BaseQuestion>,
  indexes: number[] = quiz.questions.map((_, i) => i),
  random: () => number = Math.random,
): number[] {
  const fallback = randomised(indexes, random);
  const arrange = (remaining: number[], previousCategory?: string): number[] | null => {
    if (remaining.length === 0) return [];
    for (const index of randomised(remaining, random)) {
      const category = quiz.questions[index]?.category;
      if (category && category === previousCategory) continue;
      const rest = arrange(
        remaining.filter((candidate) => candidate !== index),
        category ?? previousCategory,
      );
      if (rest) return [index, ...rest];
    }
    return null;
  };
  return arrange(fallback) ?? fallback;
}

export function newQuizSession(quiz: Quiz<BaseQuestion>, shuffle = false): QuizSession {
  return {
    attemptId: crypto.randomUUID(),
    queue: shuffle ? shuffleQuizOrder(quiz) : quiz.questions.map((_, i) => i),
    i: 0,
    picked: null,
    answers: {},
    runCorrect: [],
    correct: [],
    firstAttempt: null,
    roundDone: false,
    done: false,
  };
}

export function selectQuizAnswer(
  session: QuizSession,
  quiz: Quiz<BaseQuestion>,
  picked: number,
  correctOverride?: boolean,
): QuizSession {
  const index = session.queue[session.i];
  const question = index === undefined ? undefined : quiz.questions[index];
  if (
    index === undefined ||
    !question ||
    session.picked !== null ||
    session.done ||
    session.roundDone
  )
    return session;
  const correct =
    correctOverride ?? ("answer" in question && isScored(question) && picked === question.answer);
  return {
    ...session,
    picked,
    answers: { ...session.answers, [index]: picked },
    runCorrect: correct ? [...session.runCorrect, index] : session.runCorrect,
  };
}

export function advanceQuizSession(session: QuizSession, quiz: Quiz<BaseQuestion>): QuizSession {
  if (session.picked === null || session.done || session.roundDone) return session;
  if (session.i + 1 < session.queue.length) return { ...session, i: session.i + 1, picked: null };
  const correct = [...new Set([...session.correct, ...session.runCorrect])];
  const passed = hasPassed(correct.length, quiz.passMark ?? PASS_MARK);
  return {
    ...session,
    correct,
    firstAttempt: session.firstAttempt ?? session.runCorrect.length,
    roundDone: !passed && quiz.passMark != null,
    done: passed || quiz.passMark == null,
  };
}

export function resumeQuizSession(
  quiz: Quiz<BaseQuestion>,
  saved?: QuizSession,
  shuffle = false,
): QuizSession {
  if (!saved || saved.done) return newQuizSession(quiz, shuffle);
  // A submitted answer is already saved, even if Next was never clicked.
  return saved.picked !== null && !saved.roundDone ? advanceQuizSession(saved, quiz) : saved;
}

export function retryQuizSession(
  session: QuizSession,
  quiz: Quiz<BaseQuestion>,
  shuffle = false,
): QuizSession {
  const missed = quiz.questions.flatMap((q, index) =>
    isScored(q) && !session.correct.includes(index) ? [index] : [],
  );
  return {
    ...session,
    queue: shuffle ? shuffleQuizOrder(quiz, missed) : missed,
    i: 0,
    picked: null,
    runCorrect: [],
    roundDone: false,
  };
}
