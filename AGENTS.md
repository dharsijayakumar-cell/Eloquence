<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

# AGENTS

- Learner profile, theme and progress live in `src/lib/store.ts` (localStorage + useSyncExternalStore); add new persisted fields there so all screens stay in sync. Why: no backend at this stage.
- Theme = `.dark` class on `<html>` driven by semantic tokens in `src/styles.css`; never hardcode colors. Why: every future screen must follow both themes.
- Level catalogue and unlock rules live in `src/lib/levels.ts`; pages must use `isLevelUnlocked`/`nextLevelId`. Why: one source of truth for locking.
- Pages requiring a learner wrap in `RequireProfile`. Why: consistent redirect to onboarding.
- Quiz content and pass marks live in `src/lib/quizzes.ts`; a quiz-level `passMark` overrides `PASS_MARK` and switches the runner to cumulative retry-of-missed-questions. Why: one source of truth for quiz rules.
- Correct-answer celebrations mount from the quiz selection event, with transient, non-interactive overlay state in `CorrectAnswerCelebration` (which also exports `WrongAnswerFeedback`); never tie them to scoring or persisted progress. Why: retries celebrate once without changing learning rules.
- Category assignments, per-question attempt aggregates, streaks and companion activity share `AppState.learning`; answer events use `recordQuizAnswer` once at selection. Why: immediate persistent cross-level tracking stays independent of XP and certificate progress.
- Category denominators derive from the authored question catalogue and explicit `Question.category` or learner assignment; question keys use level ID and original one-based question number. Why: retries retain identity and absent levels never inflate totals.
