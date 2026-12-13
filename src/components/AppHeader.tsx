import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { getCompanion } from "@/lib/companions";
import { useAppState } from "@/lib/store";
import { useState } from "react";
import { LogOut, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useCloudLearning } from "./CloudLearning";
import { Logo, Button, btn } from "./ui-kit";
import { ThemeToggle } from "./ThemeToggle";

export function AppHeader() {
  const { profile } = useAppState();
  const cloud = useCloudLearning();
  const navigate = useNavigate();
  const router = useRouter();
  const [error, setError] = useState("");
  const signOut = async () => {
    try {
      await cloud.flush();
      await router.options.context?.queryClient.cancelQueries();
      router.options.context?.queryClient.clear();
      const result = await supabase.auth.signOut();
      if (result.error) throw result.error;
      await navigate({ to: "/auth", replace: true });
    } catch {
      setError("Save failed. Please retry before signing out.");
    }
  };
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="flex items-center gap-2">
          {profile && (
            <Link
              to="/dashboard"
              className="hidden rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground sm:inline-flex"
              activeProps={{ className: "text-foreground bg-muted" }}
            >
              Dashboard
            </Link>
          )}
          {cloud.userId ? (
            <>
              <span role="status" className="hidden text-xs text-muted-foreground sm:inline">
                {cloud.status === "saving"
                  ? "Saving…"
                  : cloud.status === "error"
                    ? "Not saved to account"
                    : "Saved to account"}
              </span>
              {cloud.status === "error" && (
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Retry saving progress"
                  onClick={() => void cloud.retry().catch(() => {})}
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                aria-label="Sign out"
                title="Sign out"
                onClick={() => void signOut()}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Link to="/auth" className={btn("ghost", "sm", "whitespace-nowrap px-2 sm:px-4")}>
              Sign in
            </Link>
          )}
          <ThemeToggle />
          {profile && (
            <Link
              to="/profile"
              className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-card p-1 text-sm font-medium transition hover:bg-muted sm:pr-3"
              aria-label="Profile and settings"
            >
              <img
                src={getCompanion(profile.companion).image}
                alt=""
                className="h-8 w-8 rounded-full bg-primary-soft object-contain"
              />
              <span className="hidden max-w-24 truncate sm:inline">{profile.name}</span>
            </Link>
          )}
        </nav>
      </div>
      {error && (
        <p role="alert" className="px-5 pb-2 text-center text-sm text-destructive">
          {error}
        </p>
      )}
    </header>
  );
}
