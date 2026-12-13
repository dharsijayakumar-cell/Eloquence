import { createFileRoute, Link } from "@tanstack/react-router";
import { Medal, Settings, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { CompanionEncouragement } from "@/components/CompanionEncouragement";
import { CategoryProgress, StreakBadges } from "@/components/LearningInsights";
import { dashboardMessage } from "@/lib/learning";
import { PathCertificates } from "@/components/PathCertificates";
import { emptyPathProgress } from "@/lib/path-progress";
import { PATH_LEVEL_COUNT, isPathId } from "@/lib/paths";
import { englishLevelLabel, goalLabel, recommendationFor } from "@/lib/recommendations";
import { AppHeader } from "@/components/AppHeader";
import { RequireProfile } from "@/components/RequireProfile";
import { btn, ProgressBar } from "@/components/ui-kit";
import { getCompanion } from "@/lib/companions";
const TOTAL_LEVELS = PATH_LEVEL_COUNT;
import { actions, useAppState } from "@/lib/store";
import { PathLearning } from "@/components/PathLearning";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your dashboard — ELOQUENCE" },
      {
        name: "description",
        content: "Track your ELOQUENCE progress, XP, badges and certificate.",
      },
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
  const { profile, paths, learning } = useAppState();
  const pathId = isPathId(profile?.englishLevel) ? profile.englishLevel : "beginner";
  const progress = paths[pathId] ?? emptyPathProgress();
  const [companionMessage] = useState(() => dashboardMessage(learning, Date.now()));
  useEffect(() => {
    actions.touchActivity();
  }, []);
  if (!profile) return null;
  const companion = getCompanion(profile.companion);
  const done = progress.completedLevels.length;
  const pct = (done / TOTAL_LEVELS) * 100;
  const next =
    Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1).find(
      (id) => !progress.completedLevels.includes(id),
    ) ?? TOTAL_LEVELS;
  const goals = [
    ...(profile.goals ?? []).filter((g) => g !== "other").map(goalLabel),
    ...(profile.customGoal ? [profile.customGoal] : []),
  ];

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-6xl space-y-6 px-5 py-10">
        {/* Greeting */}
        <section className="surface rise-in relative overflow-hidden bg-hero p-7 sm:p-10">
          <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                {greeting()}
              </p>
              <h1 className="mt-2 text-3xl font-medium sm:text-4xl">Hello, {profile.name}.</h1>
              <p className="mt-2 max-w-md text-muted-foreground">
                {done === 0
                  ? `${companion.name} is ready when you are. Level 1 is waiting.`
                  : `You've completed ${done} of ${TOTAL_LEVELS} levels. ${companion.name} is proud of you.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/paths/$pathId/$levelId"
                  params={{ pathId, levelId: String(next) }}
                  className={btn("primary", "lg")}
                >
                  Continue Learning
                </Link>
                <Link to="/profile" className={btn("outline", "lg")}>
                  <Settings className="h-4 w-4" /> Profile & settings
                </Link>
              </div>
            </div>
            <CompanionEncouragement message={companionMessage} prominent />
          </div>
        </section>

        {/* Stats */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="surface p-6">
            <p className="text-sm font-semibold text-muted-foreground">Overall progress</p>
            <p className="mt-2 font-display text-4xl">{Math.round(pct)}%</p>
            <ProgressBar value={pct} className="mt-4" />
            <p className="mt-2 text-sm text-muted-foreground">
              {done} / {TOTAL_LEVELS} levels complete
            </p>
          </div>
          <div className="surface p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-muted-foreground">Total XP</p>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-coral-soft text-coral">
                <Star className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 font-display text-4xl">{progress.xp}</p>
            <p className="mt-2 text-sm text-muted-foreground">Earn XP by completing challenges.</p>
          </div>
          <div className="surface p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-muted-foreground">Badges earned</p>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-lavender-soft text-lavender">
                <Medal className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 font-display text-4xl">{progress.badges.length}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {progress.badges.length
                ? progress.badges.join(", ")
                : "Your first badge awaits in Level 1."}
            </p>
          </div>
        </section>

        {/* Learning plan */}
        <section className="surface grid gap-6 p-6 sm:grid-cols-[1fr_1.4fr] sm:p-8">
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Your English level</p>
            <p className="mt-1 font-display text-2xl">
              {englishLevelLabel(profile.englishLevel) ?? "Not set"}
            </p>
            <p className="mt-4 text-sm font-semibold text-muted-foreground">Recommended for you</p>
            <p className="mt-1 text-foreground">{recommendationFor(profile)}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Your goals</p>
            {goals.length ? (
              <ul className="mt-2 flex flex-wrap gap-2">
                {goals.map((g) => (
                  <li
                    key={g}
                    className="rounded-full bg-sky-soft px-3 py-1 text-sm text-foreground"
                  >
                    {g}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">No goals chosen yet.</p>
            )}
            <Link
              to="/profile"
              className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Edit level and goals
            </Link>
          </div>
        </section>

        <PathLearning />

        <CategoryProgress />
        <StreakBadges />

        <PathCertificates />
      </main>
    </div>
  );
}
