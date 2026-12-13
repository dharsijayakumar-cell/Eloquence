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
      {!reduced &&
        (["left", "right"] as const).map((side) => (
          <div
            key={side}
            className={`quiz-confetti-edge quiz-confetti-edge-${side}`}
            data-confetti=""
          >
            {Array.from({ length: 26 }, (_, i) => (
              <span
                key={i}
                className={`quiz-confetti-piece ${COLOURS[i % COLOURS.length]}`}
                style={
                  {
                    "--fan": 0.2 + (i % 9) * 0.09,
                    "--rise": `${-40 - (i % 6) * 22}px`,
                    "--fall": `${180 + (i % 7) * 50}px`,
                    "--spin": `${(i % 2 ? 1 : -1) * (240 + i * 40)}deg`,
                    animationDelay: `${(i % 5) * 30}ms`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        ))}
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
          NOT QUITE! TRY AGAIN! 💪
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
