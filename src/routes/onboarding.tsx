import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui-kit";
import { COMPANIONS, MASCOT, type CompanionId } from "@/lib/companions";
import type { ThemeName } from "@/lib/store";
import { ENGLISH_LEVELS, GOALS, type EnglishLevel } from "@/lib/recommendations";
import { actions, useAppState, useHydrated } from "@/lib/store";
import { validateProfile } from "@/lib/validation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Get started — ELOQUENCE" },
      {
        name: "description",
        content: "Create your ELOQUENCE learner profile in three quick steps.",
      },
      { property: "og:title", content: "Get started — ELOQUENCE" },
      { property: "og:description", content: "Create your learner profile in three quick steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Onboarding,
});

const STEPS = ["About you", "Your level", "Your goals", "Companion", "Theme"] as const;
const LAST = STEPS.length - 1;

const fieldCls =
  "h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30";

function Onboarding() {
  const { profile, theme } = useAppState();
  const hydrated = useHydrated();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [englishLevel, setEnglishLevel] = useState<EnglishLevel | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [customGoal, setCustomGoal] = useState("");
  const [specifics, setSpecifics] = useState("");
  const [companion, setCompanion] = useState<CompanionId>("owl");
  const [errors, setErrors] = useState<{ name?: string; email?: string; level?: string }>({});

  useEffect(() => {
    if (hydrated && profile) navigate({ to: "/dashboard", replace: true });
  }, [hydrated, profile, navigate]);

  if (!hydrated || profile) return <div className="min-h-screen" />;

  const toggleGoal = (id: string) =>
    setGoals((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]));

  const next = () => {
    if (step === 0) {
      const errs = validateProfile({ name, email });
      setErrors(errs);
      if (Object.keys(errs).length) return;
    }
    if (step === 1 && !englishLevel) {
      setErrors({ level: "Please choose the option closest to you." });
      return;
    }
    setErrors({});
    setStep((s) => Math.min(s + 1, LAST));
  };

  const begin = () => {
    const wantsOther = goals.includes("other");
    actions.saveProfile({
      name: name.trim(),
      email: email.trim() || undefined,
      companion,
      englishLevel: englishLevel ?? undefined,
      goals,
      customGoal: wantsOther ? customGoal.trim() || undefined : undefined,
      specifics: specifics.trim() || undefined,
    });
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-hero">
      <AppHeader />
      <main className="mx-auto max-w-2xl px-5 py-12">
        <div className="rise-in mb-8 flex items-center gap-5">
          <img
            src={MASCOT.image}
            alt={MASCOT.name}
            className="float-slow h-16 w-16 object-contain"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Welcome to ELOQUENCE
            </p>
            <h1 className="mt-1 text-3xl font-medium sm:text-4xl">Let's set up your journey</h1>
          </div>
        </div>

        {/* Progress indicator */}
        <ol className="mb-8 flex items-center gap-2" aria-label="Onboarding progress">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm font-semibold transition",
                  i < step && "border-transparent bg-primary text-primary-foreground",
                  i === step && "border-primary bg-card text-primary ring-2 ring-primary/30",
                  i > step && "border-border bg-muted text-muted-foreground",
                )}
                aria-current={i === step ? "step" : undefined}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-xs font-medium sm:block",
                  i <= step ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className={cn("h-px flex-1", i < step ? "bg-primary" : "bg-border")}
                />
              )}
            </li>
          ))}
        </ol>

        <div className="surface rise-in p-6 sm:p-10" key={step}>
          {step === 0 && (
            <section>
              <h2 className="text-2xl font-medium">Let's get to know you.</h2>
              <div className="mt-6 grid gap-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                    Your name <span className="text-coral">*</span>
                  </label>
                  <input
                    id="name"
                    className={cn(fieldCls, errors.name && "border-destructive")}
                    value={name}
                    maxLength={40}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aisha"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-err" : undefined}
                    autoComplete="given-name"
                  />
                  {errors.name && (
                    <p id="name-err" className="mt-2 text-sm text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                    Email address{" "}
                    <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={cn(fieldCls, errors.email && "border-destructive")}
                    value={email}
                    maxLength={255}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-err" : undefined}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p id="email-err" className="mt-2 text-sm text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </section>
          )}

          {step === 1 && (
            <fieldset>
              <legend className="text-2xl font-medium">
                How would you describe your English right now?
              </legend>
              <p className="mt-2 text-sm text-muted-foreground">
                There are no wrong answers. This simply helps us personalise your learning
                experience.
              </p>
              <div
                className="mt-6 grid gap-3"
                role="radiogroup"
                aria-label="Your current English level"
              >
                {ENGLISH_LEVELS.map((l) => {
                  const active = englishLevel === l.id;
                  return (
                    <button
                      type="button"
                      key={l.id}
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setEnglishLevel(l.id);
                        setErrors({});
                      }}
                      className={cn(
                        "flex items-start gap-3 rounded-2xl border bg-card p-4 text-left transition hover:shadow-soft",
                        active ? "border-primary ring-2 ring-primary/40" : "border-border",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border",
                          active ? "border-primary bg-primary" : "border-input",
                        )}
                      >
                        {active && <Check className="h-3 w-3 text-primary-foreground" />}
                      </span>
                      <span>
                        <span className="block font-semibold">{l.label}</span>
                        <span className="text-sm text-muted-foreground">{l.blurb}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.level && <p className="mt-3 text-sm text-destructive">{errors.level}</p>}
            </fieldset>
          )}

          {step === 2 && (
            <section>
              <h2 className="text-2xl font-medium">Why do you want to improve your English?</h2>
              <p className="mt-2 text-sm text-muted-foreground">Choose as many as you like.</p>
              <div className="mt-6 grid gap-3">
                {GOALS.map((g) => {
                  const active = goals.includes(g.id);
                  return (
                    <div key={g.id}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleGoal(g.id)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-2xl border bg-card p-4 text-left transition hover:shadow-soft",
                          active ? "border-primary ring-2 ring-primary/40" : "border-border",
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-5 w-5 shrink-0 place-items-center rounded-md border",
                            active ? "border-primary bg-primary" : "border-input",
                          )}
                        >
                          {active && <Check className="h-3 w-3 text-primary-foreground" />}
                        </span>
                        <span className="font-medium">{g.label}</span>
                      </button>
                      {g.id === "other" && active && (
                        <input
                          className={cn(fieldCls, "mt-3")}
                          value={customGoal}
                          maxLength={120}
                          onChange={(e) => setCustomGoal(e.target.value)}
                          placeholder="Tell us your goal"
                          aria-label="Your custom goal"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-6">
                <label htmlFor="specifics" className="mb-2 block text-sm font-semibold">
                  Is there anything specific you'd like to improve?{" "}
                  <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <textarea
                  id="specifics"
                  className={cn(fieldCls, "h-24 resize-none py-3")}
                  value={specifics}
                  maxLength={300}
                  onChange={(e) => setSpecifics(e.target.value)}
                  placeholder="You can leave this blank."
                />
              </div>
            </section>
          )}

          {step === 3 && (
            <section>
              <h2 className="text-2xl font-medium">Choose your companion</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Your companion cheers you on. You can change it later.
              </p>
              <div
                className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
                role="radiogroup"
                aria-label="Companion"
              >
                {COMPANIONS.map((c) => {
                  const active = companion === c.id;
                  return (
                    <button
                      type="button"
                      key={c.id}
                      role="radio"
                      aria-checked={active}
                      onClick={() => setCompanion(c.id)}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-2xl border bg-card p-3 transition hover:shadow-soft",
                        active ? "border-primary ring-2 ring-primary/40" : "border-border",
                      )}
                    >
                      <img src={c.image} alt="" className="h-14 w-14 object-contain" />
                      <span className="text-sm font-semibold">{c.name}</span>
                      <span className="text-center text-xs text-muted-foreground">{c.trait}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 4 && (
            <section>
              <h2 className="text-2xl font-medium">Pick your theme</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Day or night — switch any time from the header.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Theme">
                {(
                  [
                    ["warm-light", "Warm Light", "Bright and calm for the day", Sun],
                    ["night-shade", "Night Shade", "Easy on the eyes at night", Moon],
                  ] as const
                ).map(([id, label, blurb, Icon]) => {
                  const active = theme === id;
                  return (
                    <button
                      type="button"
                      key={id}
                      role="radio"
                      aria-checked={active}
                      onClick={() => actions.setTheme(id as ThemeName)}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl border bg-card p-4 text-left transition hover:shadow-soft",
                        active ? "border-primary ring-2 ring-primary/40" : "border-border",
                      )}
                    >
                      <Icon className="h-6 w-6 text-primary" />
                      <span>
                        <span className="block font-semibold">{label}</span>
                        <span className="text-sm text-muted-foreground">{blurb}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            {step > 0 ? (
              <Button
                variant="ghost"
                onClick={() => {
                  setErrors({});
                  setStep((s) => s - 1);
                }}
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            ) : (
              <span />
            )}
            {step < LAST ? (
              <Button size="lg" onClick={next}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button size="lg" onClick={begin}>
                Begin My Journey
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
