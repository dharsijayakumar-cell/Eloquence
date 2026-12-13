import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass, GraduationCap, Sparkles } from "lucide-react";
import { btn } from "./ui-kit";
import { PATHS } from "@/lib/paths";
import { toneClasses } from "@/lib/levels";
import { useAppState } from "@/lib/store";

const ICONS = [Compass, BookOpen, GraduationCap, Sparkles];
export function PathShowcase() {
  const { profile } = useAppState();
  return (
    <section id="journey" className="border-y border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-coral">
            The next chapter of ELOQUENCE
          </p>
          <h2 className="text-3xl font-medium leading-tight sm:text-4xl">
            ONE PLATFORM. FOUR PATHS. ENDLESS POSSIBILITIES.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Your English journey should match your abilities. Choose your proficiency, explore your
            learning path and progress through carefully designed challenges at your own pace.
          </p>
        </div>
        <dl className="my-10 grid grid-cols-2 divide-border gap-y-6 border-y border-border py-7 md:grid-cols-4 md:divide-x">
          {[
            ["600", "Unique Questions"],
            ["60", "Learning Levels"],
            ["4", "Proficiency Paths"],
            ["150", "Questions Per Path"],
          ].map(([number, label]) => (
            <div key={label} className="text-center">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="mt-1 font-display text-4xl">{number}</dd>
            </div>
          ))}
        </dl>
        <p className="mb-5 text-center text-sm text-muted-foreground">
          Planned curriculum · Question banks are being prepared.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PATHS.map((path, i) => {
            const tone = toneClasses[path.tone];
            const Icon = ICONS[i] ?? Compass;
            return (
              <article key={path.id} className={`rounded-lg border border-border p-6 ${tone.soft}`}>
                <Icon className={`mb-6 h-7 w-7 ${tone.text}`} />
                <p className={`text-xs font-bold uppercase tracking-widest ${tone.text}`}>
                  {path.label}
                </p>
                <h3 className="mt-2 text-2xl font-medium">{path.tagline}</h3>
                <p className="mt-5 text-sm text-muted-foreground">
                  15 Levels <span aria-hidden>·</span> 150 Questions
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <p className="mb-5 text-sm font-semibold tracking-widest">
            YOUR ENGLISH. YOUR PACE. YOUR JOURNEY.
          </p>
          <Link to={profile ? "/profile" : "/onboarding"} className={btn("primary", "lg")}>
            START YOUR JOURNEY <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
