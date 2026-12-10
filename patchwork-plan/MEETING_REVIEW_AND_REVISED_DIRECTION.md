# Qase + Patchwork: meeting review and revised direction

> Historical review. The user subsequently chose to build Patchwork as an independent startup. The Studio-first product recommendation below is superseded by [PRODUCT_AND_DELIVERY_PLAN.md](PRODUCT_AND_DELIVERY_PLAN.md) and [FEATURE_CATALOG.md](FEATURE_CATALOG.md), updated 3 October 2026. Interface observations remain reference material, not verified capabilities of Patchwork or permission to reuse Qase source.

Prepared September 25, 2026.

Evidence: the supplied meeting transcript (00:35–02:31), the Patchwork end-to-end blueprint and prototype QA report, and the team's demo app (deployment URL omitted). On September 25, after the user signed in, I inspected the main workspace, New QA run dialog, Founder review form, SQA assessment form and catalog, and empty bug tracker. No test run was started, no external target was tested, and no settings were changed. No historical runs/findings were visible in this account, so completed-report behavior and builder handoff could not be inspected.

The user clarified that they do not have the team's source code. Local `qase` folders inspected incidentally are therefore UNCONFIRMED REFERENCE MATERIAL, not the source of truth for this application. Their implementation details below must not be counted as features of the user's deployed tool. Backend behavior, integration readiness, and claimed account isolation have not been verified. Older local audit documents describe historical states and must not be treated as current defects.

## Verified live-interface observations

| Observed in the linked app | Interpretation and recommended improvement |
| --- | --- |
| Main workspace uses a terminal-style conversation, large live browser panel, Activity/Plan/Findings/Report tabs, and a narrow QA/SQA/Founder/Bugs rail. | The basic workspace exists. Make the primary action and outcomes clearer for a nontechnical user; match Studio's design system when embedded. |
| New QA run asks for a URL and one device, with optional landscape orientation. | The basic entry is already relatively short. Add a recommended multi-environment plan instead of adding more expert form fields. |
| Device options include Desktop, iPhone profiles, Pixel, Galaxy, and iPads; the UI explicitly describes emulation. | Mobile/tablet profiles are present. Do not call mobile entirely missing. Multi-device batching, browser-engine execution, real-device coverage, and APK support were not demonstrated. |
| Founder form requests project, release, environment, URL, business stage/model, customer hypothesis, goal, constraints, and competitors. It advertises 17 review lenses. | The meeting's context-entry friction is still visible. Start from URL/project discovery, show editable assumptions, and move optional detail behind an expandable section. Unknown private business context still needs clarification. |
| Founder copy explicitly separates observed evidence from strategic assumptions. | Preserve this distinction when making the entry flow simpler. It is a strength. |
| SQA loads a catalog labelled 48 controls/25 sources, a required universal core, optional sector profiles, and product attributes. | A scoped assessment feature exists. These labels do not prove 48 automated checks ran or that a security scanner exists. Show which controls are executable, evidence-review-only, unavailable, or out of scope. |
| SQA warns that missing artifacts mean evidence incomplete, and does not claim certification. | Preserve these honest result distinctions. Introduce this advanced capability after the ordinary user has a clear basic testing path. |
| Bug tracker offers severity, status, run, and search filters, but no findings were available to inspect. | Existing backlog UI can be reused. Batch actions, fix handoff, and verification closure remain unverified rather than confirmed absent. Improve the no-run empty state with a clear first-run action. |
| Main workspace repeatedly displayed “connecting…” even while the assessment catalogs loaded. | Investigate whether this is a run-specific idle state or an actual connection problem. Prefer explicit Ready / Connecting / Disconnected states with a useful explanation; this observation does not establish a backend outage. |
| Credential copy says values stay “on this machine” in a hosted app. | Clarify which machine and what storage lifetime/access actually apply, after checking the implementation. Avoid wording that implies the user's device when a server handles the browser. |

These observations refine the recommendations below; anything not observed remains a verification question, not a claimed defect.

## Product decision

Recommended promise: **“Check my application while I keep working. Show what is broken, what remains unchecked, and let me send selected improvements to my builder—then verify the result.”**

Primary user: a nontechnical Studio builder who does not know QA terminology and does not want to manually exercise every workflow. Internal QA engineers are valuable pilot users. External applications are a second entry path to the same service.

Recommended target architecture: keep Qase as the testing and evidence service, subject to verifying its existing capabilities. Use Patchwork's pixel office as an optional execution view. Integrate with Studio's existing project context, design system, task board, and builder. Do not rebuild capabilities Studio already owns.

