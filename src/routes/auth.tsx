import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { lovable } from "@/integrations/lovable";
import { AppHeader } from "@/components/AppHeader";
import { Button, btn } from "@/components/ui-kit";
import { useCloudLearning } from "@/components/CloudLearning";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — ELOQUENCE" },
      {
        name: "description",
        content:
          "Sign in to keep your ELOQUENCE proficiency progress, scores and certificates with your account.",
      },
      { property: "og:title", content: "Sign in — ELOQUENCE" },
      {
        property: "og:description",
        content: "Save your English learning progress to your account.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignIn,
});
function SignIn() {
  const { userId } = useCloudLearning();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const signIn = async (provider: "google" | "lovable") => {
    setBusy(true);
    setError("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: `${window.location.origin}/auth`,
      });
      if (result.error) throw result.error;
      if (!result.redirected) await navigate({ to: "/dashboard" });
    } catch {
      setError("Sign-in could not be completed. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-lg px-5 py-16">
        <h1 className="text-4xl font-medium">Your ELOQUENCE account</h1>
        <p className="mt-4 text-muted-foreground">
          Keep your learning progress, scores, badges and certificates when you return.
        </p>
        {userId ? (
          <Link to="/dashboard" className={btn("primary", "lg", "mt-8")}>
            Continue Learning
          </Link>
        ) : (
          <div className="mt-8 grid gap-3">
            <Button
              variant="outline"
              className="google-sign-in"
              disabled={busy}
              onClick={() => void signIn("google")}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              Continue with Google
            </Button>
            <Button variant="outline" disabled={busy} onClick={() => void signIn("lovable")}>
              <LovableMark className="h-[18px] w-[18px]" />
              Continue with Lovable
            </Button>
            <Link to="/dashboard" className={btn("ghost")}>
              Continue on this device
            </Link>
          </div>
        )}
        {error && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}
      </main>
    </div>
  );
}
