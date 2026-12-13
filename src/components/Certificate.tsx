import { Award, Download, Lock, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, ProgressBar } from "@/components/ui-kit";
import { downloadCertificatePdf, newCertificateId, printCertificatePdf } from "@/lib/certificate";
import { TOTAL_LEVELS } from "@/lib/levels";
import { actions, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

/** The certificate's visual design — identical layout for preview and issued versions. */
export function CertificateCard({
  name,
  date,
  id,
  preview,
  pathLabel,
}: {
  name: string;
  date?: string | undefined;
  id?: string | undefined;
  preview: boolean;
  pathLabel?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-md bg-cert-ink p-1.5 shadow-lift sm:p-2">
      <div className="relative border-2 border-gold bg-cert-paper p-1 sm:p-1.5">
        <div className="relative flex aspect-[297/210] flex-col items-center justify-between border border-gold/50 px-4 py-[4%] text-center text-cert-ink sm:px-10">
          {(["left-1 top-1", "right-1 top-1", "left-1 bottom-1", "right-1 bottom-1"] as const).map(
            (c) => (
              <span key={c} aria-hidden className={`absolute ${c} h-2 w-2 rotate-45 bg-gold`} />
            ),
          )}
          {preview && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 grid place-items-center font-display text-5xl font-semibold uppercase tracking-[0.4em] text-cert-ink/10 -rotate-12 select-none"
            >
              Sample
            </span>
          )}
          <div className="flex flex-col items-center">
            <p className="text-[8px] font-bold tracking-[0.45em] text-gold sm:text-xs">ELOQUENCE</p>
            <p className="mt-1 font-display text-sm font-medium tracking-[0.12em] sm:mt-2 sm:text-3xl">
              CERTIFICATE OF COMPLETION
            </p>
            <span aria-hidden className="mt-1.5 flex items-center gap-1.5 sm:mt-3">
              <span className="h-px w-8 bg-gold sm:w-16" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <span className="h-px w-8 bg-gold sm:w-16" />
            </span>
          </div>
          <div className="flex flex-col items-center">
            <p className="font-display text-[9px] italic opacity-75 sm:text-sm">
              This certificate is proudly presented to
            </p>
            <p className="mt-0.5 border-b border-gold/70 px-6 pb-0.5 font-display text-base font-semibold italic sm:mt-1 sm:px-12 sm:text-4xl">
              {name}
            </p>
            {pathLabel && (
              <p className="mt-1 font-display text-[9px] font-semibold sm:text-base">
                {pathLabel} English Learning Path
              </p>
            )}
            <p className="mt-1.5 max-w-md text-[8px] leading-relaxed opacity-75 sm:mt-3 sm:text-xs">
              For successfully completing all 15 levels of ELOQUENCE and demonstrating dedication to
              improving English language skills.
            </p>
          </div>
          <div className="grid w-full grid-cols-3 items-end text-[7px] sm:text-[10px]">
            <div className="flex flex-col items-center">
              <span className="font-display text-[10px] italic sm:text-lg">Eloquence</span>
              <span className="w-full max-w-[9rem] border-t border-cert-ink/50 pt-0.5 font-bold tracking-wider opacity-75">
                ELOQUENCE LEARNING TEAM
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span
                aria-hidden
                className="grid h-5 w-5 place-items-center rounded-full bg-gold font-display text-[9px] font-bold text-cert-paper ring-1 ring-gold ring-offset-1 ring-offset-cert-paper sm:h-10 sm:w-10 sm:text-base"
              >
                E
              </span>
              <span className="mt-0.5 font-display font-bold tracking-[0.2em] sm:mt-1 sm:text-sm">
                ELOQUENCE
              </span>
              <span className="font-display italic text-gold">
                Empowering Voices, One Word at a Time.
              </span>
              {id && <span className="mt-0.5 opacity-60">Certificate ID: {id}</span>}
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-[9px] sm:text-base">
                {date ?? (preview ? "On completion" : "")}
              </span>
              <span className="w-full max-w-[9rem] border-t border-cert-ink/50 pt-0.5 font-bold tracking-wider opacity-75">
                DATE OF ISSUE
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Dashboard/homepage certificate section: locked preview until all 15 levels are passed. */
export function CertificateSection() {
  const { profile, progress } = useAppState();
  const done = progress.completedLevels.length;
  const unlocked = done >= TOTAL_LEVELS && !!profile;
  const [busy, setBusy] = useState(false);

  // Issue the certificate exactly once, the first time all 15 levels are genuinely complete.
  useEffect(() => {
    if (unlocked && !progress.certificateId) {
      actions.issueCertificate(newCertificateId(), new Date().toISOString());
    }
  }, [unlocked, progress.certificateId]);

  const date = progress.certificateIssuedAt
    ? new Date(progress.certificateIssuedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : undefined;
  const data = { name: profile?.name ?? "", date: date ?? "", id: progress.certificateId ?? "" };

  const run = async (fn: typeof downloadCertificatePdf) => {
    setBusy(true);
    try {
      await fn(data);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="surface p-6 sm:p-8" aria-labelledby="certificate-heading">
      <div className="flex items-start justify-between gap-4">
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
          name={unlocked ? (profile?.name ?? "Eloquence Learner") : "Eloquence Learner"}
          date={unlocked ? date : undefined}
          id={unlocked ? progress.certificateId : undefined}
          preview={!unlocked}
        />
      </div>

      {unlocked ? (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={() => run(downloadCertificatePdf)} disabled={busy}>
            <Download className="h-4 w-4" /> Download Certificate
          </Button>
          <Button variant="outline" onClick={() => run(printCertificatePdf)} disabled={busy}>
            <Printer className="h-4 w-4" /> Print Certificate
          </Button>
        </div>
      ) : (
        <div className="mt-6">
          <ProgressBar value={(done / TOTAL_LEVELS) * 100} />
          <p className="mt-2 text-sm text-muted-foreground">
            {done} of {TOTAL_LEVELS} levels completed · The certificate unlocks only after every
            level is passed.
          </p>
        </div>
      )}
    </section>
  );
}
