import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Award, Check, Flame, RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CompanionEncouragement } from "@/components/CompanionEncouragement";
import { CATEGORIES, COMPANION_MESSAGES, EMPTY_LEARNING } from "@/lib/learning";
import { ListeningPlayer, SpeakingRecorder } from "@/components/QuizMedia";
import { CorrectAnswerCelebration } from "@/components/CorrectAnswerCelebration";
import { btn, Button, ProgressBar } from "@/components/ui-kit";
import { LEVELS, toneClasses, type Level } from "@/lib/levels";
import {
  PASS_MARK,
  XP_PER_CORRECT,
  hasPassed,
  isScored,
  type BaseQuestion,
  type Question,
  type Quiz,
} from "@/lib/quizzes";
import { actions, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  advanceQuizSession,
  newQuizSession,
  resumeQuizSession,
  retryQuizSession,
  selectQuizAnswer,
  type QuizSession,
} from "@/lib/quiz-session";
import { PATH_LEVELS, type PathId } from "@/lib/paths";
import { validateAdvancedAnswer } from "@/lib/advanced-quiz.functions";
import { validateBeginnerAnswer, validateElementaryAnswer } from "@/lib/elementary-quiz.functions";
import { PathCompletion } from "./PathCompletion";
import { isPathComplete } from "@/lib/path-certificates";

interface AnswerFeedback {
  correct: boolean;
  correctIndex: number;
  explanation: string;
}

function hasLocalAnswer(question: BaseQuestion): question is Question {
  return "answer" in question && typeof question.answer === "number" && "explain" in question;
}

