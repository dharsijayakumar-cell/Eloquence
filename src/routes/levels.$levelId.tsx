import { createFileRoute, redirect } from "@tanstack/react-router";

/** Legacy URLs no longer run the retired journey. Historical records stay preserved. */
export const Route = createFileRoute("/levels/$levelId")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Proficiency paths — ELOQUENCE" },
      {
        name: "description",
        content: "Continue your ELOQUENCE proficiency path from your dashboard.",
      },
      { property: "og:title", content: "Proficiency paths — ELOQUENCE" },
      { property: "og:description", content: "Continue your English learning proficiency path." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});
