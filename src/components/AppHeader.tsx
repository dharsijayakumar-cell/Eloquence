import { Link } from "@tanstack/react-router";
import { getCompanion } from "@/lib/companions";
import { useAppState } from "@/lib/store";
import { Logo } from "./ui-kit";
import { ThemeToggle } from "./ThemeToggle";

export function AppHeader() {
  const { profile } = useAppState();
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
          <ThemeToggle />
          {profile && (
            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 text-sm font-medium transition hover:bg-muted"
              aria-label="Profile and settings"
            >
              {profile.companion ? <img src={getCompanion(profile.companion).image} alt="" className="h-8 w-8 rounded-full bg-primary-soft object-contain" /> : <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-soft text-primary">{profile.name.charAt(0).toUpperCase()}</span>}
              <span className="max-w-24 truncate">{profile.name}</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
