import { Award, Download, Eye, Lock, Printer } from "lucide-react";
import { useState } from "react";
import { CertificateCard } from "./Certificate";
import { Button } from "./ui-kit";
import { downloadCertificatePdf, printCertificatePdf } from "@/lib/certificate";
import { PATHS, type PathId } from "@/lib/paths";
import { isPathComplete, remainingPathLevels } from "@/lib/path-certificates";
import { useAppState } from "@/lib/store";

export function PathCertificates({ initialPath }: { initialPath?: PathId | undefined }) {
  const { profile, paths } = useAppState();
  const [selected, setSelected] = useState<PathId | undefined>(initialPath);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const path = PATHS.find((item) => item.id === selected);
  const progress = selected ? paths[selected] : undefined;
  const certificate = isPathComplete(progress) ? progress?.certificate : undefined;
  const date = certificate
    ? new Date(certificate.completedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
  const run = async (print: boolean) => {
    if (!certificate || !profile || !path) return;
    setBusy(true);
    setError(null);
    try {
      const data = { name: profile.name, date, id: certificate.id, pathLabel: path.label };
      await (print ? printCertificatePdf(data) : downloadCertificatePdf(data));
    } catch {
      setError("Your certificate could not be opened. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <section aria-label="Certificates" className="space-y-5">
      <h2 className="flex items-center gap-2 text-2xl font-medium">
        <Award className="h-5 w-5 text-gold" />
        Certificates
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PATHS.map((item) => {
          const record = paths[item.id];
          const earned = isPathComplete(record);
          const issued = earned ? record?.certificate : undefined;
          const remaining = remainingPathLevels(record);
          return (
            <article key={item.id} aria-label={`${item.label} Certificate`} className="surface p-5">
              {earned ? (
                <Award className="h-7 w-7 text-gold" />
              ) : (
                <Lock className="h-6 w-6 text-muted-foreground" />
              )}
              <h3 className="mt-3 text-xl font-medium">{item.label}</h3>
              <p className="mt-2 text-sm font-semibold">{earned ? "Earned" : "Locked"}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {issued
                  ? new Date(issued.completedAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : earned
                    ? "Completion date unavailable in saved records"
                    : `${remaining} ${remaining === 1 ? "level" : "levels"} remaining`}
              </p>
              {issued && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setSelected(item.id)}
                >
                  <Eye className="h-4 w-4" />
                  View certificate
                </Button>
              )}
            </article>
          );
        })}
      </div>
      {certificate && path && profile && (
        <div
          aria-label={`${path.label} certificate preview`}
          className="border-t border-border pt-6"
        >
          <div className="mx-auto max-w-3xl">
            <CertificateCard
              name={profile.name}
              pathLabel={path.label}
              date={date}
              id={certificate.id}
              preview={false}
            />
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button disabled={busy} onClick={() => void run(false)}>
              <Download className="h-4 w-4" />
              Download {path.label} Certificate
            </Button>
            <Button variant="outline" disabled={busy} onClick={() => void run(true)}>
              <Printer className="h-4 w-4" />
              Print Certificate
            </Button>
          </div>
          {error && (
            <p role="alert" className="mt-3 text-center text-sm text-destructive">
              {error}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
