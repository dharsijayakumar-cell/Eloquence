import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { AppHeader } from "@/components/AppHeader";
import { ProfileForm } from "@/components/ProfileForm";
import { MASCOT } from "@/lib/companions";
import { actions, useAppState, useHydrated } from "@/lib/store";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Get started — ELOQUENCE" },
      { name: "description", content: "Create your ELOQUENCE learner profile and choose your animal companion." },
      { property: "og:title", content: "Get started — ELOQUENCE" },
      { property: "og:description", content: "Create your learner profile and choose a companion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Onboarding,
});

function Onboarding() {
  const { profile, theme } = useAppState();
  const hydrated = useHydrated();
  const navigate = useNavigate();

  useEffect(() => {
    if (hydrated && profile) navigate({ to: "/dashboard", replace: true });
  }, [hydrated, profile, navigate]);

  if (!hydrated || profile) return <div className="min-h-screen" />;

  return (
    <div className="min-h-screen bg-hero">
      <AppHeader />
      <main className="mx-auto max-w-4xl px-5 py-12">
        <div className="rise-in mb-8 flex items-center gap-5">
          <img src={MASCOT.image} alt={MASCOT.name} className="float-slow h-24 w-24 object-contain" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Welcome to ELOQUENCE</p>
            <h1 className="mt-1 text-3xl font-medium sm:text-4xl">Let's set up your journey</h1>
            <p className="mt-1 text-muted-foreground">I'm Quill. Tell me a little about you.</p>
          </div>
        </div>
        <div className="surface rise-in p-6 sm:p-10">
          <ProfileForm
            initial={{ name: "", email: "", companion: "owl", theme }}
            submitLabel="Begin My Journey"
            onThemePreview={(t) => actions.setTheme(t)}
            onSubmit={(v) => {
              actions.setTheme(v.theme);
              actions.saveProfile({ name: v.name, email: v.email || undefined, companion: v.companion });
              navigate({ to: "/dashboard" });
            }}
          />
        </div>
      </main>
    </div>
  );
}
