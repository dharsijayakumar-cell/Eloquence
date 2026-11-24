import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Award, Check, Flame, Lock, RotateCcw, X } from "lucide-react";
import { CompanionEncouragement } from "@/components/CompanionEncouragement";
import { CategoryProgress } from "@/components/LearningInsights";
import { COMPANION_MESSAGES } from "@/lib/learning";
import { ListeningPlayer, SpeakingRecorder } from "@/components/QuizMedia";
import { useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { CorrectAnswerCelebration, WrongAnswerFeedback } from "@/components/CorrectAnswerCelebration";
import { RequireProfile } from "@/components/RequireProfile";
import { btn, Button, ProgressBar } from "@/components/ui-kit";
import { getCompanion } from "@/lib/companions";
import { LEVELS, isLevelUnlocked, toneClasses, type Level } from "@/lib/levels";
import { PASS_MARK, QUIZZES, XP_PER_CORRECT, hasPassed, isScored, type Quiz } from "@/lib/quizzes";
import { actions, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/levels/$levelId")({
  head: ({ params }) => ({
    meta: [
      { title: `Level ${params.levelId} — ELOQUENCE` },
      { name: "description", content: `ELOQUENCE level ${params.levelId}: interactive English challenges.` },
      { property: "og:title", content: `Level ${params.levelId} — ELOQUENCE` },
      { property: "og:description", content: "Interactive English challenges." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <RequireProfile>{() => <LevelPage />}</RequireProfile>,
});

function LevelPage() {
  const { levelId } = Route.useParams();
  const { profile, progress } = useAppState();
  const level = LEVELS.find((l) => String(l.id) === levelId);
  const companion = getCompanion(profile?.companion);

  if (!level) {
    return (
      <Shell>
        <h1 className="text-3xl font-medium">Level not found</h1>
        <Link to="/dashboard" className={btn("primary", "md", "mt-6")}>Back to dashboard</Link>
      </Shell>
    );
  }

  const unlocked = isLevelUnlocked(level.id, progress.completedLevels);
  const tone = toneClasses[level.tone];
  const quiz = QUIZZES[level.id];

  return (
    <Shell>
      <div className={`surface overflow-hidden p-8 sm:p-10 ${tone.soft}`}>
        <span className={`font-display text-6xl italic ${tone.text}`}>{String(level.id).padStart(2, "0")}</span>
        <h1 className="mt-2 text-3xl font-medium sm:text-4xl">{level.title}</h1>
        <p className="mt-1 text-muted-foreground">{level.focus}</p>
      </div>
      <div className="mt-6">
        {!unlocked ? (
          <Note img={companion.image}>
            <span className="flex items-center gap-2"><Lock className="h-4 w-4" /> Complete Level {level.id - 1} to unlock this level.</span>
          </Note>
        ) : quiz ? (
          <QuizRunner key={level.id} quiz={quiz} level={level} companionName={companion.name} alreadyCompleted={progress.completedLevels.includes(level.id)} />
        ) : (
          <Note img={companion.image}>
            <strong>Challenges for this level are being prepared.</strong> {companion.name} will guide you through them after the next update.
          </Note>
        )}
      </div>
    </Shell>
  );
}

function QuizRunner({ quiz, level, companionName, alreadyCompleted }: { quiz: Quiz; level: Level; companionName: string; alreadyCompleted: boolean }) {
  // Quizzes with an explicit passMark (Level 1) score cumulatively: retries
  // contain only the questions answered incorrectly, and the first-attempt
  // score is preserved separately. Other quizzes keep the original full-retry flow.
  const cumulativeMode = quiz.passMark != null;
  const passMark = quiz.passMark ?? PASS_MARK;
  const total = quiz.questions.length;
  const [queue, setQueue] = useState<number[]>(() => quiz.questions.map((_, idx) => idx));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [runCorrect, setRunCorrect] = useState<number[]>([]);
  const [correctSet, setCorrectSet] = useState<ReadonlySet<number>>(new Set());
  const [firstAttempt, setFirstAttempt] = useState<number | null>(null);
  const [roundDone, setRoundDone] = useState(false);
  const [done, setDone] = useState(false);
  const [celebration, setCelebration] = useState(0);
  const [miss, setMiss] = useState(0);
  const [heard, setHeard] = useState(false);
  const { learning } = useAppState();
  const [newBadge, setNewBadge] = useState<string | null>(null);
  const [companionMessage, setCompanionMessage] = useState<string>(COMPANION_MESSAGES.ready);
  const questionIndex = queue[i];
  const q = questionIndex === undefined ? undefined : quiz.questions[questionIndex];
  const lastWasCorrect = picked !== null && q !== undefined && isScored(q) && picked === q.answer;
  const tone = toneClasses[level.tone];

  const restart = () => {
    setQueue(quiz.questions.map((_, idx) => idx));
    setI(0); setPicked(null); setRunCorrect([]); setCorrectSet(new Set());
    setFirstAttempt(null); setRoundDone(false); setDone(false);
    setHeard(false); setNewBadge(null); setCompanionMessage(COMPANION_MESSAGES.ready);
  };
  const retryMissed = () => {
    setQueue(quiz.questions.flatMap((question, idx) => !correctSet.has(idx) && isScored(question) ? [idx] : []));
    setI(0); setPicked(null); setRunCorrect([]); setRoundDone(false);
    setHeard(false); setNewBadge(null);
  };

  if (done) {
    const passed = hasPassed(correctSet.size, passMark);
    const next = LEVELS.find((l) => l.id === level.id + 1);
    return (
      <div className="surface rise-in p-8 text-center">
        <p className={cn("text-sm font-semibold uppercase tracking-[0.2em]", passed ? tone.text : "text-coral")}>
          {passed ? "Level complete" : "Not quite yet"}
        </p>
        <CompanionEncouragement message={passed ? COMPANION_MESSAGES.level : COMPANION_MESSAGES.incorrect} />
        <h2 className="mt-2 text-4xl font-medium">{correctSet.size} / {total}</h2>
        {cumulativeMode && firstAttempt !== null && (
          <p className="mt-2 text-sm text-muted-foreground">First attempt: {firstAttempt} / {total}</p>
        )}
        <p className="mt-3 text-muted-foreground">
          {passed
            ? `Brilliant! You earned ${correctSet.size * XP_PER_CORRECT} XP and the “${quiz.badge}” badge. ${companionName} is cheering.`
            : `You need ${passMark} correct answers to pass. ${companionName} believes you can do it — try again.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="outline" onClick={restart}><RotateCcw className="h-4 w-4" /> Retry level</Button>
          {passed && next ? (
            <Link to="/levels/$levelId" params={{ levelId: String(next.id) }} className={btn("primary")}>Go to Level {next.id}</Link>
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
          You need {passMark} correct answers to pass. {missed} {missed === 1 ? "question" : "questions"} to go — {companionName} believes you can do it.
        </p>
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
    setPicked(idx);
    const earned = actions.recordQuizAnswer(level.id, questionIndex + 1, idx === q.answer);
    setNewBadge(earned?.name ?? null);
    setCompanionMessage(earned ? COMPANION_MESSAGES.streak : idx === q.answer ? COMPANION_MESSAGES.correct : COMPANION_MESSAGES.incorrect);
    if (idx === q.answer) {
      setRunCorrect((r) => [...r, questionIndex]);
      setCelebration((burst) => burst + 1);
    } else {
      setMiss((m) => m + 1);
    }
  };
  const submitSpeaking = () => { if (picked === null) setPicked(-1); };
  const advance = () => {
    setHeard(false);
    if (i + 1 < queue.length) { setI(i + 1); setPicked(null); setNewBadge(null); return; }
    const merged = new Set(correctSet);
    for (const idx of runCorrect) merged.add(idx);
    setCorrectSet(merged);
    if (firstAttempt === null) setFirstAttempt(runCorrect.length);
    if (hasPassed(merged.size, passMark)) {
      if (!alreadyCompleted) actions.completeLevel(level.id, merged.size * XP_PER_CORRECT, quiz.badge);
      setDone(true);
    } else if (cumulativeMode) {
      setRoundDone(true);
    } else {
      setDone(true);
    }
  };

  return (
    <div className="surface p-6 sm:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="inline-flex items-center gap-2 font-semibold" aria-label="Current correct-answer streak"><Flame className="h-4 w-4 text-coral" /> Streak: {learning.currentStreak} <span className="font-normal text-muted-foreground">· Best: {learning.highestStreak}</span></p>
        <span className="text-muted-foreground">{learning.categories[`${level.id}:${questionIndex + 1}`] ?? q.category ?? "Category not assigned"}</span>
      </div>
      {newBadge && <div key={newBadge} role="status" className="rise-in mb-4 flex items-center gap-3 rounded-lg border border-gold bg-peach-soft p-3 text-sm"><Award className="h-6 w-6 shrink-0 text-gold" /><p><strong>{newBadge} earned!</strong> Congratulations on your {learning.currentStreak}-answer streak.</p></div>}
      {celebration > 0 && lastWasCorrect && <CorrectAnswerCelebration key={`c${celebration}`} />}
      {miss > 0 && picked !== null && isScored(q) && !lastWasCorrect && <WrongAnswerFeedback key={`w${miss}`} />}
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
      <CompanionEncouragement message={companionMessage} />
      <details className="mt-5 text-sm"><summary className="cursor-pointer font-semibold text-muted-foreground">Category progress</summary><CategoryProgress compact /></details>
    </div>
  );
}

function Note({ img, children }: { img: string; children: React.ReactNode }) {
  return (
    <div className="surface flex items-center gap-5 p-5">
      <img src={img} alt="" className="h-16 w-16 object-contain" />
      <p className="text-sm sm:text-base">{children}</p>
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <Link to="/dashboard" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
        {children}
      </main>
    </div>
  );
}
