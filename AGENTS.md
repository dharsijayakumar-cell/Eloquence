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
- Quiz content, pass marks and missed-question selection live in `src/lib/quizzes.ts`; all quiz runners score cumulatively and persist attempts in the shared store. Why: retries and refreshes must preserve original answers and scores.
- Prototype availability and certificate eligibility use the catalogue helpers in `src/lib/levels.ts`; certificate issuance is guarded in the store. Why: every entry point must respect the same access and completion rules.
- Certificate layout/export lives in `src/lib/certificate.ts` with jsPDF loaded only on demand. Why: downloads contain selectable text without loading PDF generation on the initial screen.
- Shared milestone and certificate views are reused on home and dashboard; learning choices are defined in `src/lib/recommendations.ts`. Why: profiles and progress stay consistent across views.
