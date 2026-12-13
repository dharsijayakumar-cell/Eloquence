import { Award, Flame } from "lucide-react";
import { ProgressBar } from "./ui-kit";
import { EMPTY_LEARNING, STREAK_MILESTONES, categoryStats } from "@/lib/learning";
import { PATH_BANKS, isPathId } from "@/lib/paths";
import { QUIZZES } from "@/lib/quizzes";
import { useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

const accents = {
  Grammar: "bg-lavender-soft text-lavender",
  Vocabulary: "bg-coral-soft text-coral",
  Reading: "bg-peach-soft text-peach",
  Listening: "bg-sky-soft text-sky",
};

export function CategoryProgress({ compact = false }: { compact?: boolean }) {
  const { learning, profile, paths } = useAppState();
  const pathId = profile?.englishLevel;
  const stats = isPathId(pathId)
    ? categoryStats(PATH_BANKS[pathId], paths[pathId]?.learning ?? EMPTY_LEARNING)
    : categoryStats(QUIZZES, learning);
  return (
    <section
      aria-label="Category progress"
      className={compact ? "mt-5 border-t border-border pt-4" : "space-y-4"}
    >
      {!compact && <h2 className="text-2xl font-medium">Category progress</h2>}
      <div className={cn("grid gap-3 sm:grid-cols-2", !compact && "lg:grid-cols-4")}>
        {stats.map((stat) => (
          <div
            key={stat.category}
            aria-label={`${stat.category} progress`}
            className={compact ? "min-w-0 text-sm" : "surface min-w-0 p-5"}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3
                className={cn(
                  "rounded-md px-2 py-1 font-sans text-sm font-semibold",
                  accents[stat.category],
                )}
              >
                {stat.category}
              </h3>
              <span className="text-sm font-semibold">{Math.round(stat.completion)}%</span>
            </div>
            <ProgressBar value={stat.completion} />
            <p className="mt-2 text-xs text-muted-foreground">
              {stat.total > 0
                ? `${stat.completed} / ${stat.total} questions attempted`
                : "No questions assigned yet"}
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
              <dt className="text-muted-foreground">Total attempts</dt>
              <dd className="text-right font-semibold">{stat.attempted}</dd>
              <dt className="text-muted-foreground">Correct</dt>
              <dd className="text-right font-semibold">{stat.correct}</dd>
              <dt className="text-muted-foreground">Incorrect</dt>
              <dd className="text-right font-semibold">{stat.incorrect}</dd>
              <dt className="text-muted-foreground">Accuracy</dt>
              <dd className="text-right font-semibold">{Math.round(stat.accuracy)}%</dd>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StreakBadges() {
  const { learning: legacyLearning, profile, paths } = useAppState();
  const learning = isPathId(profile?.englishLevel)
    ? (paths[profile.englishLevel]?.learning ?? EMPTY_LEARNING)
    : legacyLearning;
  return (
    <section aria-label="Correct-answer streak badges" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-medium">Correct-answer streak badges</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {learning.streakBadges.length} / {STREAK_MILESTONES.length} earned
          </p>
        </div>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Flame className="h-4 w-4 text-coral" /> Current: {learning.currentStreak} · Best:{" "}
          {learning.highestStreak}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {STREAK_MILESTONES.map((badge) => {
          const earned = learning.streakBadges.includes(badge.count);
          return (
            <div key={badge.count} className={cn("surface p-4", !earned && "opacity-70")}>
              <Award
                className={cn("mb-3 h-7 w-7", earned ? "text-gold" : "text-muted-foreground")}
              />
              <h3 className="font-sans text-sm font-semibold">{badge.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {badge.count} consecutive correct
              </p>
              <p
                className={cn(
                  "mt-3 text-xs font-semibold",
                  earned ? "text-primary" : "text-muted-foreground",
                )}
              >
                {earned ? "Earned" : "Not earned yet"}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
