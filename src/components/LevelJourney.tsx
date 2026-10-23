import { Link } from "@tanstack/react-router";
import { Check, Lock, Medal } from "lucide-react";
import { useState } from "react";
import { LEVELS, isLevelUnlocked, nextLevelId, toneClasses, type Level } from "@/lib/levels";
import { XP_PER_CORRECT } from "@/lib/quizzes";
import { cn } from "@/lib/utils";
import { Button } from "./ui-kit";

type LevelState = "completed" | "current" | "locked";

function levelState(level: Level, completed: number[]): LevelState {
  if (completed.includes(level.id)) return "completed";
  if (isLevelUnlocked(level.id, completed)) return "current";
  return "locked";
}

/**
 * The 15-level journey rendered as a winding milestone path.
 * Interactive mode links unlocked levels and explains locked ones on click.
 */
export function LevelJourney({ completed, interactive }: { completed: number[]; interactive: boolean }) {
  const [lockedNote, setLockedNote] = useState<number | null>(null);
  const next = nextLevelId(completed);

  return (
    <ol className="relative mx-auto max-w-3xl">
      {/* The path */}
      <span aria-hidden className="absolute bottom-8 left-6 top-8 w-px bg-border md:left-1/2" />
      {LEVELS.map((level, i) => {
        const state = levelState(level, completed);
        const tone = toneClasses[level.tone];
        const isNext = level.id === next;
        const left = i % 2 === 0;

        const circle = (
          <span
            aria-hidden
            className={cn(
              "absolute left-6 top-6 z-10 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border font-display text-lg italic transition md:left-1/2",
              state === "completed" && `${tone.soft} border-transparent ${tone.text}`,
              state === "current" && `${tone.soft} border-transparent ${tone.text} ring-2 ring-offset-2 ring-offset-background ring-current`,
              state === "locked" && "border-dashed border-border bg-muted text-muted-foreground",
            )}
          >
            {state === "completed" ? <Check className="h-5 w-5" /> : state === "locked" ? <Lock className="h-4 w-4" /> : String(level.id).padStart(2, "0")}
          </span>
        );

        const card = (
          <>
            <div className="flex items-center gap-2">
              <p className={cn("font-semibold leading-tight", state === "locked" && "text-muted-foreground")}>{level.title}</p>
              {isNext && state === "current" && (
                <span className="rounded-full bg-coral-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-coral">Up next</span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">{level.focus}</p>
            <p className={cn("mt-2 flex items-center gap-1.5 text-xs font-medium", state === "locked" ? "text-muted-foreground" : tone.text)}>
              <Medal className="h-3.5 w-3.5" />
              {10 * XP_PER_CORRECT} XP · {level.badge}
            </p>
            {interactive && lockedNote === level.id && (
              <p role="status" className="rise-in mt-2 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
                {level.id > 3 ? "This level is locked in Review 1. Only Levels 1–3 are playable." : `Complete Level ${level.id - 1} to unlock this level.`}
              </p>
            )}
          </>
        );

        const cardCls = cn(
          "block h-auto rounded-lg border-l-2 px-4 py-4 text-left whitespace-normal transition",
          state === "completed" && `${tone.soft} border-transparent`,
          state === "current" && "border-primary bg-card hover:-translate-y-0.5 hover:shadow-lift",
          state === "locked" && "border-dashed border-border bg-muted/30",
        );

        return (
          <li key={level.id} className="relative pb-6 pl-16 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
            {circle}
            <div className={cn(left ? "md:col-start-1 md:text-right" : "md:col-start-2")}>
              {interactive && state !== "locked" ? (
                <Link to="/levels/$levelId" params={{ levelId: String(level.id) }} className={cardCls} aria-label={`Level ${level.id}: ${level.title}`}>
                  {card}
                </Link>
              ) : interactive ? (
                <Button variant="ghost"
                  type="button"
                  className={cn(cardCls, "w-full cursor-pointer md:text-right", !left && "md:text-left")}
                  aria-expanded={lockedNote === level.id}
                  aria-label={`Level ${level.id}: ${level.title}, locked`}
                  onClick={() => setLockedNote((n) => (n === level.id ? null : level.id))}
                >
                  {card}
                </Button>
              ) : (
                <div className={cardCls}>{card}</div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
