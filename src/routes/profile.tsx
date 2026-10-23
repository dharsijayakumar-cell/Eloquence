import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { AppHeader } from "@/components/AppHeader";
import { ProfileForm } from "@/components/ProfileForm";
import { RequireProfile } from "@/components/RequireProfile";
import { Button } from "@/components/ui-kit";
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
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

        <div className="mt-8 border-t border-border pt-8">
          <ProfileForm
            initial={{ name: profile.name, email: profile.email ?? "", companion: profile.companion, theme, englishLevel: profile.englishLevel, goals: profile.goals ?? [], customGoal: profile.customGoal ?? "", specifics: profile.specifics ?? "" }}
            submitLabel="Save changes"
            onThemePreview={(t) => actions.setTheme(t)}
            onSubmit={(v) => {
              actions.setTheme(v.theme);
              actions.saveProfile({ ...profile, name: v.name, email: v.email || undefined, companion: v.companion, englishLevel: v.englishLevel, goals: v.goals, customGoal: v.goals.includes("other") ? v.customGoal.trim() || undefined : undefined, specifics: v.specifics.trim() || undefined });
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

        <div className="mt-10 border-t border-border pt-8">
          <h2 className="text-xl font-medium">Start over</h2>
          <p className="mt-1 text-sm text-muted-foreground">Remove your profile and progress from this device.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => setConfirmReset(true)}>Reset profile</Button>
            <AlertDialog open={confirmReset} onOpenChange={setConfirmReset}>
              <AlertDialogContent>
                <AlertDialogTitle>Reset your ELOQUENCE journey?</AlertDialogTitle>
                <AlertDialogDescription>This clears your locally saved ELOQUENCE profile, learning progress, XP, badges and theme preference. Other websites and browser data are not affected.</AlertDialogDescription>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => { actions.resetAll(); navigate({ to: "/onboarding" }); }}>Yes, erase everything</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </main>
    </div>
  );
}
