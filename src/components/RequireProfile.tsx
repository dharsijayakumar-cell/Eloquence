import { useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useAppState, useHydrated, type Profile } from "@/lib/store";

/** Renders children only for learners who finished onboarding; otherwise redirects. */
export function RequireProfile({ children }: { children: (profile: Profile) => ReactNode }) {
  const { profile } = useAppState();
  const hydrated = useHydrated();
  const navigate = useNavigate();
  useEffect(() => {
    if (hydrated && !profile) navigate({ to: "/onboarding", replace: true });
  }, [hydrated, profile, navigate]);
  if (!hydrated || !profile) return <div className="min-h-screen" />;
  return <>{children(profile)}</>;
}
