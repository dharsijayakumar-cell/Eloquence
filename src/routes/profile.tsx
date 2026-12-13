import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { AppHeader } from "@/components/AppHeader";
import { ProfileForm } from "@/components/ProfileForm";
import { RequireProfile } from "@/components/RequireProfile";
import { Button } from "@/components/ui-kit";
import { actions, useAppState } from "@/lib/store";
import { ENGLISH_LEVELS, GOALS, type EnglishLevel } from "@/lib/recommendations";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile & settings — ELOQUENCE" },
      { name: "description", content: "Edit your ELOQUENCE profile, companion and theme." },
      { property: "og:title", content: "Profile & settings — ELOQUENCE" },
      { property: "og:description", content: "Edit your profile, companion and theme." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <RequireProfile>{() => <ProfilePage />}</RequireProfile>,
});

function ProfilePage() {
  const { profile, theme } = useAppState();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  if (!profile) return null;

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-4xl px-5 py-10">
        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
        <h1 className="text-3xl font-medium sm:text-4xl">Profile & settings</h1>
        <p className="mt-1 text-muted-foreground">
          Update your details, switch companions or change the theme.
        </p>

        <div className="surface mt-8 p-6 sm:p-10">
          <ProfileForm
            initial={{
              name: profile.name,
              email: profile.email ?? "",
              companion: profile.companion,
              theme,
            }}
            submitLabel="Save changes"
            onThemePreview={(t) => actions.setTheme(t)}
            onSubmit={(v) => {
              actions.setTheme(v.theme);
              actions.saveProfile({
                ...profile,
                name: v.name,
                email: v.email || undefined,
                companion: v.companion,
              });
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
          />
          {saved && (
            <p
              role="status"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              <Check className="h-4 w-4" /> Changes saved
            </p>
          )}
        </div>

        <LearningPrefs />

        <div className="surface mt-6 p-6 sm:p-8">
          <h2 className="text-xl font-medium">Start over</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Remove your profile and progress from this device.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {confirmReset ? (
              <>
                <Button
                  variant="outline"
                  className="border-destructive text-destructive"
                  onClick={() => {
                    actions.resetAll();
                    navigate({ to: "/onboarding" });
                  }}
                >
                  Yes, erase everything
                </Button>
                <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button variant="outline" onClick={() => setConfirmReset(true)}>
                Reset profile
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function LearningPrefs() {
  const { profile } = useAppState();
  const [level, setLevel] = useState<EnglishLevel | undefined>(profile?.englishLevel);
  const [goals, setGoals] = useState<string[]>(profile?.goals ?? []);
  const [custom, setCustom] = useState(profile?.customGoal ?? "");
  const [saved, setSaved] = useState(false);
  if (!profile) return null;
  const toggle = (id: string) =>
    setGoals((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]));

  return (
    <div className="surface mt-6 p-6 sm:p-8">
      <h2 className="text-xl font-medium">English level and goals</h2>
      <fieldset className="mt-4">
        <legend className="mb-2 text-sm font-semibold">Your English level</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {ENGLISH_LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={level === l.id}
              onClick={() => setLevel(l.id)}
              className={cn(
                "rounded-xl border p-3 text-left text-sm transition",
                level === l.id
                  ? "border-primary bg-primary-soft"
                  : "border-border bg-card hover:bg-muted",
              )}
            >
              <span className="font-semibold">{l.label}</span>
              <span className="block text-muted-foreground">{l.blurb}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6">
        <legend className="mb-2 text-sm font-semibold">Your goals (optional)</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {GOALS.map((g) => (
            <label
              key={g.id}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-3 text-sm hover:bg-muted"
            >
              <input
                type="checkbox"
                checked={goals.includes(g.id)}
                onChange={() => toggle(g.id)}
                className="h-4 w-4 accent-primary"
              />
              {g.label}
            </label>
          ))}
        </div>
        {goals.includes("other") && (
          <input
            aria-label="Your own goal"
            value={custom}
            maxLength={120}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="Describe your goal"
            className="mt-3 h-12 w-full rounded-xl border border-input bg-background px-4 text-foreground placeholder:text-muted-foreground/70 outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
          />
        )}
      </fieldset>
      <div className="mt-6 flex items-center gap-4">
        <Button
          onClick={() => {
            actions.saveProfile({
              ...profile,
              englishLevel: level,
              goals,
              customGoal: goals.includes("other") && custom.trim() ? custom.trim() : undefined,
            });
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
          }}
        >
          Save level and goals
        </Button>
        {saved && (
          <p
            role="status"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            <Check className="h-4 w-4" /> Saved
          </p>
        )}
      </div>
    </div>
  );
}
