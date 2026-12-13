import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { PathCertificates } from "@/components/PathCertificates";
import { RequireProfile } from "@/components/RequireProfile";
import { isPathId, type PathId } from "@/lib/paths";

export const Route = createFileRoute("/certificates")({
  validateSearch: (search: Record<string, unknown>): { path?: PathId } =>
    isPathId(search["path"]) ? { path: search["path"] } : {},
  head: () => ({
    meta: [
      { title: "Your proficiency certificates — ELOQUENCE" },
      {
        name: "description",
        content: "View and download your earned ELOQUENCE English proficiency certificates.",
      },
      { property: "og:title", content: "Your proficiency certificates — ELOQUENCE" },
      {
        property: "og:description",
        content:
          "Celebrate completion of your Beginner, Elementary, Intermediate and Advanced English paths.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CertificatesPage,
});

function CertificatesPage() {
  const { path } = Route.useSearch();
  return (
    <RequireProfile>
      {() => (
        <div className="min-h-screen">
          <AppHeader />
          <main className="mx-auto max-w-6xl px-5 py-10">
            <Link
              to="/dashboard"
              className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to dashboard
            </Link>
            <PathCertificates initialPath={path} />
          </main>
        </div>
      )}
    </RequireProfile>
  );
}
