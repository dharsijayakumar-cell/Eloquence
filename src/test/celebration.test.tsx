import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LEVELS } from "@/lib/levels";
import { QUIZZES } from "@/lib/quizzes";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: { component: () => React.ReactNode }) => ({
    options,
    useParams: () => ({ levelId: "1" }),
  }),
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));
vi.mock("@/components/AppHeader", () => ({ AppHeader: () => null }));
vi.mock("@/components/RequireProfile", () => ({
  RequireProfile: ({ children }: { children: () => React.ReactNode }) => children(),
}));
vi.mock("@/lib/store", () => ({
  useAppState: () => ({
    profile: { companion: "owl" },
    progress: { completedLevels: [] },
    learning: { answers: {}, categories: {}, currentStreak: 0, highestStreak: 0, streakBadges: [] },
  }),
  actions: { completeLevel: vi.fn(), recordQuizAnswer: vi.fn(), saveQuizSession: vi.fn() },
}));

import { QuizRunner } from "@/components/QuizRunner";
import { CorrectAnswerCelebration } from "@/components/CorrectAnswerCelebration";
import { CompanionEncouragement } from "@/components/CompanionEncouragement";
import { actions } from "@/lib/store";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

function QuizPage() {
  const quiz = QUIZZES[1];
  const level = LEVELS[0];
  if (!quiz || !level) throw new Error("Missing quiz fixture");
  return <QuizRunner quiz={quiz} level={level} alreadyCompleted={false} />;
}
function quizPage() {
  return render(<QuizPage />);
}

describe("correct-answer celebration", () => {
  it("automatically dismisses companion messages after a few seconds", () => {
    vi.useFakeTimers();
    const page = render(<CompanionEncouragement popup message="Keep going!" />);
    act(() => vi.advanceTimersByTime(3999));
    expect(page.getByRole("status")).toHaveTextContent("Keep going!");
    act(() => vi.advanceTimersByTime(1));
    act(() => vi.advanceTimersByTime(450));
    expect(page.queryByRole("status")).toBeNull();
  });
  it("bursts once for a correct selection, not re-renders or repeated clicks", () => {
    const page = quizPage();
    const quiz = QUIZZES[1];
    const question = quiz?.questions[0];
    if (!question) throw new Error("Missing question");
    const answerName = question.options[question.answer];
    if (answerName === undefined) throw new Error("Missing answer");
    const answer = page.getByRole("button", { name: answerName });
    fireEvent.click(answer);
    const burst = page.container.querySelector("[data-quiz-celebration]");
    expect(burst).not.toBeNull();
    fireEvent.click(answer);
    expect(page.container.querySelector("[data-quiz-celebration]")).toBe(burst);
    page.rerender(<QuizPage />);
    expect(page.container.querySelector("[data-quiz-celebration]")).toBe(burst);
    expect(actions.recordQuizAnswer).toHaveBeenCalledTimes(1);
    expect(actions.recordQuizAnswer).toHaveBeenCalledWith(
      1,
      1,
      true,
      expect.objectContaining({ i: 0, picked: question.answer }),
    );
  });

  it("does not celebrate mistakes, but celebrates a corrected answer on retry", () => {
    const page = quizPage();
    const quiz = QUIZZES[1];
    if (!quiz) throw new Error("Missing quiz");
    for (const question of quiz.questions) {
      const wrongAnswer = question.options[(question.answer + 1) % question.options.length];
      if (wrongAnswer === undefined) throw new Error("Missing incorrect option");
      fireEvent.click(page.getByRole("button", { name: wrongAnswer }));
      expect(page.container.querySelector("[data-quiz-celebration]")).toBeNull();
      fireEvent.click(page.getByRole("button", { name: /Next question|See results/ }));
    }
    fireEvent.click(page.getByRole("button", { name: "Retry missed questions" }));
    const question = quiz.questions[0];
    if (!question) throw new Error("Missing question");
    const answerName = question.options[question.answer];
    if (answerName === undefined) throw new Error("Missing answer");
    fireEvent.click(page.getByRole("button", { name: answerName }));
    expect(page.container.querySelector("[data-quiz-celebration]")).not.toBeNull();
    fireEvent.click(page.getByRole("button", { name: "Next question" }));
    expect(page.getByText("Question 2 of 10")).toBeInTheDocument();
  });

  it("removes particles within two seconds", () => {
    vi.useFakeTimers();
    const page = render(<CorrectAnswerCelebration />);
    expect(page.container.querySelector("[data-quiz-celebration]")).not.toBeNull();
    act(() => vi.advanceTimersByTime(2000));
    expect(page.container.querySelector("[data-quiz-celebration]")).toBeNull();
  });

  it("omits confetti when reduced motion is requested", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList);
    const page = render(<CorrectAnswerCelebration />);
    expect(page.container.querySelector("[data-confetti]")).toBeNull();
    expect(page.queryByText(/AMAZING/)).toBeNull();
  });

  it("shows gentle feedback, not confetti, for a wrong answer", () => {
    const page = quizPage();
    const q = QUIZZES[1]?.questions[0];
    if (!q) throw new Error("Missing question");
    const wrong = q.options[(q.answer + 1) % q.options.length];
    if (!wrong) throw new Error("Missing option");
    fireEvent.click(page.getByRole("button", { name: wrong }));
    expect(page.getByRole("status")).toHaveTextContent(
      "Don't worry! Every mistake helps you learn.",
    );
    expect(page.container.querySelector("[data-confetti]")).toBeNull();
  });
});
