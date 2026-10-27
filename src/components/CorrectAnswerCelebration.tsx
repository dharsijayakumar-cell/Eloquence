import { useEffect, useState, type CSSProperties } from "react";

const COLOURS = ["bg-coral", "bg-sky", "bg-lavender", "bg-peach", "bg-gold"];

/** A fresh instance is mounted only by a confirmed correct-answer event. */
export function CorrectAnswerCelebration() {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopForReducedMotion = () => { if (motion.matches) setActive(false); };
    stopForReducedMotion();
    motion.addEventListener("change", stopForReducedMotion);
    const timeout = window.setTimeout(() => setActive(false), 1700);
    return () => {
      window.clearTimeout(timeout);
      motion.removeEventListener("change", stopForReducedMotion);
    };
  }, []);

  if (!active) return null;

  return (
    <div className="quiz-celebration" aria-hidden="true" data-quiz-celebration="">
      {(["left", "right"] as const).map((side) => (
        <div key={side} className={`quiz-confetti-edge quiz-confetti-edge-${side}`}>
          {Array.from({ length: 14 }, (_, i) => (
            <span
              key={i}
              className={`quiz-confetti-piece ${COLOURS[i % COLOURS.length]}`}
              style={{
                "--fan": 0.25 + (i % 5) * 0.17,
                "--rise": `${-28 - (i % 7) * 12}px`,
                "--fall": `${55 + (i % 6) * 15}px`,
                "--spin": `${(i % 2 ? 1 : -1) * (180 + i * 35)}deg`,
                animationDelay: `${(i % 4) * 25}ms`,
              } as CSSProperties}
            />
          ))}
        </div>
      ))}
    </div>
  );
}