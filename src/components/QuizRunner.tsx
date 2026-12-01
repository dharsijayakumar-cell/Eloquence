import { Link } from "@tanstack/react-router";
import { Award, Check, Flame, RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CompanionEncouragement } from "@/components/CompanionEncouragement";
import { COMPANION_MESSAGES, EMPTY_LEARNING } from "@/lib/learning";
import { ListeningPlayer, SpeakingRecorder } from "@/components/QuizMedia";
import { CorrectAnswerCelebration } from "@/components/CorrectAnswerCelebration";
import { btn, Button, ProgressBar } from "@/components/ui-kit";
import { LEVELS, toneClasses, type Level } from "@/lib/levels";
import { PASS_MARK, XP_PER_CORRECT, hasPassed, isScored, type Quiz } from "@/lib/quizzes";
import { actions, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";
import { advanceQuizSession, newQuizSession, resumeQuizSession, retryQuizSession, selectQuizAnswer, type QuizSession } from "@/lib/quiz-session";
import { PATH_LEVELS, type PathId } from "@/lib/paths";

export function QuizRunner({ quiz, level, alreadyCompleted, pathId }: { quiz: Quiz; level: Level; alreadyCompleted: boolean; pathId?: PathId }) {
  // Quizzes with an explicit passMark (Level 1) score cumulatively: retries
  // contain only the questions answered incorrectly, and the first-attempt
  // score is preserved separately. Other quizzes keep the original full-retry flow.
  const cumulativeMode = quiz.passMark != null;
  const passMark = quiz.passMark ?? PASS_MARK;
  const total = quiz.questions.length;
  const app = useAppState();
  const learning = pathId ? app.paths[pathId]?.learning ?? EMPTY_LEARNING : app.learning;
  const quizSessions = pathId ? app.paths[pathId]?.sessions : app.quizSessions;
  const [session, setSession] = useState(() => resumeQuizSession(quiz, alreadyCompleted ? undefined : quizSessions?.[level.id]));
  const { queue, i, picked, runCorrect, firstAttempt, roundDone, done } = session;
  const correctSet = new Set(session.correct);
  const [celebration, setCelebration] = useState(0);
  const [miss, setMiss] = useState(0);
  const [heard, setHeard] = useState(false);
  const [newBadge, setNewBadge] = useState<string | null>(null);
  const [companionMessage, setCompanionMessage] = useState<string>(COMPANION_MESSAGES.ready);
  const questionIndex = queue[i];
  const q = questionIndex === undefined ? undefined : quiz.questions[questionIndex];
  const lastWasCorrect = picked !== null && q !== undefined && isScored(q) && picked === q.answer;
  const tone = toneClasses[level.tone];

  const persist = (next: QuizSession) => {
    if (pathId) { actions.savePathSession(pathId, level.id, next); return; }
    if (next.done && hasPassed(next.correct.length, passMark)) actions.completeLevel(level.id, next.correct.length * XP_PER_CORRECT, quiz.badge);
    actions.saveQuizSession(level.id, next);
  };
  // Normalise an answered-but-not-advanced checkpoint once on reopening.
  useEffect(() => {
    if (pathId) { actions.savePathSession(pathId, quiz.levelId, session); return; }
    if (session.done && hasPassed(session.correct.length, quiz.passMark ?? PASS_MARK)) actions.completeLevel(quiz.levelId, session.correct.length * XP_PER_CORRECT, quiz.badge);
    actions.saveQuizSession(quiz.levelId, session);
  }, [session, quiz, pathId]);
  const updateSession = (next: QuizSession) => { persist(next); setSession(next); };

  const restart = () => {
    updateSession(newQuizSession(quiz));
    setHeard(false); setNewBadge(null); setCompanionMessage(COMPANION_MESSAGES.ready);
  };
  const retryMissed = () => {
    updateSession(retryQuizSession(session, quiz));
    setHeard(false); setNewBadge(null);
  };

  if (done) {
    const passed = hasPassed(correctSet.size, passMark);
    const next = (pathId ? PATH_LEVELS[pathId] : LEVELS).find((l) => l.id === level.id + 1);
    return (
      <div className="surface rise-in p-8 text-center">
        <p className={cn("text-sm font-semibold uppercase tracking-[0.2em]", passed ? tone.text : "text-coral")}>
          {passed ? "Level complete" : "Not quite yet"}
        </p>
        <CompanionEncouragement popup key="result" message={passed ? COMPANION_MESSAGES.level : COMPANION_MESSAGES.incorrect} />
        <h2 className="mt-2 text-4xl font-medium">{correctSet.size} / {total}</h2>
        {cumulativeMode && firstAttempt !== null && (
          <p className="mt-2 text-sm text-muted-foreground">First attempt: {firstAttempt} / {total}</p>
        )}
        <p className="mt-3 text-muted-foreground">
          {passed
            ? `Brilliant! You earned ${correctSet.size * XP_PER_CORRECT} XP and the “${quiz.badge}” badge.`
            : `You need ${passMark} correct answers to pass. You can do it — try again.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="outline" onClick={restart}><RotateCcw className="h-4 w-4" /> Retry level</Button>
          {passed && next ? (
            pathId ? <Link to="/paths/$pathId/$levelId" params={{ pathId, levelId: String(next.id) }} className={btn("primary")}>Go to Level {next.id}</Link> : <Link to="/levels/$levelId" params={{ levelId: String(next.id) }} className={btn("primary")}>Go to Level {next.id}</Link>
          ) : (
            <Link to="/dashboard" className={btn("primary")}>Back to dashboard</Link>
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
        <h2 className="mt-2 text-4xl font-medium">{correctSet.size} / {total}</h2>
        {firstAttempt !== null && (
          <p className="mt-2 text-sm text-muted-foreground">First attempt: {firstAttempt} / {total}</p>
        )}
        <p className="mt-3 text-muted-foreground">
          You need {passMark} correct answers to pass. {missed} {missed === 1 ? "question" : "questions"} to go — you can do it.
        </p>
        <CompanionEncouragement popup key="retry" message={COMPANION_MESSAGES.incorrect} />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={retryMissed}><RotateCcw className="h-4 w-4" /> Retry missed questions</Button>
          <Link to="/dashboard" className={btn("outline")}>Back to dashboard</Link>
        </div>
      </div>
    );
  }

  if (!q || questionIndex === undefined) return null;

  const choose = (idx: number) => {
    if (picked !== null || !isScored(q)) return;
    const next = selectQuizAnswer(session, quiz, idx);
    const earned = pathId ? actions.recordPathAnswer(pathId, level.id, next) : actions.recordQuizAnswer(level.id, questionIndex + 1, idx === q.answer, next);
    setSession(next);
    setNewBadge(earned?.name ?? null);
    setCompanionMessage(earned ? COMPANION_MESSAGES.streak : idx === q.answer ? COMPANION_MESSAGES.correct : COMPANION_MESSAGES.incorrect);
    if (idx === q.answer) {
      setCelebration((burst) => burst + 1);
    } else {
      setMiss((m) => m + 1);
    }
  };
  const submitSpeaking = () => { if (picked === null) updateSession(selectQuizAnswer(session, quiz, -1)); };
  const advance = () => {
    setHeard(false);
    updateSession(advanceQuizSession(session, quiz));
    setNewBadge(null);
  };

  return (
    <div className="surface p-6 sm:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="inline-flex items-center gap-2 font-semibold" aria-label="Current correct-answer streak"><Flame className="h-4 w-4 text-coral" /> Streak: {learning.currentStreak} <span className="font-normal text-muted-foreground">· Best: {learning.highestStreak}</span></p>
        <span className="text-muted-foreground">{learning.categories[`${level.id}:${questionIndex + 1}`] ?? q.category ?? "Category not assigned"}</span>
      </div>
      {newBadge && <div key={newBadge} role="status" className="rise-in mb-4 flex items-center gap-3 rounded-lg border border-gold bg-peach-soft p-3 text-sm"><Award className="h-6 w-6 shrink-0 text-gold" /><p><strong>{newBadge} earned!</strong> Congratulations on your {learning.currentStreak}-answer streak.</p></div>}
      {celebration > 0 && lastWasCorrect && <CorrectAnswerCelebration key={`c${celebration}`} />}
      {picked !== null && isScored(q) && <CompanionEncouragement popup key={`companion-${celebration}-${miss}`} message={companionMessage} />}
      <div className="mb-2 flex justify-between text-sm text-muted-foreground">
        <span>Question {i + 1} of {queue.length}</span>
        <span>{cumulativeMode ? `${correctSet.size + runCorrect.length} / ${total}` : runCorrect.length} correct</span>
      </div>
      <ProgressBar value={(i / queue.length) * 100} />
      <h2 className="mt-6 text-2xl font-medium">{q.prompt}</h2>
      {q.kind === "listening" && q.script && (
        <ListeningPlayer key={`l${queue[i]}-${i}`} script={q.script} onPlayed={() => setHeard(true)} />
      )}
      {q.kind === "speaking" ? (
        <SpeakingRecorder key={`s${queue[i]}-${i}`} submitted={picked !== null} onSubmit={submitSpeaking} />
      ) : (q.kind !== "listening" || heard || picked !== null) && (
      <div key={`answers-${miss}`} className={cn("mt-5 grid gap-3 sm:grid-cols-2", picked !== null && !lastWasCorrect && "quiz-shake")}>
        {q.options.map((o, idx) => {
          const isAnswer = idx === q.answer;
          const state = picked === null ? "idle" : isAnswer ? "right" : idx === picked ? "wrong" : "dim";
          return (
            <button
              key={o}
              onClick={() => choose(idx)}
              disabled={picked !== null}
              className={cn(
                "flex items-center justify-between rounded-2xl border p-4 text-left font-medium transition",
                state === "idle" && "border-border bg-card hover:-translate-y-0.5 hover:shadow-soft",
                state === "right" && "border-transparent bg-sky-soft text-foreground ring-2 ring-sky",
                state === "wrong" && "quiz-wrong-option",
                state === "dim" && "border-border opacity-50",
              )}
            >
              {o}
              {state === "right" && <Check className="h-5 w-5 text-sky" />}
              {state === "wrong" && <X className="h-5 w-5 text-destructive" />}
            </button>
          );
        })}
      </div>
      )}
      {picked !== null && (
        <div className="rise-in mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-muted p-4">
          <p className="text-sm">{!isScored(q) ? <><strong>Response submitted for review.</strong> This answer isn't scored automatically.</> : <>{picked !== q.answer && <strong>Not quite.</strong>}{picked !== q.answer && <> The correct answer is <strong>“{q.options[q.answer]}”</strong>.</>}</>} {q.explain}{q.script && <span className="mt-2 block text-muted-foreground">Transcript: “{q.script}”</span>}</p>
          <Button onClick={advance}>{i + 1 < queue.length ? "Next question" : "See results"}</Button>
        </div>
      )}
    </div>
  );
}

