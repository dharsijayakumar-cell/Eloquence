# ELOQUENCE enhancement roadmap

- [x] New 15 level titles + descriptions (levels.ts)
- [x] All levels: 10 questions, pass 8/10, retry-missed-only; expand levels 2 & 3 to 10 questions
- [x] 3-step onboarding wizard (name/email, English level, goals + custom goal); companion optional
- [x] Store: profile gains englishLevel, goals, customGoal; certificate fields
- [x] Dashboard: personalised greeting, level, goals, recommendation, journey, certificate preview
- [x] Journey redesign: milestone/path layout, distinct states (locked/current/completed), on home + dashboard
- [x] Certificate: preview (placeholder "Eloquence Learner", watermark, no fake date/ID), locked until 15/15, real PDF download (jsPDF) when unlocked
- [x] Profile: edit level/goals, reset with confirmation dialog
- [x] Theme contrast fixes both themes
- [x] Tests for new rules; browser verification

## Category progress, streaks and companions

- [x] Dynamic category assignments and immediate persistent tracking
- [x] Persistent cross-level streaks and separate milestone badge collection
- [x] Selected companion with activity-aware encouragement
- [x] Rule tests and desktop/mobile checks in both themes

## Targeted companion and dashboard refinements

- [x] Transient quiz companion pop-ups without companion names or old wrong-answer banner
- [x] Dashboard-only category progress and repositioned category/streak sections before certificate
- [x] Persistent 50-answer streak badge and focused verification

## Top companion pop-ups and read-only categories

- [x] Slide companion pop-ups down from the top and automatically back up
- [x] Remove learner category-assignment controls without inventing assignments
- [x] Verify quiz pop-ups and dashboard category display

## Quiz saving and resume

- [x] Save per-level positions, submitted answers and retry-round scores in existing local storage
- [x] Preserve completion, rewards and completed-level replay behaviour
- [x] Test multiple levels, refreshes, browser navigation and reopening

## Four-path foundation

- [x] Separate 15-level catalogues and empty owner-supplied question banks for four proficiency paths
- [x] Path-scoped scores, resume, badges, mistakes, 7/10 passing and missed-only retry
- [x] Homepage showcase and assigned-path dashboard cards, preserving the original journey
- [x] Verify structure, persistence, matching proficiency and existing features
- [x] Populate and verify all 150 Advanced questions with server-side answer validation
- [x] Populate Intermediate bank with all 150 owner-supplied, categorised questions
- [x] Populate and verify all 150 Elementary questions with secure answers, mixed categories and listening audio
- [ ] Populate Beginner bank (waiting for the owner-supplied batch)

## Category tracking and proficiency certificates

- [x] Use the selected proficiency's catalogue and saved attempts for dashboard category statistics
- [x] Classify available path questions using the owner's category definitions without altering Intermediate assignments
- [x] Persist one completion certificate per path only after all 15 levels pass at 7/10 or higher
- [x] Add final-path completion choices and four dashboard certificate cards
- [x] Test category data, all four completion flows, continuation, persistence and PDF output

## Intermediate explanations and mixed attempts

- [x] Add all 150 owner-supplied explanations to their exact Intermediate questions
- [x] Shuffle each new Intermediate attempt without adjacent category blocks and preserve resumed order
- [x] Show post-answer feedback without revealing listening transcripts
- [x] Verify all levels, 7/10 passing, resume, mobile/desktop and both themes

## Requested platform corrections

- [x] Correct active-path dashboard totals and remove all old journey entry points
- [x] Add secure Elementary explanations and assessment category summaries
- [x] Implement signed-in Cloud saving, preserved local records, and account-isolation regression tests
- [ ] Verify live sign-out/sign-in database persistence (test-account creation declined; needs a signed-in learner)
- [x] Verify pass/fail, rewards, resume, explanations and all four path access
