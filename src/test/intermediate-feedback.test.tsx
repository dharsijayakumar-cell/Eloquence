import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { QuizRunner } from "@/components/QuizRunner";
import { getPathQuiz, PATH_LEVELS } from "@/lib/paths";
import { newQuizSession, type QuizSession } from "@/lib/quiz-session";
import type { Question } from "@/lib/quizzes";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));

let savedSession: QuizSession;
vi.mock("@/lib/store", () => ({
  useAppState: () => ({
    paths: {
      intermediate: {
        learning: {
          answers: {},
          categories: {},
          currentStreak: 0,
          highestStreak: 0,
          streakBadges: [],
        },
        sessions: { 1: savedSession },
      },
    },
  }),
  actions: {
    recordPathAnswer: vi.fn(),
    savePathSession: vi.fn(),
  },
}));

const quiz = getPathQuiz("intermediate", 1)!;
const level = PATH_LEVELS.intermediate[0]!;

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

function renderAt(questionIndex: number) {
  savedSession = {
    ...newQuizSession(quiz),
    queue: [
      questionIndex,
      ...quiz.questions.map((_, index) => index).filter((index) => index !== questionIndex),
    ],
  };
  return render(
    <QuizRunner quiz={quiz} level={level} alreadyCompleted={false} pathId="intermediate" />,
  );
}

describe("Intermediate answer feedback", () => {
  it("reveals the correct answer and its exact explanation only after a correct selection", () => {
    const question = quiz.questions[0] as Question;
    const page = renderAt(0);
    expect(page.queryByText(question.explain)).not.toBeInTheDocument();
    fireEvent.click(page.getByRole("button", { name: question.options[question.answer]! }));
    const feedback = page.getByTestId("intermediate-feedback");
    expect(feedback).toHaveTextContent(question.options[question.answer]!);
    expect(feedback).toHaveTextContent(question.explain);
  });

  it("explains the correct option after a mistake without exposing the listening script", () => {
    const questionIndex = quiz.questions.findIndex((question) => question.kind === "listening");
    const question = quiz.questions[questionIndex] as Question;
    const page = renderAt(questionIndex);
    expect(page.queryByText(question.script!)).not.toBeInTheDocument();
    expect(page.queryByText(question.explain)).not.toBeInTheDocument();
    fireEvent.click(page.getByRole("button", { name: "Show answer options" }));
    const wrong = question.options[(question.answer + 1) % question.options.length]!;
    fireEvent.click(page.getByRole("button", { name: wrong }));
    const feedback = page.getByTestId("intermediate-feedback");
    expect(feedback).toHaveTextContent(question.options[question.answer]!);
    expect(feedback).toHaveTextContent(question.explain);
    expect(page.queryByText(question.script!)).not.toBeInTheDocument();
  });
});