export function QuizRunner({
  quiz,
  level,
  alreadyCompleted,
  pathId,
  practiceQuestion,
}: {
  quiz: Quiz<BaseQuestion>;
  level: Level;
  alreadyCompleted: boolean;
  pathId?: PathId;
  practiceQuestion?: number | undefined;
}) {
  // Quizzes with an explicit passMark score cumulatively: retries contain only
  // missed questions, and the first-attempt score is preserved separately.
  const [completedBeforeAttempt] = useState(alreadyCompleted);
  const practiceIndex =
    practiceQuestion !== undefined &&
    Number.isInteger(practiceQuestion) &&
    practiceQuestion >= 1 &&
    practiceQuestion <= quiz.questions.length
      ? practiceQuestion - 1
      : undefined;
  const practice = practiceIndex !== undefined;
  const cumulativeMode = quiz.passMark != null;
  const passMark = quiz.passMark ?? PASS_MARK;
  const total = practice ? 1 : quiz.questions.length;
  const app = useAppState();
  const learning = pathId ? (app.paths[pathId]?.learning ?? EMPTY_LEARNING) : app.learning;
  const quizSessions = pathId ? app.paths[pathId]?.sessions : app.quizSessions;
  const shuffleQuestions = pathId === "intermediate";
  const [session, setSession] = useState(() =>
    practiceIndex !== undefined
      ? { ...newQuizSession(quiz), queue: [practiceIndex] }
      : resumeQuizSession(
          quiz,
          alreadyCompleted ? undefined : quizSessions?.[level.id],
          shuffleQuestions,
        ),
  );
  const { queue, i, picked, runCorrect, firstAttempt, roundDone, done } = session;
  const correctSet = new Set(session.correct);
  const [celebration, setCelebration] = useState(0);
  const [miss, setMiss] = useState(0);
  const [heard, setHeard] = useState(false);
  const [newBadge, setNewBadge] = useState<string | null>(null);
  const [companionMessage, setCompanionMessage] = useState<string>(COMPANION_MESSAGES.ready);
  const [feedback, setFeedback] = useState<Record<number, AnswerFeedback>>({});
  const [pending, setPending] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const checkAdvancedAnswer = useServerFn(validateAdvancedAnswer);
  const checkElementaryAnswer = useServerFn(validateElementaryAnswer);
  const checkBeginnerAnswer = useServerFn(validateBeginnerAnswer);
  const simpleFeedback = pathId === "elementary" || pathId === "beginner";
  const questionIndex = queue[i];
  const q = questionIndex === undefined ? undefined : quiz.questions[questionIndex];
  const currentFeedback = questionIndex === undefined ? undefined : feedback[questionIndex];
  const localAnswer = q && hasLocalAnswer(q) ? q.answer : undefined;
  const correctIndex = currentFeedback?.correctIndex ?? localAnswer;
  const explanation = currentFeedback?.explanation ?? (q && hasLocalAnswer(q) ? q.explain : "");
  const lastWasCorrect =
    picked !== null &&
    q !== undefined &&
    isScored(q) &&
    (currentFeedback
      ? currentFeedback.correct
      : localAnswer !== undefined && picked === localAnswer);
  const tone = toneClasses[level.tone];

  const persist = (next: QuizSession) => {
    if (practice) return;
    if (pathId) {
      actions.savePathSession(pathId, level.id, next);
      return;
    }
    if (next.done && hasPassed(next.correct.length, passMark))
      actions.completeLevel(level.id, next.correct.length * XP_PER_CORRECT, quiz.badge);
    actions.saveQuizSession(level.id, next);
  };
  // Normalise an answered-but-not-advanced checkpoint once on reopening.
  useEffect(() => {
    if (practice) return;
    if (pathId) {
      actions.savePathSession(pathId, quiz.levelId, session);
      return;
    }
    if (session.done && hasPassed(session.correct.length, quiz.passMark ?? PASS_MARK))
      actions.completeLevel(quiz.levelId, session.correct.length * XP_PER_CORRECT, quiz.badge);
    actions.saveQuizSession(quiz.levelId, session);
  }, [session, quiz, pathId, practice]);
  const updateSession = (next: QuizSession) => {
    persist(next);
    setSession(next);
  };

  const restart = () => {
    updateSession(newQuizSession(quiz, shuffleQuestions));
    setHeard(false);
    setNewBadge(null);
    setCompanionMessage(COMPANION_MESSAGES.ready);
    setFeedback({});
    setValidationError(null);
  };
  const retryMissed = () => {
    updateSession(retryQuizSession(session, quiz, shuffleQuestions));
    setHeard(false);
    setNewBadge(null);
    setFeedback({});
    setValidationError(null);
  };

  const assessmentSummary =
    simpleFeedback && (done || roundDone) ? (
      <div
        className="mt-5 border-y border-border py-4 text-left"
        aria-label="Assessment performance"
      >
        <p className="text-center text-sm font-semibold">
          Correct answers: {correctSet.size} · Incorrect answers: {total - correctSet.size} ·{" "}
          {done ? "Pass" : "Retry required"}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.map((category) => {
            const indexes = quiz.questions.flatMap((question, index) =>
              question.category === category ? [index] : [],
            );
            return (
              <div key={category}>
                <dt className="text-sm text-muted-foreground">{category}</dt>
                <dd className="mt-1 font-semibold">
                  {indexes.filter((index) => correctSet.has(index)).length} / {indexes.length}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    ) : null;

  if (done && practice) {
    return (
      <div className="surface rise-in p-8 text-center">
        <Check className="mx-auto h-8 w-8 text-sky" />
        <h2 className="mt-3 text-3xl font-medium">Practice complete</h2>
        <p className="mt-3 text-muted-foreground">
          Your saved mistake history and path progress are unchanged.
        </p>
        <Link to="/dashboard" className={btn("primary", "md", "mt-6")}>
          Back to dashboard
        </Link>
      </div>
    );
  }

  if (done) {
    const passed = hasPassed(correctSet.size, passMark);
    if (passed && pathId && level.id === 15 && isPathComplete(app.paths[pathId]))
      return <PathCompletion pathId={pathId} />;
    const next = (pathId ? PATH_LEVELS[pathId] : LEVELS).find((l) => l.id === level.id + 1);
    return (
      <div className="surface rise-in p-8 text-center">
        <p
          className={cn(
            "text-sm font-semibold uppercase tracking-[0.2em]",
            passed ? tone.text : "text-coral",
          )}
        >
          {passed ? "Level complete" : "Not quite yet"}
        </p>
        <CompanionEncouragement
          popup
          key="result"
          message={passed ? COMPANION_MESSAGES.level : COMPANION_MESSAGES.incorrect}
        />
        <h2 className="mt-2 text-4xl font-medium">
          {correctSet.size} / {total}
        </h2>
        {cumulativeMode && firstAttempt !== null && (
          <p className="mt-2 text-sm text-muted-foreground">
            First attempt: {firstAttempt} / {total}
          </p>
        )}
        <p className="mt-3 text-muted-foreground">
          {passed
            ? completedBeforeAttempt
              ? "Passed again. Your best score is saved; XP and badges are awarded only once."
              : `Brilliant! You earned ${correctSet.size * XP_PER_CORRECT} XP and the “${quiz.badge}” badge.`
            : `You need ${passMark} correct answers to pass. You can do it — try again.`}
        </p>
        {assessmentSummary}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="outline" onClick={restart}>
            <RotateCcw className="h-4 w-4" /> Retry level
          </Button>
          {passed && next ? (
            pathId ? (
              <Link
                to="/paths/$pathId/$levelId"
                params={{ pathId, levelId: String(next.id) }}
                className={btn("primary")}
              >
                Go to Level {next.id}
              </Link>
            ) : (
              <Link
                to="/levels/$levelId"
                params={{ levelId: String(next.id) }}
                className={btn("primary")}
              >
                Go to Level {next.id}
              </Link>
            )
          ) : (
            <Link to="/dashboard" className={btn("primary")}>
              Back to dashboard
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (roundDone) {
    const missed = quiz.questions.filter((qq, idx) => isScored(qq) && !correctSet.has(idx)).length;
    return (
      <div className="surface rise-in p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Not quite yet</p>
        <h2 className="mt-2 text-4xl font-medium">
          {correctSet.size} / {total}
        </h2>
        {firstAttempt !== null && (
          <p className="mt-2 text-sm text-muted-foreground">
            First attempt: {firstAttempt} / {total}
          </p>
        )}
        <p className="mt-3 text-muted-foreground">
          You need {passMark} correct answers to pass. {missed}{" "}
          {missed === 1 ? "question" : "questions"} to go — you can do it.
        </p>
        <CompanionEncouragement popup key="retry" message={COMPANION_MESSAGES.incorrect} />
        {assessmentSummary}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={retryMissed}>
            <RotateCcw className="h-4 w-4" /> Retry missed questions
          </Button>
          <Link to="/dashboard" className={btn("outline")}>
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (!q || questionIndex === undefined) return null;

  const choose = async (idx: number) => {
    if (picked !== null || pending || !isScored(q)) return;
    if (quiz.secure) {
      if (pathId !== "advanced" && pathId !== "elementary" && pathId !== "beginner") return;
      setPending(true);
      setValidationError(null);
      try {
        const input = {
          data: { levelId: level.id, questionNumber: questionIndex + 1, selected: idx },
        };
        const result =
          pathId === "elementary"
            ? await checkElementaryAnswer(input)
            : pathId === "beginner"
              ? await checkBeginnerAnswer(input)
              : await checkAdvancedAnswer(input);
        const next = selectQuizAnswer(session, quiz, idx, result.correct);
        const earned = practice
          ? undefined
          : actions.recordPathAnswer(pathId, level.id, next, result);
        setFeedback((saved) => ({ ...saved, [questionIndex]: result }));
        setSession(next);
        setNewBadge(earned?.name ?? null);
        setCompanionMessage(
          earned
            ? COMPANION_MESSAGES.streak
            : result.correct
              ? COMPANION_MESSAGES.correct
              : COMPANION_MESSAGES.incorrect,
        );
        if (result.correct) setCelebration((burst) => burst + 1);
        else setMiss((value) => value + 1);
      } catch {
        setValidationError(
          "We couldn’t check that answer. Please try again; your selection has not been saved.",
        );
      } finally {
        setPending(false);
      }
      return;
    }
    if (localAnswer === undefined) return;
    const next = selectQuizAnswer(session, quiz, idx);
    const correct = idx === localAnswer;
    const earned = practice
      ? undefined
      : pathId
        ? actions.recordPathAnswer(pathId, level.id, next)
        : actions.recordQuizAnswer(level.id, questionIndex + 1, correct, next);
    setSession(next);
    setNewBadge(earned?.name ?? null);
    setCompanionMessage(
      earned
        ? COMPANION_MESSAGES.streak
        : correct
          ? COMPANION_MESSAGES.correct
          : COMPANION_MESSAGES.incorrect,
    );
    if (correct) setCelebration((burst) => burst + 1);
    else setMiss((value) => value + 1);
  };
  const submitSpeaking = () => {
    if (picked === null) updateSession(selectQuizAnswer(session, quiz, -1));
  };
  const advance = () => {
    setHeard(false);
    const next = advanceQuizSession(session, quiz);
    updateSession(practice ? { ...next, done: true, roundDone: false } : next);
    setNewBadge(null);
  };

  return (
    <div className="surface p-6 sm:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p
          className="inline-flex items-center gap-2 font-semibold"
          aria-label="Current correct-answer streak"
        >
          <Flame className="h-4 w-4 text-coral" /> Streak: {learning.currentStreak}{" "}
          <span className="font-normal text-muted-foreground">
            · Best: {learning.highestStreak}
          </span>
        </p>
        <span className="text-muted-foreground">
          {learning.categories[`${level.id}:${questionIndex + 1}`] ??
            q.category ??
            "Category not assigned"}
        </span>
      </div>
      {newBadge && (
        <div
          key={newBadge}
          role="status"
          className="rise-in mb-4 flex items-center gap-3 rounded-lg border border-gold bg-peach-soft p-3 text-sm"
        >
          <Award className="h-6 w-6 shrink-0 text-gold" />
          <p>
            <strong>{newBadge} earned!</strong> Congratulations on your {learning.currentStreak}
            -answer streak.
          </p>
        </div>
      )}
      {celebration > 0 && lastWasCorrect && <CorrectAnswerCelebration key={`c${celebration}`} />}
      {picked !== null && isScored(q) && (
        <CompanionEncouragement
          popup
          key={`companion-${celebration}-${miss}`}
          message={companionMessage}
        />
      )}
      <div className="mb-2 flex justify-between text-sm text-muted-foreground">
        <span>
          Question {i + 1} of {queue.length}
        </span>
        <span>
          {cumulativeMode ? `${correctSet.size + runCorrect.length} / ${total}` : runCorrect.length}{" "}
          correct
        </span>
      </div>
      <ProgressBar value={(i / queue.length) * 100} />
      <h2 className="mt-6 text-2xl font-medium">{q.prompt}</h2>
      {q.kind === "listening" && q.script && (
        <ListeningPlayer
          key={`l${queue[i]}-${i}`}
          script={q.script}
          onPlayed={() => setHeard(true)}
        />
      )}
      {q.kind === "speaking" ? (
        <SpeakingRecorder
          key={`s${queue[i]}-${i}`}
          submitted={picked !== null}
          onSubmit={submitSpeaking}
        />
      ) : (
        (q.kind !== "listening" || heard || picked !== null) && (
          <div
            key={`answers-${miss}`}
            className={cn(
              "mt-5 grid gap-3 sm:grid-cols-2",
              picked !== null && !lastWasCorrect && "quiz-shake",
            )}
          >
            {q.options.map((o, idx) => {
              const state =
                picked === null
                  ? "idle"
                  : idx === correctIndex
                    ? "right"
                    : idx === picked
                      ? "wrong"
                      : "dim";
              return (
                <button
                  key={o}
                  onClick={() => void choose(idx)}
                  disabled={picked !== null || pending}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border p-4 text-left font-medium transition",
                    state === "idle" &&
                      "border-border bg-card hover:-translate-y-0.5 hover:shadow-soft",
                    state === "right" &&
                      (simpleFeedback
                        ? "border-transparent bg-success-soft text-foreground ring-2 ring-success"
                        : "border-transparent bg-sky-soft text-foreground ring-2 ring-sky"),
                    state === "wrong" && "quiz-wrong-option",
                    state === "dim" && "border-border opacity-50",
                  )}
                >
                  {o}
                  {state === "right" && (
                    <Check
                      className={cn("h-5 w-5", simpleFeedback ? "text-success" : "text-sky")}
                    />
                  )}
                  {state === "wrong" && <X className="h-5 w-5 text-destructive" />}
                </button>
              );
            })}
          </div>
        )
      )}
      {pending && (
        <p role="status" className="mt-4 text-sm text-muted-foreground">
          Checking your answer…
        </p>
      )}
      {validationError && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {validationError}
        </p>
      )}
      {picked !== null &&
        (!quiz.secure || currentFeedback) &&
        (pathId === "intermediate" || simpleFeedback ? (
          <div
            data-testid={`${pathId}-feedback`}
            role="status"
            className={cn(
              "rise-in mt-5 rounded-2xl border p-4 sm:p-5",
              lastWasCorrect
                ? simpleFeedback
                  ? "border-success bg-success-soft"
                  : "border-sky bg-sky-soft"
                : "border-coral bg-coral-soft",
            )}
          >
            <div className="flex items-start gap-3">
              {lastWasCorrect ? (
                <Check
                  className={cn(
                    "mt-0.5 h-5 w-5 shrink-0",
                    simpleFeedback ? "text-success" : "text-sky",
                  )}
                />
              ) : (
                <X className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
              )}
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "font-semibold",
                    simpleFeedback && lastWasCorrect && "text-success",
                  )}
                >
                  {lastWasCorrect ? "Correct" : "Incorrect"}
                  {pathId === "beginner" ? "!" : ""}
                </p>
                {correctIndex !== undefined && (
                  <p className="mt-2 text-sm">
                    Correct answer: <strong>{q.options[correctIndex]}</strong>
                  </p>
                )}
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{explanation}</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Button onClick={advance}>
                {i + 1 < queue.length ? "Next question" : "See results"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="rise-in mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-muted p-4">
            <p className="text-sm">
              {!isScored(q) ? (
                <>
                  <strong>Response submitted for review.</strong> This answer isn't scored
                  automatically.
                </>
              ) : (
                <>
                  {!lastWasCorrect && correctIndex !== undefined && (
                    <>
                      <strong>Not quite.</strong> The correct answer is{" "}
                      <strong>“{q.options[correctIndex]}”</strong>.{" "}
                    </>
                  )}
                </>
              )}{" "}
              {explanation}
              {q.script && (
                <span className="mt-2 block text-muted-foreground">Transcript: “{q.script}”</span>
              )}
            </p>
            <Button onClick={advance}>
              {i + 1 < queue.length ? "Next question" : "See results"}
            </Button>
          </div>
        ))}
    </div>
  );
}
