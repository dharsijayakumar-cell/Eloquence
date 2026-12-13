import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { QuizRunner } from "@/components/QuizRunner";
import { getPathQuiz, PATH_LEVELS } from "@/lib/paths";
import { newQuizSession } from "@/lib/quiz-session";
import { EMPTY_LEARNING } from "@/lib/learning";
import { validateElementarySelection } from "@/lib/question-banks/elementary-answers.server";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: ReactNode }) => <a>{children}</a>,
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@/lib/advanced-quiz.functions", () => ({ validateAdvancedAnswer: vi.fn() }));
vi.mock("@/lib/elementary-quiz.functions", () => ({
  validateBeginnerAnswer: vi.fn(),
  validateElementaryAnswer: async ({
    data,
  }: {
    data: { levelId: number; questionNumber: number; selected: number };
  }) => validateElementarySelection(data.levelId, data.questionNumber, data.selected),
}));
vi.mock("@/lib/store", () => ({
  useAppState: () => ({
    profile: { companion: "fox" },
    paths: { elementary: { learning: EMPTY_LEARNING, sessions: {} } },
  }),
  actions: { recordPathAnswer: vi.fn(), savePathSession: vi.fn() },
}));
afterEach(cleanup);
const quiz = getPathQuiz("elementary", 1);
const level = PATH_LEVELS.elementary[0];
if (!quiz || !level) throw new Error("Missing Elementary content");

describe("Elementary post-submission feedback", () => {
  for (const selected of [2, 0])
    it(`keeps question 1 explanation hidden until selection ${selected} is checked`, async () => {
      const outcome = validateElementarySelection(1, 1, selected);
      const question = quiz.questions[0];
      const option = question?.options[selected];
      if (!option) throw new Error("Missing option");
      const page = render(
        <QuizRunner quiz={quiz} level={level} alreadyCompleted={false} pathId="elementary" />,
      );
      expect(page.queryByText(outcome.explanation)).toBeNull();
      fireEvent.click(page.getByRole("button", { name: option }));
      await waitFor(() => expect(page.getByText(outcome.explanation)).toBeInTheDocument());
      expect(
        page.getByText(outcome.correct ? "Correct" : "Incorrect", { exact: true }),
      ).toBeInTheDocument();
      expect(page.getByRole("button", { name: "Next question" })).toBeEnabled();
      expect(newQuizSession(quiz).answers).toEqual({});
    });
});
