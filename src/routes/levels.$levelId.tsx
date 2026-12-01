import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Lock } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { RequireProfile } from "@/components/RequireProfile";
import { QuizRunner } from "@/components/QuizRunner";
import { btn } from "@/components/ui-kit";
import { getCompanion } from "@/lib/companions";
import { LEVELS, isLevelUnlocked, toneClasses } from "@/lib/levels";
import { QUIZZES } from "@/lib/quizzes";
import { useAppState } from "@/lib/store";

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
          <QuizRunner key={level.id} quiz={quiz} level={level} alreadyCompleted={progress.completedLevels.includes(level.id)} />
        ) : (
          <Note img={companion.image}>
            <strong>Challenges for this level are being prepared.</strong> {companion.name} will guide you through them after the next update.
          </Note>
        )}
      </div>
    </Shell>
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
