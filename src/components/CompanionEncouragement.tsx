import { getCompanion } from "@/lib/companions";
import { useAppState } from "@/lib/store";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "./ui-kit";

export function CompanionEncouragement({ message, prominent = false, popup = false }: { message: string; prominent?: boolean; popup?: boolean }) {
  const { profile } = useAppState();
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (!popup) return;
    const timeout = window.setTimeout(() => setLeaving(true), 4000);
    return () => window.clearTimeout(timeout);
  }, [popup]);
  useEffect(() => {
    if (!leaving) return;
    const timeout = window.setTimeout(() => setVisible(false), 450);
    return () => window.clearTimeout(timeout);
  }, [leaving]);
  if (!profile?.companion || !visible) return null;
  const companion = getCompanion(profile.companion);
  return (
    <div data-companion-popup={popup ? "" : undefined} className={popup ? `companion-popup ${leaving ? "companion-popup-leaving" : ""} pointer-events-none fixed right-4 top-20 z-50 flex w-[calc(100%-2rem)] max-w-sm items-center gap-3 rounded-lg border border-border bg-card p-3 shadow-soft` : prominent ? "mx-auto flex w-full max-w-xs flex-col items-center" : "mt-5 flex items-center gap-3"}>
      <img src={companion.image} alt="Your learning companion" className={prominent ? "float-slow h-44 w-44 object-contain sm:h-48 sm:w-48" : "h-16 w-16 shrink-0 object-contain"} />
      <div className={popup ? "relative min-w-0 flex-1 pr-4 text-sm" : "relative max-w-xs rounded-lg border border-border bg-card px-4 py-3 text-sm shadow-soft"}>
        {!popup && <span aria-hidden="true" className={prominent ? "absolute -top-1.5 left-1/2 h-3 w-3 rotate-45 border-l border-t border-border bg-card" : "absolute -left-1.5 top-6 h-3 w-3 rotate-45 border-b border-l border-border bg-card"} />}
        {popup && <Button variant="ghost" size="sm" aria-label="Dismiss companion message" title="Dismiss companion message" onClick={() => setLeaving(true)} className="pointer-events-auto absolute -right-2 -top-2 h-7 w-7 p-0"><X className="h-3 w-3" /></Button>}
        <p role="status">{message}</p>
      </div>
    </div>
  );
}