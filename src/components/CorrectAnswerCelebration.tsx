import { useEffect, useState, type CSSProperties } from "react";

const COLOURS = ["bg-coral", "bg-sky", "bg-lavender", "bg-peach", "bg-gold", "bg-primary"];
const DURATION = 2000;

function useFeedbackLifetime() {
  const [active, setActive] = useState(true);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const timeout = window.setTimeout(() => setActive(false), DURATION);
    return () => {
      window.clearTimeout(timeout);
      motion.removeEventListener("change", sync);
    };
  }, []);
  return { active, reduced };
}

/** A fresh instance is mounted only by a confirmed correct-answer event. */
export function CorrectAnswerCelebration() {
  const { active, reduced } = useFeedbackLifetime();
  if (!active) return null;

  return (
    <div className="quiz-celebration" aria-hidden="true" data-quiz-celebration="">
      {!reduced && (["left", "right"] as const).map((side) => (
        <div key={side} className={`quiz-confetti-edge quiz-confetti-edge-${side}`} data-confetti="">
          {Array.from({ length: 60 }, (_, i) => (
            <span
              key={i}
              className={`quiz-confetti-piece ${COLOURS[i % COLOURS.length]}`}
              style={{
                "--fan": 0.15 + (i % 9) * 0.11,
                "--rise": `${-80 - (i % 9) * 55}px`,
                "--fall": `${120 + (i % 7) * 80}px`,
                "--spin": `${(i % 2 ? 1 : -1) * (240 + i * 40)}deg`,
                animationDelay: `${(i % 5) * 30}ms`,
              } as CSSProperties}
            />
          ))}
        </div>
      ))}
      <div className="quiz-centre">
        <div className="quiz-centre-ring" />
        <p className="quiz-banner quiz-banner-success">AMAZING! YOU GOT IT RIGHT! 🎉</p>
      </div>
    </div>
  );
}

/** Gentle feedback for an incorrect selection — no confetti. */
export function WrongAnswerFeedback() {
  const { active } = useFeedbackLifetime();
  if (!active) return null;
  return (
    <div className="quiz-celebration" aria-hidden="true" data-quiz-wrong="">
      <div className="quiz-centre">
        <p className="quiz-banner quiz-banner-gentle">
          NOT QUITE — YOU'VE GOT THIS! KEEP GOING! 💪
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className={`quiz-encourage-dot ${i % 2 ? "bg-peach" : "bg-lavender"}`}
              style={{ left: `${10 + i * 16}%`, animationDelay: `${i * 90}ms` }}
            />
          ))}
        </p>
      </div>
    </div>
  );
}
