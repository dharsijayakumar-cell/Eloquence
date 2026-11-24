import { useState } from "react";
import { Award, Flame, SlidersHorizontal } from "lucide-react";
import { Button, ProgressBar } from "./ui-kit";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { CATEGORIES, STREAK_MILESTONES, categoryStats, isCategory, questionCatalogue } from "@/lib/learning";
import { QUIZZES } from "@/lib/quizzes";
import { actions, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

const accents = { Grammar: "bg-lavender-soft text-lavender", Vocabulary: "bg-coral-soft text-coral", Reading: "bg-peach-soft text-peach", Listening: "bg-sky-soft text-sky" };

export function CategoryProgress({ compact = false }: { compact?: boolean }) {
  const { learning } = useAppState();
  const stats = categoryStats(QUIZZES, learning);
  return (
    <section aria-label="Category progress" className={compact ? "mt-5 border-t border-border pt-4" : "space-y-4"}>
      {!compact && <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-medium">Category progress</h2><CategoryAssignments /></div>}
      <div className={cn("grid gap-3 sm:grid-cols-2", !compact && "lg:grid-cols-4")}>
        {stats.map((stat) => (
          <div key={stat.category} aria-label={`${stat.category} progress`} className={compact ? "min-w-0 text-sm" : "surface min-w-0 p-5"}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className={cn("rounded-md px-2 py-1 font-sans text-sm font-semibold", accents[stat.category])}>{stat.category}</h3>
              <span className="text-sm font-semibold">{Math.round(stat.completion)}%</span>
            </div>
            <ProgressBar value={stat.completion} />
            <p className="mt-2 text-xs text-muted-foreground">{stat.completed} / {stat.total} questions attempted</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
              <dt className="text-muted-foreground">Total attempts</dt><dd className="text-right font-semibold">{stat.attempted}</dd>
              <dt className="text-muted-foreground">Correct</dt><dd className="text-right font-semibold">{stat.correct}</dd>
              <dt className="text-muted-foreground">Incorrect</dt><dd className="text-right font-semibold">{stat.incorrect}</dd>
              <dt className="text-muted-foreground">Accuracy</dt><dd className="text-right font-semibold">{Math.round(stat.accuracy)}%</dd>
            </dl>
            {stat.total === 0 && <p className="mt-2 text-xs text-muted-foreground">No questions assigned yet</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

function CategoryAssignments() {
  const { learning } = useAppState();
  const [level, setLevel] = useState("all");
  const catalogue = questionCatalogue(QUIZZES);
  const unassigned = catalogue.filter(({ key, question }) => !(learning.categories[key] ?? question.category)).length;
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline" size="sm"><SlidersHorizontal className="h-4 w-4" /> Assign categories{unassigned > 0 && <span className="text-muted-foreground">({unassigned})</span>}</Button></DialogTrigger>
      <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-lg">
        <DialogHeader><DialogTitle>Question categories</DialogTitle><DialogDescription>{catalogue.length} existing questions · {unassigned} unassigned</DialogDescription></DialogHeader>
        <label className="flex items-center gap-3 text-sm font-semibold">Level
          <select aria-label="Filter by level" value={level} onChange={(event) => setLevel(event.target.value)} className="rounded-md border border-input bg-card p-2 text-foreground">
            <option value="all">All available levels</option>
            {Object.values(QUIZZES).map((quiz) => <option key={quiz.levelId} value={quiz.levelId}>Level {quiz.levelId}</option>)}
          </select>
        </label>
        <div className="divide-y divide-border">
          {catalogue.filter((entry) => level === "all" || String(entry.levelId) === level).map(({ key, levelId, number, question }) => (
            <div key={key} className="grid gap-2 py-4 sm:grid-cols-[1fr_9rem] sm:items-center sm:gap-4">
              <div><p className="text-xs font-semibold text-muted-foreground">Level {levelId} · Question {number}</p><p className="mt-1 text-sm">{question.prompt}</p></div>
              <select aria-label={`Category for Level ${levelId} Question ${number}`} value={learning.categories[key] ?? question.category ?? ""} onChange={(event) => actions.assignCategory(levelId, number, isCategory(event.target.value) ? event.target.value : null)} className="w-full rounded-md border border-input bg-card p-2 text-sm text-foreground">
                <option value="">Unassigned</option>{CATEGORIES.map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function StreakBadges() {
  const { learning } = useAppState();
  return (
    <section aria-label="Correct-answer streak badges" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h2 className="text-2xl font-medium">Correct-answer streak badges</h2><p className="mt-1 text-sm text-muted-foreground">{learning.streakBadges.length} / {STREAK_MILESTONES.length} earned · Separate from level-completion badges</p></div>
        <p className="flex items-center gap-2 text-sm font-semibold"><Flame className="h-4 w-4 text-coral" /> Current: {learning.currentStreak} · Best: {learning.highestStreak}</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {STREAK_MILESTONES.map((badge) => {
          const earned = learning.streakBadges.includes(badge.count);
          return <div key={badge.count} className={cn("surface p-4", !earned && "opacity-70")}>
            <Award className={cn("mb-3 h-7 w-7", earned ? "text-gold" : "text-muted-foreground")} />
            <h3 className="font-sans text-sm font-semibold">{badge.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{badge.count} consecutive correct</p>
            <p className={cn("mt-3 text-xs font-semibold", earned ? "text-primary" : "text-muted-foreground")}>{earned ? "Earned" : "Not earned yet"}</p>
          </div>;
        })}
      </div>
    </section>
  );
}