The distinction from a coding agent's own tests must be demonstrated: independent checks of the deployed user journey, across declared environments, preserving evidence and checking regressions. Different character names or model identities alone do not establish independence.

## Meeting requirements and their effect on our plan

| Transcript time | Requirement or observation | Change to our direction |
| --- | --- | --- |
| 00:44–00:48, 01:05–01:07 | Repeated question: why would a Studio user use this? | Lead with saved manual work and actionable outcomes; the office is supporting visibility. |
| 00:49–01:02 | Founder mode should infer context and turn selected suggestions into PRDs. | Add an optional Improve flow with evidence, user correction, selection, brief generation, and builder handoff. |
| 01:08–01:13 | Skipped checks should become selectable next steps; consequential actions should ask clearly. | Coverage gaps become actionable cards, with scoped decisions that resume the affected task. |
| 01:20–01:21, 01:30–01:42 | Mobile and multiple browsers should not require expert prompts. | Offer a recommended supported matrix by default; record exactly what actually executed. |
| 01:22–01:25, 01:31–01:33 | Users value saved effort and can work while a run proceeds. | Make background execution, partial results, return-to-run, and budget visibility first-class. |
| 01:27–01:29, 01:58–01:59 | Copying a fix prompt should become a Studio handoff. | Selected findings become structured repair tasks and a readable report, tied to project and build. |
| 01:28–01:30 | Runs must reliably finish or stop. | Verify runtime cancellation, timeouts, restart recovery, and durable outcomes before integration release. |
| 01:36–01:39 | Team owns an independently operated service. | Keep Qase independently deployable behind authenticated, versioned APIs. Studio is the host UI and client. |
| 01:43–01:44 | Live view crowds out findings after completion. | Transition the default layout from progress to results; retain office/replay as an optional view. |
| 01:44–01:49 | Observe whether users choose everything or watch the work. | Define product hypotheses and events, then use observations to change defaults. |
| 01:49–01:57, 02:19–02:23 | External builders may come specifically for testing; styling must fit Studio. | Support external URL entry and authorized handoff, while inheriting Studio styles and account context. |
| 02:02–02:10 | Security coverage and integration readiness are unproven. | Publish a precise check catalog and validate implemented security checks on controlled fixtures. |
| 02:12–02:15 | Regression, monitoring, and performance should be discoverable without manual prompting. | Offer plain-language presets and repeatable runners as capability expansion. |
| 02:15–02:18, 02:27–02:28 | Installing APKs manually slows users down. | Track a separate native Android test-lab initiative; browser resizing does not satisfy it. |
| 02:23–02:27 | Pricing, run definitions, and concurrency were discussed loosely. | Define mission, test case, execution attempt, model usage, and browser minutes before pricing promises. |

## What we already have versus what needs proof

The Patchwork blueprint already covers manager assignment, independent verification, protected tests, requirements, evidence, budgets, durable jobs, recovery, and scaling. Those are useful foundations. Its main mismatch is the expert-led entry journey and standalone-workspace emphasis.

The 40-page prototype remains a simulation. Its UI tests do not validate the Qase backend or Studio integration.

Unconfirmed local reference observations — these do NOT establish the state of the supplied application:

- `qase/server/capabilities.js` contains a capability registry and dependency-aware orchestrator. Extend or adapt it for Orbit rather than introduce an unrelated scheduler.
- `qase/server/fixStatusEngine.js` defines evidence-derived VERIFIED_FIXED, STILL_BROKEN, PARTIALLY_FIXED, REGRESSED, and UNABLE_TO_VERIFY outcomes. This is a useful basis for Sage.
- `qase/server/missionWatchdog.js` contains timeout handling that aborts the active controller, closes the browser, and finalizes results. Test it under real cancellation/restart conditions before declaring the meeting issue solved.
- `qase/server/browserstackCaps.js` distinguishes provider/device configurations and unsupported cases. A configuration resolver does not prove every advertised browser or device was tested.
- `qase/server/openapiDocument.js` includes integration report, findings, evidence, start, and stop contracts. Validate the running routes and Studio consumption against this contract.
- The older `API-HANDOVER.md` describes a read-only integration surface, while current source includes additional integration operations. Reconcile documentation with the selected release before planning “missing APIs.”

First engineering deliverable with the team: a capability inventory with four columns—implemented in their checkout, enabled in the linked deployment, demonstrated by test, visible to user. Avoid both rebuilding existing functions and trusting historical “complete” labels. Until authenticated inspection or a team demo is available, classify deployment capabilities as unknown rather than absent.

## Proposed user journey

