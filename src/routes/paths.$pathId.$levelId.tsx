import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Lock } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { RequireProfile } from "@/components/RequireProfile";
import { QuizRunner } from "@/components/QuizRunner";
import { btn } from "@/components/ui-kit";
import { PATHS, PATH_LEVELS, getPathQuiz, isPathId, isPathLevelUnlocked } from "@/lib/paths";
import { toneClasses } from "@/lib/levels";
import { useAppState } from "@/lib/store";

export const Route = createFileRoute("/paths/$pathId/$levelId")({
  validateSearch: (search: Record<string, unknown>): { practice?: number } => {
    const practice = Number(search["practice"]);
    return Number.isInteger(practice) && practice >= 1 && practice <= 10 ? { practice } : {};
  },
  head: ({ params }) => {
    const label = PATHS.find((p) => p.id === params.pathId)?.label ?? "Learning";
    const title = `${label} Level ${params.levelId} — ELOQUENCE`;
    const description = `Explore level ${params.levelId} of your ELOQUENCE ${label.toLowerCase()} English path.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: () => <RequireProfile>{() => <PathLevel />}</RequireProfile>,
});
function PathLevel() {
  const { pathId, levelId } = Route.useParams();
  const { practice } = Route.useSearch();
  const { profile, paths } = useAppState();
  const path = PATHS.find((p) => p.id === pathId);
  const level = isPathId(pathId)
    ? PATH_LEVELS[pathId].find((l) => String(l.id) === levelId)
    : undefined;
  if (!path || !level)
    return (
      <Page>
        <h1 className="text-3xl font-medium">Learning level not found</h1>
      </Page>
    );
  const progress = paths[path.id];
  const unlocked = isPathLevelUnlocked(level.id, progress?.completedLevels ?? []);
  const quiz = getPathQuiz(path.id, level.id);
  const tone = toneClasses[path.tone];
  return (
    <Page>
      <section className={`surface p-8 ${tone.soft}`}>
        <p className={`text-sm font-semibold ${tone.text}`}>
          {path.label} · Level {level.id} of 15
        </p>
        <h1 className="mt-2 text-3xl font-medium">{level.title}</h1>
        <p className="mt-3 text-muted-foreground">{path.tagline}</p>
      </section>
      <div className="mt-6">
        {profile?.englishLevel !== path.id ? (
          <div className="surface p-6">
            <p>
              This level belongs to the {path.label} path. Choose the matching proficiency in your
              profile to begin.
            </p>
            <Link to="/profile" className={btn("primary", "md", "mt-4")}>
              Choose proficiency
            </Link>
          </div>
        ) : !unlocked ? (
          <div className="surface flex items-center gap-3 p-6">
            <Lock className="h-5 w-5 shrink-0" />
            <p>
              Pass Level {level.id - 1} in your {path.label} path to unlock this level.
            </p>
          </div>
        ) : !quiz ? (
          <div className="surface p-6">
            <h2 className="text-xl font-medium">Questions coming soon</h2>
            <p className="mt-2 text-muted-foreground">
              The carefully prepared question bank for this level is not available yet.
            </p>
          </div>
        ) : (
          <QuizRunner
            key={`${path.id}:${level.id}${practice ? `:practice-${practice}` : ""}`}
            pathId={path.id}
            level={level}
            quiz={quiz}
            alreadyCompleted={progress?.completedLevels.includes(level.id) ?? false}
            practiceQuestion={practice}
          />
        )}
      </div>
    </Page>
  );
}
function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>
        {children}
      </main>
    </div>
  );
}
