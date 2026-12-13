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

- Learner state lives in `store.ts`; `CloudLearning` loads the signed-in owner row before rendering and serializes saves to `learner_records` with owner-only RLS, retaining account-scoped offline caches and one-time guest import. Why: durable account isolation without erasing existing browser records.
- Theme = `.dark` class on `<html>` driven by semantic tokens in `src/styles.css`; never hardcode colors. Why: every future screen must follow both themes.
- Level catalogue and unlock rules live in `src/lib/levels.ts`; pages must use `isLevelUnlocked`/`nextLevelId`. Why: one source of truth for locking.
- Pages requiring a learner wrap in `RequireProfile`. Why: consistent redirect to onboarding.
- Quiz content and pass marks live in `src/lib/quizzes.ts`; a quiz-level `passMark` overrides `PASS_MARK` and switches the runner to cumulative retry-of-missed-questions. Why: one source of truth for quiz rules.
- Correct-answer celebrations and quiz companion pop-ups mount from the quiz selection event with transient overlay state; never tie their lifetime to scoring or persisted progress. Why: retries trigger feedback once without changing learning rules.
- Category assignments, per-question attempt aggregates, streaks and companion activity share `AppState.learning`; answer events use `recordQuizAnswer` once at selection. Why: immediate persistent cross-level tracking stays independent of XP and certificate progress.
- Category denominators derive from the authored question catalogue and explicit `Question.category` or saved assignments; category progress is read-only in the UI. Why: author-supplied categories retain question identity and absent levels never inflate totals.
- Quiz checkpoints use serializable transitions in `src/lib/quiz-session.ts` and per-level `AppState.quizSessions`; save selections with answer tracking and save navigation synchronously. Why: reopening skips submitted answers without duplicating streaks, attempts or rewards; animations remain transient.
- Proficiency catalogues and validated owner-supplied banks live in `src/lib/paths.ts` and `src/lib/question-banks`; never repurpose legacy questions as path content. Why: staged content must not mix proficiency or claim unauthored quizzes are playable.
- New path progress, scores, checkpoints and mistake records use `AppState.paths[pathId]`; shared `QuizRunner` delegates to path-scoped actions for path routes and existing actions for legacy routes. Why: preserves historical rewards and certificate behavior while isolating the new curricula.
- Dashboard path category statistics join `PATH_BANKS[pathId]` with that path's `learning`; supplemental editorial assignments live in `question-banks/categories.ts` without replacing supplied categories. Why: question keys are path-local and legacy attempts must not leak into proficiency totals.
- Proficiency eligibility uses `path-certificates.ts`; `checkpointPath` issues immutable certificate metadata atomically on the final qualifying completion, and continuation changes only the profile's active path. Why: downloads are optional and cannot create duplicate certificates or erase prior learning records.

- Dashboard totals and navigation use only the selected proficiency path; legacy level URLs redirect to the dashboard while legacy data stays archived. Why: historical rewards must not mix into the active curriculum.
- Elementary explanations live in server-only question-identity maps and return only after a validated selection. Why: feedback teaches without exposing unsubmitted answers.
- Path checkpoints retain attempt identities and best scores, while completion rewards and certificate metadata remain immutable. Why: replay improves records without duplicate rewards.
