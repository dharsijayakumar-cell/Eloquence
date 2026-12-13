import { Link } from "@tanstack/react-router";
import { BookOpen, Check, Lock, Medal } from "lucide-react";
import { PATHS, PATH_LEVELS, getPathQuiz, isPathLevelUnlocked } from "@/lib/paths";
import { emptyPathProgress } from "@/lib/path-progress";
import { actions, useAppState } from "@/lib/store";
import { toneClasses } from "@/lib/levels";
import { Button, btn, ProgressBar } from "./ui-kit";
import { PathCompletion } from "./PathCompletion";

export function PathLearning() {
  const { profile, paths } = useAppState();
  const path = PATHS.find((p) => p.id === profile?.englishLevel);
  if (!path)
    return (
      <section className="border-y border-border py-8">
        <h2 className="text-2xl font-medium">Your proficiency path</h2>
        <Link to="/profile" className={btn("outline", "md", "mt-4")}>
          Choose your proficiency
        </Link>
      </section>
    );
  const progress = paths[path.id] ?? emptyPathProgress();
  const tone = toneClasses[path.tone];
  return (
    <section aria-label="Your proficiency path" className="border-y border-border py-8">
      <h2 className="mb-5 text-2xl font-medium">Your learning progress</h2>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Proficiency paths">
        {PATHS.map((option) => (
          <Button
            key={option.id}
            variant={option.id === path.id ? "soft" : "outline"}
            size="sm"
            aria-pressed={option.id === path.id}
            onClick={() => {
              if (profile) actions.saveProfile({ ...profile, englishLevel: option.id });
            }}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className={`text-sm font-semibold ${tone.text}`}>{path.label} path</p>
          <h3 className="mt-1 text-3xl font-medium">{path.tagline}</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            15 levels · 10 questions per level · Pass with 7/10
          </p>
        </div>
        <Link to="/profile" className={btn("outline", "sm")}>
          Change proficiency
        </Link>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <p className="text-sm text-muted-foreground">Path progress</p>
          <p className="mt-1 font-semibold">{progress.completedLevels.length} / 15 levels</p>
          <ProgressBar value={(progress.completedLevels.length / 15) * 100} className="mt-3" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Path XP</p>
          <p className="mt-1 font-display text-2xl">{progress.xp}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Path badges</p>
          <p className="mt-1 font-display text-2xl">{progress.badges.length} / 15</p>
        </div>
      </div>
      {progress.badges.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-3">
          {progress.badges.map((badge) => (
            <li key={badge} className="inline-flex items-center gap-2 text-sm">
              <Medal className={`h-4 w-4 ${tone.text}`} />
              {badge}
            </li>
          ))}
        </ul>
      )}
      <PathCompletion pathId={path.id} />
      <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PATH_LEVELS[path.id].map((level) => {
          const complete = progress.completedLevels.includes(level.id);
          const unlocked = isPathLevelUnlocked(level.id, progress.completedLevels);
          const ready = !!getPathQuiz(path.id, level.id);
          const score = progress.scores[level.id];
          return (
            <li key={level.id}>
              <Link
                to="/paths/$pathId/$levelId"
                params={{ pathId: path.id, levelId: String(level.id) }}
                className={`block h-full rounded-lg border border-border p-4 transition hover:shadow-soft ${complete ? tone.soft : "bg-card"}`}
                aria-label={`${path.label} Level ${level.id}: ${level.title}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-semibold ${tone.text}`}>
                    LEVEL {String(level.id).padStart(2, "0")}
                  </span>
                  {complete ? (
                    <Check className={`h-4 w-4 ${tone.text}`} />
                  ) : unlocked && ready ? (
                    <BookOpen className={`h-4 w-4 ${tone.text}`} />
                  ) : (
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                <h3 className="mt-2 text-lg font-medium">{level.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  {complete
                    ? `Passed · Best ${score?.score ?? 7}/10`
                    : !ready
                      ? "Questions coming soon"
                      : unlocked
                        ? score
                          ? `Best ${score.score}/10 · Try again`
                          : "Ready to begin"
                        : `Pass Level ${level.id - 1} to unlock`}
                </p>
              </Link>
            </li>
          );
        })}
      </ol>
      <details className="mt-6 border-t border-border pt-4">
        <summary className="cursor-pointer font-semibold">
          Mistake Tracker · {progress.mistakes.length}
        </summary>
        {progress.mistakes.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            No mistakes recorded in your {path.label.toLowerCase()} path.
          </p>
        ) : (
          <ol className="mt-4 space-y-4">
            {progress.mistakes.map((mistake, i) => (
              <li key={`${mistake.answeredAt}-${i}`} className="border-l-2 border-coral pl-4">
                <p className="text-xs text-muted-foreground">
                  {path.label} · Level {mistake.levelId} · Question {mistake.questionNumber}
                  {mistake.category ? ` · ${mistake.category}` : ""}
                </p>
                <p className="mt-1 font-medium">{mistake.prompt}</p>
                <p className="mt-2 text-sm text-destructive">
                  Your answer: {mistake.selectedAnswer}
                </p>
                <p className="mt-1 text-sm">Correct answer: {mistake.correctAnswer}</p>
                <p className="mt-1 text-sm text-muted-foreground">{mistake.explanation}</p>
                <Link
                  to="/paths/$pathId/$levelId"
                  params={{ pathId: path.id, levelId: String(mistake.levelId) }}
                  search={{ practice: mistake.questionNumber }}
                  className={btn("outline", "sm", "mt-3")}
                >
                  Practise this question
                </Link>
              </li>
            ))}
          </ol>
        )}
      </details>
    </section>
  );
}
