import { getCompanion } from "@/lib/companions";
import { useAppState } from "@/lib/store";

export function CompanionEncouragement({ message, prominent = false }: { message: string; prominent?: boolean }) {
  const { profile } = useAppState();
  if (!profile?.companion) return null;
  const companion = getCompanion(profile.companion);
  return (
    <div className={prominent ? "mx-auto flex w-full max-w-xs flex-col items-center" : "mt-5 flex items-center gap-3"}>
      <img src={companion.image} alt={`Your companion: ${companion.name}`} className={prominent ? "float-slow h-44 w-44 object-contain sm:h-48 sm:w-48" : "h-16 w-16 shrink-0 object-contain"} />
      <div className="relative max-w-xs rounded-lg border border-border bg-card px-4 py-3 text-sm shadow-soft">
        <span aria-hidden="true" className={prominent ? "absolute -top-1.5 left-1/2 h-3 w-3 rotate-45 border-l border-t border-border bg-card" : "absolute -left-1.5 top-6 h-3 w-3 rotate-45 border-b border-l border-border bg-card"} />
        <p className="mb-1 text-xs font-semibold text-muted-foreground">{companion.name}</p>
        <p role="status">{message}</p>
      </div>
    </div>
  );
}