1. **Open Check my app inside Studio.** Inherit the project, current preview/build, and available connection. An external user supplies a URL. Show missing prerequisites only when needed.
2. **Discover the app.** Identify observable pages, forms, and likely journeys. Show a short editable summary. Imported requirements and user decisions take precedence over guesses. Unknown expected behavior stays unknown.
3. **Offer a recommended check plan.** Use labels such as “Can people sign in?”, “Do forms work?”, and “Does it work on phones?” Show supported device/browser coverage, unavailable checks, budget, and expected scope. Advanced controls are secondary.
4. **Run in the background.** Show completed checks, current activity, partial findings, elapsed time, usage, and a reliable Stop control. Offer Office, task list, and live browser views.
5. **Request narrow decisions when needed.** Example: “Testing this booking sends a confirmation email. Use the test inbox?” Show destination, action, consequences, and alternatives. Continuing unrelated approved checks should not wait unnecessarily.
6. **Present results and next actions.** Separate confirmed problems, suspected issues, blocked/unchecked areas, and optional improvements. Each finding explains user impact and links to reproduction evidence.
7. **Send selected items to Studio.** Buttons: Send selected fixes, Add to board, Test remaining areas. A selected improvement can become a PRD. Selection and execution approval have different meanings.
8. **Verify the changed build.** The builder returns candidate/build identity. Qase replays the original failure and selected regressions, then reports verified fixed, still broken, regressed, or unable to verify.

Do not require users to choose between “QA,” “regression,” and “exploratory testing” before receiving value. Keep Improve and policy/compliance-oriented reviews optional and clearly scoped.

## UI changes to the current prototype

| Surface | Required change |
| --- | --- |
| Entry/New mission | Add project-aware Check my app with recommended checks; preserve advanced mission editing. |
| Office | Bind to actual task events. Show Thinking only during actual planning/model work. A stalled worker must show waiting/stalled, not endless animation. |
| Run detail | Add testable scope, device/browser matrix, partial results, last activity, and explicit stop acknowledgement. |
| Results | Make this the default view after completion; enlarge findings and collapse live browser/office. |
| Findings | Add selection, Select all eligible, impact summaries, batch handoff, and duplicate prevention. |
| Coverage | Turn “not covered” into an actionable queue with a reason, prerequisite, and next-step button. |
| Review inbox | Include permission requests and ambiguous expected behavior, linked to the paused task. |
| Improve | Add optional suggestions → select → editable implementation brief → Studio task. Keep suggestions distinct from bugs. |
| Usage | Match Studio presentation. Show measured usage and budget; distinguish estimates from final totals. |
| Feedback | Helpful/not helpful per finding, false-positive reasons, and run-level feedback. |
| Settings | Inherit Studio context where possible. Keep runner/provider details out of the ordinary first-run flow. |

Recommended top-level embedded navigation: Overview, Checks, Results, Improvements, History. Office is a view within an active run. The existing deeper pages can remain advanced destinations.

## Agent roles and integration boundaries

- **Orbit:** plan, select supported capabilities, manage dependencies/budgets, ask for missing decisions, and summarize coverage. Start from Qase's existing orchestration.
- **Nova:** infer application structure, draft candidate scenarios, and identify ambiguous expectations. Do not turn inferred requirements into approved facts.
- **Scout:** run supported checks, reproduce failures, preserve evidence. Separate attempts remain independently recorded even when the UI shows one Scout.
- **Patch:** represent the connected Studio builder. Submit approved repair/feature work through an adapter rather than creating a second coding engine by default.
- **Sage:** use Qase verification to check the exact changed build and protected expectations. The builder cannot edit its own verification criteria or declare its own fix verified.

These roles need not be five continuously running LLMs. Stable replay and objective checks can run deterministically; use models where interpretation or planning is useful. Sharing sanitized failure evidence with a builder helps reproduction; independence comes from permissions, protected expectations, build identity, and additional checks—not from hiding the bug.

Service flow: Studio UI → Qase API/coordinator → browser/check workers → persisted evidence/results → selected work to Studio builder → candidate-ready event → Qase verification → Studio result update.

Qase owns its run lifecycle, workers, evidence, reports, and operational health. Studio owns its existing project UI and builder interactions. Agree explicitly on identity, billing attribution, storage references, and support ownership. A separate service supports the stated organizational direction; it does not require a microservice for every character or eliminate the need for timeouts and failure handling.

Handoff envelope should include workspace/project IDs, source run/build, selected finding IDs and versions, expected/observed behavior, reproduction, permitted artifact references, acceptance criteria, authorized scope, and an idempotency key. Return a receipt/task ID. Retry safely without duplicating board items or changes. Sanitize repository markdown exports; use authorized artifact links rather than embedding secrets or unrestricted screenshots.

