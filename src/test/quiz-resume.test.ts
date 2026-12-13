import { beforeEach, describe, expect, it, vi } from "vitest";
import { QUIZZES, type Quiz } from "@/lib/quizzes";
import {
  advanceQuizSession,
  newQuizSession,
  resumeQuizSession,
  retryQuizSession,
  selectQuizAnswer,
  type QuizSession,
} from "@/lib/quiz-session";
import type { AppState } from "@/lib/store";

function quizFor(id: number): Quiz {
  const quiz = QUIZZES[id];
  if (!quiz) throw new Error("Missing quiz");
  return quiz;
}
function saved(): AppState {
  const raw = window.localStorage.getItem("eloquence:v1");
  if (!raw) throw new Error("Missing saved state");
  return JSON.parse(raw) as AppState;
}
function answer(session: QuizSession, quiz: Quiz, correct = true): QuizSession {
  const index = session.queue[session.i];
  const question = index === undefined ? undefined : quiz.questions[index];
  if (!question) throw new Error("Missing question");
  return selectQuizAnswer(
    session,
    quiz,
    correct ? question.answer : (question.answer + 1) % question.options.length,
  );
}
beforeEach(() => {
  window.localStorage.clear();
  vi.resetModules();
});

describe("quiz checkpoints", () => {
  it("resumes Level 2 at Question 5 with all four submitted answers after reloading storage", async () => {
    const { actions } = await import("@/lib/store");
    const quiz = quizFor(2);
    let session = newQuizSession(quiz);
    for (let i = 0; i < 4; i++) {
      session = answer(session, quiz);
      actions.recordQuizAnswer(2, i + 1, true, session);
      session = advanceQuizSession(session, quiz);
      actions.saveQuizSession(2, session);
    }
    vi.resetModules();
    const reloaded = await import("@/lib/store");
    reloaded.actions.touchActivity();
    const resumed = resumeQuizSession(quiz, saved().quizSessions[2]);
    expect(resumed.i).toBe(4);
    expect(resumed.answers).toEqual({ 0: 1, 1: 1, 2: 2, 3: 1 });
    expect(resumed.runCorrect).toEqual([0, 1, 2, 3]);
    expect(saved().learning.currentStreak).toBe(4);
    expect(saved().learning.answers["2:1"]?.attempted).toBe(1);
  });

  it("skips an answer saved before Next was clicked without recording it again", async () => {
    const { actions } = await import("@/lib/store");
    const quiz = quizFor(1);
    const selected = answer(newQuizSession(quiz), quiz, false);
    actions.recordQuizAnswer(1, 1, false, selected);
    const resumed = resumeQuizSession(quiz, saved().quizSessions[1]);
    expect(resumed.i).toBe(1);
    expect(resumed.picked).toBeNull();
    expect(resumed.answers[0]).toBe(2);
    expect(saved().learning.answers["1:1"]?.attempted).toBe(1);
  });

  it("keeps checkpoints independent for every authored level", async () => {
    const { actions } = await import("@/lib/store");
    for (const id of [1, 2, 3]) {
      const quiz = quizFor(id);
      let session = newQuizSession(quiz);
      for (let i = 0; i < id; i++) session = advanceQuizSession(answer(session, quiz), quiz);
      actions.saveQuizSession(id, session);
    }
    expect(saved().quizSessions[1]?.i).toBe(1);
    expect(saved().quizSessions[2]?.i).toBe(2);
    expect(saved().quizSessions[3]?.i).toBe(3);
  });

  it("preserves cumulative retry scores and the first-attempt score", () => {
    const quiz = quizFor(1);
    let session = newQuizSession(quiz);
    for (let i = 0; i < 10; i++) session = advanceQuizSession(answer(session, quiz, i < 6), quiz);
    expect(session.roundDone).toBe(true);
    expect(resumeQuizSession(quiz, session).firstAttempt).toBe(6);
    session = retryQuizSession(session, quiz);
    expect(session.queue).toEqual([6, 7, 8, 9]);
    session = resumeQuizSession(quiz, answer(session, quiz));
    expect(session.i).toBe(1);
    for (let i = 1; i < 4; i++) session = advanceQuizSession(answer(session, quiz), quiz);
    expect(session.done).toBe(true);
    expect(session.correct.length).toBe(10);
    expect(session.firstAttempt).toBe(6);
  });

  it("finishes a final submitted answer on reopening and clears only that checkpoint", async () => {
    const { actions } = await import("@/lib/store");
    const quiz = quizFor(2);
    let session = newQuizSession(quiz);
    actions.saveQuizSession(1, newQuizSession(quizFor(1)));
    for (let i = 0; i < 9; i++) session = advanceQuizSession(answer(session, quiz), quiz);
    session = resumeQuizSession(quiz, answer(session, quiz));
    expect(session.done).toBe(true);
    expect(session.correct.length).toBe(10);
    actions.completeLevel(2, 100, quiz.badge);
    actions.saveQuizSession(2, session);
    actions.completeLevel(2, 100, quiz.badge);
    expect(saved().quizSessions[2]).toBeUndefined();
    expect(saved().quizSessions[1]?.i).toBe(0);
    expect(saved().progress).toMatchObject({
      completedLevels: [2],
      xp: 100,
      badges: ["Grammar Voyager"],
    });
    expect(resumeQuizSession(quiz, session).i).toBe(0);
  });

  it("adds checkpoints without changing existing profile, theme, XP, badges or certificate", async () => {
    const existing = {
      profile: { name: "Learner", companion: "owl", createdAt: "2026-01-01" },
      theme: "night-shade",
      progress: {
        completedLevels: [1],
        xp: 100,
        badges: ["Wordwood Explorer"],
        certificateId: "existing-id",
      },
    };
    window.localStorage.setItem("eloquence:v1", JSON.stringify(existing));
    const { actions } = await import("@/lib/store");
    actions.saveQuizSession(2, newQuizSession(quizFor(2)));
    expect(saved()).toMatchObject(existing);
    actions.resetAll();
    expect(saved().quizSessions).toEqual({});
  });
});
