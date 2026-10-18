import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BookOpen, MessageCircle, Sparkles } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { btn } from "@/components/ui-kit";
import { COMPANIONS } from "@/lib/companions";
import { LEVELS, toneClasses } from "@/lib/levels";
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
  { Icon: BookOpen, title: "Grammar", text: "Structures that make you sound natural.", tone: "primary" as const },
  { Icon: Sparkles, title: "Vocabulary", text: "Words chosen for real conversations.", tone: "coral" as const },
  { Icon: MessageCircle, title: "Idioms & everyday English", text: "Expressions native speakers actually use.", tone: "lavender" as const },
];

function Welcome() {
  const { profile } = useAppState();
  const start = profile ? "/dashboard" : "/onboarding";
  const owl = COMPANIONS[0]!;
  const rest = COMPANIONS.slice(1);

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main>
        <section className="relative overflow-hidden bg-hero">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_1fr] md:py-24">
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

            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-6 rounded-full bg-card/60 shadow-lift" />
              <img src={owl.image} alt="Quill the Owl, the ELOQUENCE mascot" width={816} height={816} className="float-slow absolute inset-[14%] h-[72%] w-[72%] object-contain drop-shadow-xl" />
              {rest.map((c, i) => {
                const angle = (i / rest.length) * Math.PI * 2 - Math.PI / 2;
                const x = 50 + Math.cos(angle) * 46;
                const y = 50 + Math.sin(angle) * 46;
                return (
                  <img
                    key={c.id}
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="float-slow absolute h-[20%] w-[20%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-card object-contain p-1.5 shadow-soft"
                    style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.4}s` }}
                  />
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-5 md:grid-cols-3">
            {PILLARS.map(({ Icon, title, text, tone }) => (
              <div key={title} className="surface p-7 transition hover:-translate-y-1 hover:shadow-lift">
                <span className={`mb-5 grid h-12 w-12 place-items-center rounded-2xl ${toneClasses[tone].soft} ${toneClasses[tone].text}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="journey" className="bg-cream py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-medium sm:text-4xl">The 15-level journey</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Each level builds on the last — from first words to fluent, nuanced expression. Finish a level to unlock the next and earn XP and badges along the way.
              </p>
            </div>
            <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {LEVELS.map((l) => (
                <li key={l.id} className="rounded-2xl border border-border bg-card p-4">
                  <span className={`font-display text-2xl italic ${toneClasses[l.tone].text}`}>{String(l.id).padStart(2, "0")}</span>
                  <p className="mt-1 font-semibold leading-tight">{l.title}</p>
                  <p className="text-xs text-muted-foreground">{l.focus}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 flex flex-col items-start gap-6 rounded-3xl bg-gradient-primary p-8 text-primary-foreground shadow-lift sm:flex-row sm:items-center sm:p-10">
              <Award className="h-12 w-12 shrink-0" />
              <p className="flex-1 font-display text-xl leading-snug sm:text-2xl">
                Complete all 15 levels of ELOQUENCE to unlock your personalised e-certificate of completion.
              </p>
              <Link to={start} className={btn("outline", "lg", "shrink-0")}>
                {profile ? "Continue Learning" : "Start Learning"}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        ELOQUENCE · Learn English with confidence
      </footer>
    </div>
  );
}