A generic “Select all” must not silently approve production messages, payments, destructive changes, new external targets, or deployment. Those require the applicable scoped authorization. Similarly, “Send fixes” is not automatic approval to merge every resulting change.

## Scope and capability honesty

- Browser viewport checks, browser-engine checks, real-device tests, and native APK tests are distinct capabilities. Record the actual environment and label unsupported combinations explicitly.
- Console inspection is useful evidence, but it is not a security-testing program. For each supported security check, define target scope, prerequisites, expected behavior, evidence, limitations, and a controlled fixture that proves detection.
- Keep disruptive load testing and attack simulation outside the ordinary default run. Treat them as separately authorized environments and job types.
- A compliance-related review should report evidence and gaps against named criteria; do not imply certification from a browser run.
- A URL can support discovery of public behavior and possible competitors. It cannot reveal all private workflows or prove a competitor list complete. Research-backed suggestions need sources and uncertainty labels.
- “Check everything” means all applicable, supported checks in the displayed plan—not every possible defect or an unsupported 99.9% coverage claim.
- Quality and saved effort justify investment. Still measure cost, avoid waste, and let the user control a budget. Do not promise unlimited runs or use meeting pricing/subscription remarks as a verified commercial contract.

## Delivery sequence and acceptance gates

### 1. Agree the baseline and integration contract

Select the authoritative Qase repository/build; map existing capabilities; identify two representative pilot applications and five important workflows. Walk through the task with the daily QA user and a nontechnical builder. Agree the Studio handoff and ownership contract now, rather than discovering incompatibilities at the final demo.

Exit: capability inventory, one user journey, supported test matrix, API contract, and a short list of actual gaps with owners.

### 2. Deliver the core integrated experience

Recommended checks; desktop/mobile and supported browser runs; background progress; durable stop/failure handling; actionable findings; remaining-check suggestions; selection; and Studio handoff. Include the specifically scoped security checks required for the agreed first release. Reuse the existing verifier to close the loop on one seeded defect.

Exit demonstration: start from a Studio project; identify a known failure; show evidence and unchecked scope; send selected repair; receive a new build; independently verify; refresh during the run; stop a separate run; recover from worker failure; reject unauthorized access. No false “passed” verdict when execution is blocked.

### 3. Connect the pixel office and measurement

Bind characters and task cards to those same real events. Preserve an accessible task list. Make results primary after completion. Instrument the decisions that inform product improvement.

Exit: office, task list, run status, and report agree across refresh/reconnect; viewers gain no execution rights; meaningful feedback and selection events are recorded without raw sensitive session capture.

### 4. Expand by demonstrated demand

Improve → PRD → builder flow; reusable regressions and release triggers; bounded performance checks; uptime monitoring; native Android lab; AI-agent evaluation; measured parallel capacity. The APK lab needs artifact upload, emulator/device sessions, install/reset/cleanup, interaction capture, and a results-to-builder path. AI-agent testing needs repeatable tasks, expected outcomes, allowed tool actions, and variability-aware results, beyond checking its UI.

Do not turn the meeting's historical “two weeks” into a current delivery promise. Set dates only after identifying the real gaps and integration dependencies.

## Measure whether users benefit

| Hypothesis | Measurement | Decision informed |
| --- | --- | --- |
| Recommended defaults reduce work | Start rate, time to first useful finding, plan edits | Simplify first-run flow or improve recommendations. |
| Users usually choose all findings | Select-all vs individual selection, exclusions, later reversals | Decide how prominent batch controls should be. |
| Users value the office | View choice and foreground engagement alongside completion/task success | Keep, shrink, or change its default prominence. Tab visibility is not proof of attention. |
| Findings are actionable | Confirmed/false-positive feedback, handoff acceptance, verified fixes | Improve detection and explanations. |
| Users work while tests run | Return-to-completed-run and abandonment rates | Improve background status and completion surfacing. |
| Independence adds value | Known bugs caught beyond the builder's checks, introduced regressions caught | Validate why the separate tester exists. |

Measure false positives and misses using controlled benchmarks, not user likes alone. Record tokens by category when available, browser duration, queue time, cost per useful finding, and cost per verified fix. Use minimal event data and aggregate it; avoid collecting credentials or raw page contents for product analytics.

## Next concrete deliverable

A revised embedded Studio prototype demonstrating **Check my app → recommended checks → background work → selected fixes → Studio handoff → verified result**, with the existing pixel office available during execution. Pair it with a capability inventory against the team's confirmed Qase build. This establishes what to connect, what to improve, and what genuinely needs implementing.
