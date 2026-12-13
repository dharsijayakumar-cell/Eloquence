import { useState, type FormEvent } from "react";
import { Check, Moon, Sun } from "lucide-react";
import { COMPANIONS, type CompanionId } from "@/lib/companions";
import type { ThemeName } from "@/lib/store";
import { validateProfile } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { Button } from "./ui-kit";

export interface ProfileFormValues {
  name: string;
  email: string;
  companion: CompanionId;
  theme: ThemeName;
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
          {errors.name && (
            <p id="name-err" className="mt-2 text-sm text-destructive">
              {errors.name}
            </p>
          )}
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
          {errors.email && (
            <p id="email-err" className="mt-2 text-sm text-destructive">
              {errors.email}
            </p>
          )}
        </div>
      </section>

      <fieldset>
        <legend className="mb-1 text-sm font-semibold">Choose your companion</legend>
        <p className="mb-4 text-sm text-muted-foreground">
          They'll cheer you on through every level.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COMPANIONS.map((c) => {
            const active = values.companion === c.id;
            return (
              <button
                type="button"
                key={c.id}
                onClick={() => set("companion", c.id)}
                aria-pressed={active}
                className={cn(
                  "group relative flex flex-col items-center rounded-2xl border bg-card p-3 pb-4 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lift",
                  active ? "border-primary ring-2 ring-primary/40 shadow-lift" : "border-border",
                )}
              >
                {active && (
                  <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
                <span
                  className={cn(
                    "mb-2 grid aspect-square w-full place-items-center rounded-xl transition",
                    active ? "bg-primary-soft" : "bg-cream",
                  )}
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    width={816}
                    height={816}
                    className="h-[85%] w-[85%] object-contain transition group-hover:scale-105"
                  />
                </span>
                <span className="font-display text-base font-semibold">{c.name}</span>
                <span className="text-xs text-muted-foreground">{c.trait}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-4 text-sm font-semibold">Pick a theme</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              { id: "warm-light", label: "Warm Light", desc: "Soft cream and sage", Icon: Sun },
              { id: "night-shade", label: "Night Shade", desc: "Gentle on the eyes", Icon: Moon },
            ] as const
          ).map(({ id, label, desc, Icon }) => {
            const active = values.theme === id;
            return (
              <button
                type="button"
                key={id}
                aria-pressed={active}
                onClick={() => {
                  set("theme", id);
                  onThemePreview?.(id);
                }}
                className={cn(
                  "flex items-center gap-4 rounded-2xl border bg-card p-4 text-left transition hover:shadow-soft",
                  active ? "border-primary ring-2 ring-primary/40" : "border-border",
                )}
              >
                <span
                  className={cn(
                    "grid h-12 w-12 place-items-center rounded-xl",
                    id === "warm-light"
                      ? "bg-coral-soft text-coral"
                      : "bg-lavender-soft text-lavender",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold">{label}</span>
                  <span className="text-sm text-muted-foreground">{desc}</span>
                </span>
              </button>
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
