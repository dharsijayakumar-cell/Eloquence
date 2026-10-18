import { Moon, Sun } from "lucide-react";
import { actions, useAppState } from "@/lib/store";

export function ThemeToggle() {
  const { theme } = useAppState();
  const night = theme === "night-shade";
  return (
    <button
      type="button"
      onClick={() => actions.setTheme(night ? "warm-light" : "night-shade")}
      className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground transition hover:bg-muted"
      aria-label={night ? "Switch to Warm Light theme" : "Switch to Night Shade theme"}
      title={night ? "Warm Light" : "Night Shade"}
    >
      {night ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
