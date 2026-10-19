import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Lock, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { RequireProfile } from "@/components/RequireProfile";
import { btn, Button, ProgressBar } from "@/components/ui-kit";
import { getCompanion } from "@/lib/companions";
import { LEVELS, isLevelUnlocked, toneClasses, type Level } from "@/lib/levels";
import { PASS_MARK, QUIZZES, XP_PER_CORRECT, hasPassed, type Quiz } from "@/lib/quizzes";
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
          <QuizRunner key={level.id} quiz={quiz} level={level} companionName={companion.name} />
        ) : (
          <Note img={companion.image}>
            <strong>Challenges for this level are being prepared.</strong> {companion.name} will guide you through them after the next update.
          </Note>
        )}
      </div>
    </Shell>
  );
}

function QuizRunner({ quiz, level, companionName }: { quiz: Quiz; level: Level; companionName: string }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const tone = toneClasses[level.tone];
  const total = quiz.questions.length;
  const q = quiz.questions[i]!;

  const restart = () => { setI(0); setPicked(null); setCorrect(0); setDone(false); };

  if (done) {
    const passed = hasPassed(correct);
    const next = LEVELS.find((l) => l.id === level.id + 1);
    return (
      <div className="surface rise-in p-8 text-center">
        <p className={cn("text-sm font-semibold uppercase tracking-[0.2em]", passed ? tone.text : "text-coral")}>
          {passed ? "Level complete" : "Not quite yet"}
        </p>
        <h2 className="mt-2 text-4xl font-medium">{correct} / {total}</h2>
        <p className="mt-3 text-muted-foreground">
          {passed
            ? `Brilliant! You earned ${correct * XP_PER_CORRECT} XP and the “${quiz.badge}” badge. ${companionName} is cheering.`
            : `You need ${PASS_MARK} correct answers to pass. ${companionName} believes you can do it — try again.`}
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

  const choose = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.answer) setCorrect((c) => c + 1);
  };
  const advance = () => {
    if (i + 1 < total) { setI(i + 1); setPicked(null); return; }
    const final = correct;
    if (hasPassed(final)) actions.completeLevel(level.id, final * XP_PER_CORRECT, quiz.badge);
    setDone(true);
  };

  return (
    <div className="surface p-6 sm:p-8">
      <div className="mb-2 flex justify-between text-sm text-muted-foreground">
        <span>Question {i + 1} of {total}</span>
        <span>{correct} correct</span>
      </div>
      <ProgressBar value={(i / total) * 100} />
      <h2 className="mt-6 text-2xl font-medium">{q.prompt}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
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
                state === "wrong" && "border-transparent bg-coral-soft ring-2 ring-coral",
                state === "dim" && "border-border opacity-50",
              )}
            >
              {o}
              {state === "right" && <Check className="h-5 w-5 text-sky" />}
              {state === "wrong" && <X className="h-5 w-5 text-coral" />}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="rise-in mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-muted p-4">
          <p className="text-sm"><strong>{picked === q.answer ? "Correct!" : "Not quite."}</strong> {q.explain}</p>
          <Button onClick={advance}>{i + 1 < total ? "Next question" : "See results"}</Button>
        </div>
      )}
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
