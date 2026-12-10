# Patchwork prototype test report

Tested locally on September 23, 2026, using the Codex in-app browser at `http://127.0.0.1:4317/`.

## Result

The tested interface flows pass after repairs. This is a design-prototype result, not certification of an autonomous testing service.

- 40 catalog destinations checked at 1440, 390, and 320 CSS-pixel widths: 120 checks. Every destination rendered a main heading, with no document-wide horizontal overflow. Tables may scroll within their containers.
- 30 interaction assertions passed, covering finding isolation, review persistence, saved drafts, schedules, mission cancellation, historical-run controls, URL validation, requirement clarification, skip navigation, office controls, mobile navigation, protected tests, search, and saved preferences.
- Desktop and mobile office views visually inspected.
- JavaScript syntax check passed.

Detailed recorded results: `../patchwork-prototype-checks/retest-results.json`.

## Defects repaired

| Area | Before | After |
| --- | --- | --- |
| Finding triage | Editing BUG-017 changed BUG-018. | Decisions are keyed to the selected finding and survive refresh. |
| Fix review | Revision requests still appeared pending. | List and detail show the saved revision status and note. |
| Test drafts | Saving showed a success message but no accessible draft. | Drafts appear in the library, reopen with saved values, and can be edited without duplication. Protected definitions remain unchanged. |
| Mission drafts | Saving could submit the form and start a mission; only the title was retained. | Non-submit controls are explicit. Drafts preserve the brief and selected options and reopen from Missions. |
| Cancellation | A stopped mission still appeared active and could resume. | Cancelled missions retain that state after refresh and offer a new mission instead of resume. |
| Historical missions | Past runs exposed controls for the current mission. | Completed historical examples have no pause/cancel controls. |
| Schedules | Newly saved schedules did not appear. | Added schedules are visible, individually pausable, and persist for the session. |
| Clarification | A saved decision was invisible. | Review inbox displays the selected decision after refresh. |
| Environment preview | Invalid input could be reported as valid; checking could submit settings. | HTTP(S) format is validated without saving or making network requests. |
| Navigation/accessibility | Skip-to-content collided with hash routing; dialogs lacked a programmatic title. | Skip focuses the main content without changing routes. Dialogs have an accessible title. |
| Office and preferences | Finished demos offered resume; unchecked policy values were lost. | Completed demos offer restart, policy values persist, and the office reads the saved reduced-motion preference. |
| Evidence links | Address-error finding linked to unrelated coupon evidence and repair. | It directs users to clarification and marks its evidence pending. |

## Remaining observations and limits

- An office-related `MutationObserver.observe` console error was observed in this browser. It still occurred after removing the prototype's only MutationObserver, while a fresh directory-only tab had no console errors. Its origin remains unresolved; it may be browser instrumentation. It did not prevent the tested office controls from working. Do not describe the console as error-free.
- Project records and historical evidence are illustrative shared examples, not isolated backend workspaces. Real authentication, test execution, agent intelligence, repository access, payments, notifications, and scheduled jobs are not implemented or tested.
- Data persists in the current browser session only. Sample report metrics are fixtures, not calculated results from the user's application.
- No cross-browser, load, penetration, full accessibility, or actual mobile-device test was performed.
- Public hosting remains unavailable as documented in `DELIVERY_STATUS.md`; verification used the local server.

## Evidence

- `../patchwork-prototype-checks/retest-office-desktop.png`
- `../patchwork-prototype-checks/retest-office-mobile.png`
- `../patchwork-prototype-checks/retest-results.json`

The earlier route smoke test predates these repairs. Use this report for the more recent interaction results.
