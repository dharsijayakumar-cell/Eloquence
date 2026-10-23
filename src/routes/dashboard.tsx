import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, Medal, Settings, Star } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { RequireProfile } from "@/components/RequireProfile";
import { btn, ProgressBar } from "@/components/ui-kit";
import { getCompanion } from "@/lib/companions";
import { LEVELS, TOTAL_LEVELS, completedLevelCount, nextLevelId, toneClasses } from "@/lib/levels";
import { useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";
import { LevelJourney } from "@/components/LevelJourney";
import { CertificateSection } from "@/components/Certificate";
import { englishLevelLabel, goalLabel, recommendationFor } from "@/lib/recommendations";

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
  const done = completedLevelCount(progress.completedLevels);
  const pct = (done / TOTAL_LEVELS) * 100;
  const next = nextLevelId(progress.completedLevels);
  const demoComplete = [1, 2, 3].every((id) => progress.completedLevels.includes(id));
  const current = LEVELS.find((level) => level.id === next);

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-5 py-10">
        <section className="rise-in border-b border-border pb-10">
          <div className="flex items-start justify-between gap-5">
            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">{greeting()}</p>
              <h1 className="mt-2 break-words text-3xl font-medium sm:text-4xl">Hello, {profile.name}.</h1>
              <p className="mt-3 max-w-xl text-muted-foreground">{recommendationFor(profile)}</p>
              <p className="mt-3 text-sm font-semibold text-primary">{englishLevelLabel(profile.englishLevel) ?? "Your English journey"}</p>
            </div>
            {profile.companion && <img src={companion.image} alt={`Your companion: ${companion.name}`} className="float-slow h-20 w-20 shrink-0 object-contain sm:h-28 sm:w-28" />}
          </div>
          {!!profile.goals?.length && <ul className="mt-5 flex flex-wrap gap-2" aria-label="Your learning goals">{profile.goals.map((goal) => <li key={goal} className="rounded-lg bg-rose-soft px-3 py-2 text-sm text-foreground">{goal === "other" && profile.customGoal ? profile.customGoal : goalLabel(goal)}</li>)}</ul>}
          {profile.specifics && <p className="mt-3 break-words text-sm text-muted-foreground">{profile.specifics}</p>}
          <p className="mt-6 text-sm text-muted-foreground">{demoComplete ? "All three Review 1 levels complete. More milestones are ahead." : `Current level: ${next} · ${current?.title ?? ""}`}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/levels/$levelId" params={{ levelId: String(next) }} className={btn("primary", "lg")}>{demoComplete ? "Review Level 3" : "Continue Learning"}</Link>
            <Link to="/profile" className={btn("outline", "lg")}><Settings className="h-4 w-4" /> Edit Profile</Link>
            <a href="#learning-journey" className={btn("ghost", "lg")}>Your journey <ArrowDown className="h-4 w-4" /></a>
          </div>
        </section>
        <section className="grid gap-6 border-b border-border py-8 md:grid-cols-3" aria-label="Learning progress">
          <div><p className="text-sm text-muted-foreground">Overall progress</p><p className="mt-2 font-display text-4xl">{Math.round(pct)}%</p><ProgressBar value={pct} className="mt-4" /><p className="mt-2 text-sm text-muted-foreground">{done} of {TOTAL_LEVELS} levels completed</p></div>
          <div><p className="flex items-center gap-2 text-sm text-muted-foreground"><Star className="h-4 w-4 text-coral" /> Total XP</p><p className="mt-2 font-display text-4xl">{progress.xp}</p></div>
          <div><p className="flex items-center gap-2 text-sm text-muted-foreground"><Medal className="h-4 w-4 text-lavender" /> Badges earned</p><p className="mt-2 font-display text-4xl">{progress.badges.length}</p>{!progress.badges.length && <p className="mt-2 text-sm text-muted-foreground">Your first badge awaits in Level 1.</p>}</div>
        </section>
        {!!progress.badges.length && <ul className="flex flex-wrap gap-3 py-6" aria-label="Earned badges">{progress.badges.map((badge, index) => <li key={badge} className={cn("flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold", toneClasses[LEVELS[index]?.tone ?? "coral"].soft)}><Medal className="h-4 w-4" />{badge}</li>)}</ul>}
        <section id="learning-journey" className="scroll-mt-20 py-10">
          <h2 className="text-3xl font-medium">Your learning journey</h2>
          <p className="mt-2 mb-8 text-muted-foreground">15 milestones · Levels 1–3 available in Review 1</p>
          <LevelJourney completed={progress.completedLevels} interactive />
        </section>
        <CertificateSection />
      </main>
    </div>
  );
}
