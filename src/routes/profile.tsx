import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { AppHeader } from "@/components/AppHeader";
import { ProfileForm } from "@/components/ProfileForm";
import { RequireProfile } from "@/components/RequireProfile";
import { Button } from "@/components/ui-kit";
import { actions, useAppState } from "@/lib/store";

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
        <Link to="/dashboard" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
        <h1 className="text-3xl font-medium sm:text-4xl">Profile & settings</h1>
        <p className="mt-1 text-muted-foreground">Update your details, switch companions or change the theme.</p>

        <div className="surface mt-8 p-6 sm:p-10">
          <ProfileForm
            initial={{ name: profile.name, email: profile.email ?? "", companion: profile.companion, theme }}
            submitLabel="Save changes"
            onThemePreview={(t) => actions.setTheme(t)}
            onSubmit={(v) => {
              actions.setTheme(v.theme);
              actions.saveProfile({ ...profile, name: v.name, email: v.email || undefined, companion: v.companion });
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
          />
          {saved && (
            <p role="status" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
              <Check className="h-4 w-4" /> Changes saved
            </p>
          )}
        </div>

        <div className="surface mt-6 p-6 sm:p-8">
          <h2 className="text-xl font-medium">Start over</h2>
          <p className="mt-1 text-sm text-muted-foreground">Remove your profile and progress from this device.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {confirmReset ? (
              <>
                <Button
                  variant="outline"
                  className="border-destructive text-destructive"
                  onClick={() => {
                    actions.resetAll();
                    navigate({ to: "/" });
                  }}
                >
                  Yes, erase everything
                </Button>
                <Button variant="ghost" onClick={() => setConfirmReset(false)}>Cancel</Button>
              </>
            ) : (
              <Button variant="outline" onClick={() => setConfirmReset(true)}>Reset profile</Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
