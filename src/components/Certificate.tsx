import { Award, Download, Lock, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, ProgressBar } from "@/components/ui-kit";
import { downloadCertificatePdf, newCertificateId, printCertificatePdf } from "@/lib/certificate";
import { TOTAL_LEVELS, completedLevelCount, hasCompletedJourney } from "@/lib/levels";
import { actions, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

/** The certificate's visual design — identical layout for preview and issued versions. */
export function CertificateCard({
  name,
  date,
  id,
  preview,
}: {
  name: string;
  date?: string | undefined;
  id?: string | undefined;
  preview: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-lg border-2 border-gold bg-cert-paper p-1.5 shadow-lift">
      <div className="relative flex min-h-64 sm:aspect-[297/210] flex-col items-center justify-center border border-gold/60 px-4 py-6 text-center text-cert-ink">
        {preview && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 grid place-items-center font-display text-5xl font-semibold uppercase tracking-[0.4em] text-cert-ink/10 -rotate-12 select-none"
          >
            Sample
          </span>
        )}
        <p className="font-display text-xs italic tracking-[0.35em] text-gold sm:text-sm">E L O Q U E N C E</p>
        <p className="mt-2 font-display text-xl sm:text-3xl">Certificate of Completion</p>
        <span aria-hidden className="mt-3 h-px w-24 bg-gold" />
        <p className="mt-4 text-[10px] sm:text-xs">This certifies that</p>
        <p className="mt-1 max-w-full break-words font-display text-lg italic sm:text-2xl">{name}</p>
        <p className="mt-3 max-w-md text-[10px] leading-relaxed sm:text-xs">
          has successfully completed the 15-level ELOQUENCE English-learning journey, covering grammar, vocabulary,
          idioms, comprehension and everyday communication.
        </p>
        {(date || id) && (
          <div className="mt-4 flex w-full items-end justify-between text-[9px] sm:text-[11px]">
            <span>{date ? `Date of completion: ${date}` : ""}</span>
            <span>{id ? `Certificate ID: ${id}` : ""}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/** Dashboard/homepage certificate section: locked preview until all 15 levels are passed. */
export function CertificateSection() {
  const { profile, progress } = useAppState();
  const done = completedLevelCount(progress.completedLevels);
  const unlocked = hasCompletedJourney(progress.completedLevels) && !!profile;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Issue the certificate exactly once, the first time all 15 levels are genuinely complete.
  useEffect(() => {
    if (unlocked && !progress.certificateId) {
      actions.issueCertificate(newCertificateId(), new Date().toISOString());
    }
  }, [unlocked, progress.certificateId]);

  const date = progress.certificateIssuedAt
    ? new Date(progress.certificateIssuedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })
    : undefined;
  const data = { name: profile?.name ?? "", date: date ?? "", id: progress.certificateId ?? "" };

  const run = async (fn: typeof downloadCertificatePdf) => {
    if (!unlocked || !data.id || !data.date || !data.name) return;
    setBusy(true);
    setError("");
    try {
      await fn(data);
    } catch {
      setError("Your certificate could not be opened. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="border-t border-border py-10" aria-labelledby="certificate-heading">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id="certificate-heading" className="flex items-center gap-2 text-2xl font-medium">
            <Award className="h-5 w-5 text-gold" />
            {unlocked ? "Your certificate" : "Certificate preview"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {unlocked
              ? "Congratulations — you completed all 15 levels. Your personalised certificate is ready."
              : "Complete all 15 levels of ELOQUENCE to unlock your personalised e-certificate of completion."}
          </p>
        </div>
        {!unlocked && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
            <Lock className="h-3.5 w-3.5" /> Locked
          </span>
        )}
      </div>

      <div className={cn("mx-auto mt-6 max-w-2xl", !unlocked && "opacity-90")}>
        <CertificateCard
          name={unlocked ? profile?.name ?? "Eloquence Learner" : "Eloquence Learner"}
          date={unlocked ? date : undefined}
          id={unlocked ? progress.certificateId : undefined}
          preview={!unlocked}
        />
      </div>

      {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      {unlocked ? (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={() => run(downloadCertificatePdf)} disabled={busy || !data.id}>
            <Download className="h-4 w-4" /> Download Certificate
          </Button>
          <Button variant="outline" onClick={() => run(printCertificatePdf)} disabled={busy || !data.id}>
            <Printer className="h-4 w-4" /> Print Certificate
          </Button>
        </div>
      ) : (
        <div className="mt-6">
          <ProgressBar value={(done / TOTAL_LEVELS) * 100} />
          <p className="mt-2 text-sm text-muted-foreground">
            {done} of {TOTAL_LEVELS} levels completed · The certificate unlocks only after every level is passed.
          </p>
        </div>
      )}
    </section>
  );
}
