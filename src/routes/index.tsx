import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, MessageCircle, Sparkles } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { btn } from "@/components/ui-kit";
import { COMPANIONS, MASCOT } from "@/lib/companions";
import { LevelJourney } from "@/components/LevelJourney";
import { CertificateSection } from "@/components/Certificate";
import { toneClasses } from "@/lib/levels";
import { useAppState } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ELOQUENCE — Your journey to confident English" },
      { name: "description", content: "Build English fluency through 15 interactive levels of grammar, vocabulary, idioms and everyday English." },
      { property: "og:title", content: "ELOQUENCE — Your journey to confident English" },
      { property: "og:description", content: "Interactive challenges in grammar, vocabulary, idioms and everyday English across 15 levels." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

const PILLARS = [
  { Icon: BookOpen, title: "Grammar", text: "Structures that make you sound natural.", tone: "sky" as const },
  { Icon: Sparkles, title: "Vocabulary", text: "Words chosen for real conversations.", tone: "coral" as const },
  { Icon: MessageCircle, title: "Idioms & everyday English", text: "Expressions native speakers actually use.", tone: "lavender" as const },
];

function Welcome() {
  const { profile, progress } = useAppState();
  const start = profile ? "/dashboard" : "/onboarding";
  const rest = COMPANIONS;

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-[1.5fr_0.5fr] md:py-14">
            <div className="rise-in">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                15 levels · one journey
              </p>
              <h1 className="text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl">
                Your journey to <em className="text-primary">confident</em> English starts here.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Improve step by step through interactive challenges in grammar, vocabulary, idioms and everyday English — with a companion by your side.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to={start} className={btn("primary", "lg")}>
                  {profile ? "Continue Learning" : "Start Learning"}
                </Link>
                <a href="#journey" className={btn("ghost", "lg")}>See the journey</a>
              </div>
            </div>

            <div className="mx-auto grid w-full max-w-64 grid-cols-4 gap-4 md:grid-cols-2">
              {rest.map((c) => <img key={c.id} src={c.image} alt={c.id === "owl" ? MASCOT.name : c.name} width={80} height={80} className="mx-auto h-14 w-14 object-contain md:h-16 md:w-16" />)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-10">
          <div className="grid gap-5 md:grid-cols-3">
            {PILLARS.map(({ Icon, title, text, tone }) => (
              <div key={title} className="border-t border-border py-6">
                <span className={`mb-5 grid h-12 w-12 place-items-center rounded-2xl ${toneClasses[tone].soft} ${toneClasses[tone].text}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="journey" className="bg-muted/30 py-12">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-medium sm:text-4xl">The 15-level journey</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Each level builds on the last — from first words to fluent, nuanced expression. Finish a level to unlock the next and earn XP and badges along the way.
              </p>
            </div>
            <div className="mt-10"><LevelJourney completed={progress.completedLevels} interactive={!!profile} /></div>
            <CertificateSection />
          </div>
        </section>
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        ELOQUENCE · Learn English with confidence
      </footer>
    </div>
  );
}
