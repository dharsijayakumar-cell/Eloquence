import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Check, Lock, Medal, Settings, Sparkles, Star } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { RequireProfile } from "@/components/RequireProfile";
import { btn, ProgressBar } from "@/components/ui-kit";
import { getCompanion } from "@/lib/companions";
import { LEVELS, TOTAL_LEVELS, isLevelUnlocked, nextLevelId, toneClasses } from "@/lib/levels";
import { useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your dashboard — ELOQUENCE" },
      { name: "description", content: "Track your ELOQUENCE progress, XP, badges and certificate." },
      { property: "og:title", content: "Your dashboard — ELOQUENCE" },
      { property: "og:description", content: "Track your progress across 15 English levels." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <RequireProfile>{() => <Dashboard />}</RequireProfile>,
});

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

function Dashboard() {
  const { profile, progress } = useAppState();
  if (!profile) return null;
  const companion = getCompanion(profile.companion);
  const done = progress.completedLevels.length;
  const pct = (done / TOTAL_LEVELS) * 100;
  const next = nextLevelId(progress.completedLevels);

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-6xl space-y-6 px-5 py-10">
        {/* Greeting */}
        <section className="surface rise-in relative overflow-hidden bg-hero p-7 sm:p-10">
          <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{greeting()}</p>
              <h1 className="mt-2 text-3xl font-medium sm:text-4xl">Hello, {profile.name}.</h1>
              <p className="mt-2 max-w-md text-muted-foreground">
                {done === 0
                  ? `${companion.name} is ready when you are. Level 1 is waiting.`
                  : `You've completed ${done} of ${TOTAL_LEVELS} levels. ${companion.name} is proud of you.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/levels/$levelId" params={{ levelId: String(next) }} className={btn("primary", "lg")}>
                  Continue Learning
                </Link>
                <Link to="/profile" className={btn("outline", "lg")}>
                  <Settings className="h-4 w-4" /> Profile & settings
                </Link>
              </div>
            </div>
            <div className="relative mx-auto h-44 w-44 sm:h-52 sm:w-52">
              <div className="absolute inset-3 rounded-full bg-card/70" />
              <img src={companion.image} alt={`Your companion: ${companion.name}`} className="float-slow relative h-full w-full object-contain" />
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="surface p-6">
            <p className="text-sm font-semibold text-muted-foreground">Overall progress</p>
            <p className="mt-2 font-display text-4xl">{Math.round(pct)}%</p>
            <ProgressBar value={pct} className="mt-4" />
            <p className="mt-2 text-sm text-muted-foreground">{done} / {TOTAL_LEVELS} levels complete</p>
          </div>
          <div className="surface p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-muted-foreground">Total XP</p>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-coral-soft text-coral"><Star className="h-4 w-4" /></span>
            </div>
            <p className="mt-2 font-display text-4xl">{progress.xp}</p>
            <p className="mt-2 text-sm text-muted-foreground">Earn XP by completing challenges.</p>
          </div>
          <div className="surface p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-muted-foreground">Badges earned</p>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-lavender-soft text-lavender"><Medal className="h-4 w-4" /></span>
            </div>
            <p className="mt-2 font-display text-4xl">{progress.badges.length}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {progress.badges.length ? progress.badges.join(", ") : "Your first badge awaits in Level 1."}
            </p>
          </div>
        </section>

        {/* Levels */}
        <section className="surface p-6 sm:p-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-medium">Learning levels</h2>
              <p className="text-sm text-muted-foreground">Complete a level to unlock the next.</p>
            </div>
          </div>
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {LEVELS.map((l) => {
              const completed = progress.completedLevels.includes(l.id);
              const unlocked = isLevelUnlocked(l.id, progress.completedLevels);
              const tone = toneClasses[l.tone];
              const inner = (
                <>
                  <div className="flex items-center justify-between">
                    <span className={cn("font-display text-2xl italic", unlocked ? tone.text : "text-muted-foreground")}>
                      {String(l.id).padStart(2, "0")}
                    </span>
                    {completed ? (
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-4 w-4" /></span>
                    ) : !unlocked ? (
                      <Lock className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <span className="rounded-full bg-coral-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-coral">Up next</span>
                    )}
                  </div>
                  <p className="mt-2 font-semibold leading-tight">{l.title}</p>
                  <p className="text-xs text-muted-foreground">{l.focus}</p>
                </>
              );
              return (
                <li key={l.id}>
                  {unlocked ? (
                    <Link
                      to="/levels/$levelId"
                      params={{ levelId: String(l.id) }}
                      className={cn("block h-full rounded-2xl border border-border p-4 transition hover:-translate-y-1 hover:shadow-lift", tone.soft)}
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div className="h-full rounded-2xl border border-dashed border-border bg-muted/50 p-4 opacity-75" aria-label={`Level ${l.id} locked`}>
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        {/* Certificate */}
        <section className="surface grid items-center gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-lift">
            <Award className="h-8 w-8" />
          </span>
          <div>
            <h2 className="text-2xl font-medium">Certificate of completion</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Complete all 15 levels of ELOQUENCE to unlock your personalised e-certificate of completion.
            </p>
            <ProgressBar value={pct} className="mt-4" />
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-coral" />
              {TOTAL_LEVELS - done === 0 ? "Unlocked!" : `${TOTAL_LEVELS - done} levels to go`}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
