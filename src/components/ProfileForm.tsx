import { useState, type FormEvent } from "react";
import { Check, Moon, Sun } from "lucide-react";
import { COMPANIONS, type CompanionId } from "@/lib/companions";
import { ENGLISH_LEVELS, GOALS, type EnglishLevel } from "@/lib/recommendations";
import type { ThemeName } from "@/lib/store";
import { validateProfile } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { Button } from "./ui-kit";

export interface ProfileFormValues {
  name: string;
  email: string;
  companion: CompanionId | null;
  theme: ThemeName;
  englishLevel: EnglishLevel | undefined;
  goals: string[];
  customGoal: string;
  specifics: string;
}

interface Props {
  initial: ProfileFormValues;
  submitLabel: string;
  onSubmit: (values: ProfileFormValues) => void;
  onThemePreview?: (theme: ThemeName) => void;
}

const fieldCls =
  "h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30";

export function ProfileForm({ initial, submitLabel, onSubmit, onThemePreview }: Props) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const set = <K extends keyof ProfileFormValues>(k: K, v: ProfileFormValues[K]) =>
    setValues((s) => ({ ...s, [k]: v }));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateProfile(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({ ...values, name: values.name.trim(), email: values.email.trim() });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-9">
      <section className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">
            Your name <span className="text-coral">*</span>
          </label>
          <input
            id="name"
            className={cn(fieldCls, errors.name && "border-destructive")}
            value={values.name}
            maxLength={40}
            onChange={(e) => set("name", e.target.value)}
            placeholder="e.g. Aisha"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-err" : undefined}
            autoComplete="given-name"
          />
          {errors.name && <p id="name-err" className="mt-2 text-sm text-destructive">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">
            Email <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="email"
            type="email"
            className={cn(fieldCls, errors.email && "border-destructive")}
            value={values.email}
            maxLength={255}
            onChange={(e) => set("email", e.target.value)}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-err" : undefined}
            autoComplete="email"
          />
          {errors.email && <p id="email-err" className="mt-2 text-sm text-destructive">{errors.email}</p>}
        </div>
      </section>

      <section className="space-y-6">
        <div><label htmlFor="english-level" className="mb-2 block text-sm font-semibold">Your current English level</label><select id="english-level" className={fieldCls} value={values.englishLevel ?? ""} onChange={(event) => set("englishLevel", ENGLISH_LEVELS.find((level) => level.id === event.target.value)?.id)}><option value="">Choose your level</option>{ENGLISH_LEVELS.map((level) => <option key={level.id} value={level.id}>{level.label}</option>)}</select></div>
        <fieldset><legend className="mb-3 text-sm font-semibold">Your learning goals</legend><div className="grid gap-3">{GOALS.map((goal) => <label key={goal.id} className="flex items-start gap-3 text-sm"><input type="checkbox" className="mt-1 h-4 w-4 accent-primary" checked={values.goals.includes(goal.id)} onChange={() => set("goals", values.goals.includes(goal.id) ? values.goals.filter((id) => id !== goal.id) : [...values.goals, goal.id])} />{goal.label}</label>)}</div></fieldset>
        {values.goals.includes("other") && <div><label htmlFor="custom-goal" className="mb-2 block text-sm font-semibold">Your custom goal</label><input id="custom-goal" maxLength={120} className={fieldCls} value={values.customGoal} onChange={(event) => set("customGoal", event.target.value)} /></div>}
        <div><label htmlFor="specifics" className="mb-2 block text-sm font-semibold">Anything specific you'd like to improve? (optional)</label><textarea id="specifics" maxLength={300} className={cn(fieldCls, "h-24 py-3")} value={values.specifics} onChange={(event) => set("specifics", event.target.value)} /></div>
      </section>
      <fieldset>
        <legend className="mb-1 text-sm font-semibold">Choose your companion (optional)</legend>
        <p className="mb-4 text-sm text-muted-foreground">Your companion</p>
        <Button type="button" variant="outline" aria-pressed={!values.companion} className="mb-4" onClick={() => set("companion", null)}>No companion</Button>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COMPANIONS.map((c) => {
            const active = values.companion === c.id;
            return (
              <Button variant="ghost"
                type="button"
                key={c.id}
                onClick={() => set("companion", c.id)}
                aria-pressed={active}
                className={cn(
                  "group relative flex h-auto flex-col items-center rounded-lg border bg-card p-3 pb-4 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lift",
                  active ? "border-primary ring-2 ring-primary/40 shadow-lift" : "border-border",
                )}
              >
                {active && (
                  <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
                <span className={cn("mb-2 grid aspect-square w-full place-items-center rounded-xl transition", active ? "bg-primary-soft" : "bg-cream")}>
                  <img src={c.image} alt={c.name} loading="lazy" width={816} height={816} className="h-[85%] w-[85%] object-contain transition group-hover:scale-105" />
                </span>
                <span className="font-display text-base font-semibold">{c.name}</span>
                <span className="text-xs text-muted-foreground">{c.trait}</span>
              </Button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-4 text-sm font-semibold">Pick a theme</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {([
            { id: "warm-light", label: "Warm Light", desc: "Warm white and colourful accents", Icon: Sun },
            { id: "night-shade", label: "Night Shade", desc: "Gentle on the eyes", Icon: Moon },
          ] as const).map(({ id, label, desc, Icon }) => {
            const active = values.theme === id;
            return (
              <Button variant="ghost"
                type="button"
                key={id}
                aria-pressed={active}
                onClick={() => {
                  set("theme", id);
                  onThemePreview?.(id);
                }}
                className={cn(
                  "flex h-auto justify-start items-center gap-4 rounded-lg border bg-card p-4 text-left transition hover:shadow-soft",
                  active ? "border-primary ring-2 ring-primary/40" : "border-border",
                )}
              >
                <span className={cn("grid h-12 w-12 place-items-center rounded-xl", id === "warm-light" ? "bg-coral-soft text-coral" : "bg-lavender-soft text-lavender")}>
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold">{label}</span>
                  <span className="text-sm text-muted-foreground">{desc}</span>
                </span>
              </Button>
            );
          })}
        </div>
      </fieldset>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        {submitLabel}
      </Button>
    </form>
  );
}
