import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary:
    "bg-gradient-primary text-primary-foreground shadow-lift hover:-translate-y-0.5 hover:brightness-105",
  soft: "bg-primary-soft text-foreground hover:bg-accent",
  outline: "border border-border bg-card text-foreground hover:bg-muted",
  ghost: "text-foreground hover:bg-muted",
};
const sizes = { sm: "h-9 px-4 text-sm", md: "h-11 px-6 text-sm", lg: "h-14 px-8 text-base" };

export type BtnVariant = keyof typeof variants;
export type BtnSize = keyof typeof sizes;

export function btn(variant: BtnVariant = "primary", size: BtnSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: BtnVariant; size?: BtnSize }) {
  return <button className={btn(variant, size, className)} {...props} />;
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("surface p-6", className)}>{children}</div>;
}

export function Logo() {
  return (
    <Link to="/" className="group inline-flex items-center gap-2" aria-label="ELOQUENCE home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary font-display text-lg italic text-primary-foreground shadow-soft">
        E
      </span>
      <span className="font-display text-sm font-semibold tracking-[0.12em] sm:text-xl sm:tracking-[0.18em]">
        ELOQUENCE
      </span>
    </Link>
  );
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn("h-2.5 w-full overflow-hidden rounded-full bg-muted", className)}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-gradient-primary transition-all duration-700"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
