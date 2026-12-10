# Patchwork: product and delivery plan

Updated 3 October 2026. Status: proposed implementation roadmap, not a statement of shipped capabilities.

This is the current planning reference for Patchwork as an independent startup owned and developed by its founder. It supersedes the Studio-first recommendation in `MEETING_REVIEW_AND_REVISED_DIRECTION.md` and the navigation/delivery priorities in `END_TO_END_PLAN.md`. Those documents remain historical research and detailed reference material. Qase and the meeting inform the product; neither Qase source access nor an integration is assumed.

Companion: [prioritized feature catalog](FEATURE_CATALOG.md).

## 1. Product promise and initial customer

**Give Patchwork your staging app and important user journeys. It runs checks, shows reproducible problems with evidence, and helps you verify the next build.**

The first customer hypothesis is a solo founder or small development team shipping a browser application, including teams using AI builders. They need confidence in a release but lack time for repetitive manual testing. Validate this with pilots before committing to a broad market.

The differentiator is a useful combination: guided setup, visible coordination between agents, reproducible findings, and independent verification of repairs. The animated office makes work understandable; retained evidence makes results trustworthy.

Two eventual modes:

- **Test my app:** URL, scope, expected behavior, and optional test-account access. Does not require source code.
- **Help repair it:** also requires authorized repository access, a reproducible build, and an isolated candidate environment. A URL alone cannot enable repairs.

Start with staging web applications and five important journeys per pilot project. Examples: sign in, create a record, edit a record, search/filter, sign out. Commerce flows use test payments and disposable data.

Defer native mobile apps, arbitrary desktop automation, comprehensive security assessments, certification, and automatic production merging. Do not advertise exhaustive coverage or guaranteed absence of bugs.

## 2. What exists and what must be built

| Area | Current evidence | Next work |
| --- | --- | --- |
| Marketing | Interactive 3D landing page and sample demonstration | Refine copy from pilot feedback; publish when hosting access is resolved |
| Product UI | Connected prototype, page catalog, simulated office and interactions | Consolidate navigation and connect one real flow |
| Agent activity | Scripted demo data | Derive status and movement from persisted task events |
| Test execution | No real runner connected | Browser runner, fixtures, assertions, lifecycle and cancellation |
| Results | Illustrative findings/report screens | Durable results, evidence, reproduction and issue tracking |
| AI and repairs | Concepts and sample narratives | Optional model adapter, evaluations, isolated repair/verification |
| Shared service | No real authentication, tenant isolation or billing | Required controls before external hosted use |

Existing UI checks validate prototype interactions only. They do not establish testing-engine capability. The current portable archive predates the landing work; refresh it only when distributing a new build. Public hosting remains incomplete under the recorded hosting-access issue.

## 3. The end-to-end experience

### First useful result

1. Open landing → try labeled sample demo → create a project.
2. Add staging URL. Patchwork checks reachability and asks for allowed domains and test-account setup when needed.
3. Choose a suggested starting suite. Review the journeys and expected results; edit assumptions instead of completing a long questionnaire.
4. Confirm the environment, browser/viewport, data reset plan, maximum duration, and permitted actions.
5. Start a run. Orbit displays the plan; Scout executes checks. The user may leave the page while the worker continues.
6. See live progress in Tasks, Office, or Browser. A blocked step explains what is missing and links to the relevant setup.
7. On completion, land on Results: confirmed findings, passed checks, untested scope, flaky results, and environment failures.
8. Open an issue → inspect expected versus actual behavior, reproduction steps, build identity, and redacted evidence.
9. Export a fix brief or rerun the original test against a new build. Keep both attempts and their evidence.

### Repair and independent verification

1. Select confirmed findings; review a fix brief and authorize a repair attempt.
2. Check repository, base revision, build instructions, isolation and budget prerequisites.
3. Patch proposes a change on a disposable branch/workspace and runs developer checks.
4. Build an isolated candidate and record the exact commit/build identifier.
5. Sage runs the protected original reproduction and relevant regression tests against that candidate.
6. Show the change, evidence, remaining failures and verification scope. The user decides whether to accept the proposal.
7. After an authorized merge/deployment, run checks against the resulting deployed build. Candidate success does not prove the deployed release is healthy.

### Returning and blocked users

Overview highlights the last result, active work and required decisions. A disconnected browser reconnects to the same run; it does not start another. An expired login, unreachable preview or exhausted budget becomes a visible blocked/incomplete result with an actionable recovery path. Resuming work creates a traceable attempt where necessary.

## 4. Pages and connections

Use five primary project destinations: **Overview, Runs, Issues, Test library, Connections**. Place Settings at the bottom. Put approvals and notifications in a global drawer. Workspace/project switchers appear when more than one exists.

Proposed routes below are future contracts, not claims about current hash routes.

| Page | Contents and primary action | Connects to | Stage |
| --- | --- | --- | --- |
| Landing `/` | Promise, interactive sample, how it works, honest capability status | Demo, onboarding | Existing demo; launch polish later |
| Demo `/demo` | Sample run with clearly labeled simulated evidence | Create project | Existing concept |
| Onboarding `/start` | Project, URL, scope, test account, first suite | Run composer | M1 |
| Projects `/projects` | Project list, latest result, create/archive | Project overview | M1 |
| Overview `/p/:id` | Latest findings, active run, coverage gaps | New run, issues, setup | M1 |
| New run `/p/:id/runs/new` | Goal, suite, environment, limits, plan review | Run workspace | M1 |
| Runs `/p/:id/runs` | History, status filters, compare/rerun | Run detail | M1; comparison M2 |
| Run `/p/:id/runs/:runId` | Summary plus Tasks / Office / Browser / Results tabs | Issue, test, evidence, approval | M1 |
| Issues `/p/:id/issues` | Severity/status filters, affected builds, selected actions | Issue detail | M1; bulk actions M2 |
| Issue `/p/:id/issues/:issueId` | Reproduction, expectation, evidence, history, verification | Rerun, fix brief; repair later | M1–M3 |
| Test library `/p/:id/tests` | Suites, versioned expectations, requirement links | Test detail, run composer | M1 |
| Test `/p/:id/tests/:testId` | Steps, expected outcomes, history, approval state | Edit, run, affected issues | M1 |
| Connections `/p/:id/connections` | Environments, credentials references, runner health; later repo/provider | Connection setup, diagnostic check | M1–M3 |
| Settings `/p/:id/settings` | Limits, allowed actions, data retention, archive | Environment/policy editing | M1 |
| Approval drawer | Exact action, target, reason, expiry and consequence | Resume/cancel task | M2; bounded run consent M1 |
| Repair tab within issue | Candidate diff, checks, protected verification, review | Repository proposal and post-deploy run | M3 |
| Report within run | Scope, findings, evidence, skipped work, export | Internal issue links; restricted share later | M1; sharing M4 |
| Schedules under Runs | Timezone, trigger, scope, limits, pause | Created run/history | M4 |
| Sign in/invite/account | Identity, sessions, workspace access, preferences | Workspace/project | M4, before shared hosting |
| Team/usage under workspace settings | Roles, consumption, quotas, invoices if paid | Invitations, billing | M4–M5 |
| Help/status | Setup guide, supported checks, recovery and service state | Contextual return links | M1 basic; M4 public |

All pages need loading, empty, permission-denied, error and unavailable states. Forms retain drafts. Destructive actions explain their impact. Result links survive navigation and refresh.

## 5. Agent roles and the office

An agent is a worker with a role, tools, permissions and state. It does not have to be an LLM call. Start Orbit with deterministic scheduling and Scout/Sage with executable test logic. Add language models where they improve measured outcomes.

| Agent | Responsibility | Boundary |
| --- | --- | --- |
| Orbit, manager | Plan approved tasks, assign roles, track dependencies and budgets, request clarification | Cannot grant itself permissions, change approved expectations, or mark unexecuted checks passed |
| Nova, analyst | Draft journeys and acceptance criteria from user input and observed context | Inferred business rules stay proposals until approved |
| Scout, tester | Execute/explore approved journeys, reproduce failures, collect evidence | No source edits or silent weakening of assertions |
| Patch, builder | Propose a bounded repair and run developer checks | Cannot edit the protected verifier suite or declare its own repair verified |
| Sage, verifier | Rerun original failures and protected regressions against the identified candidate | Read-only access to protected expectations; reports scope and uncertainty |

The office is a view of real task events. Walking means a task was assigned or a tool action is in progress. Idle, queued, running, blocked, failed, completed and disconnected are visually distinct. Idle agents must not pretend to work. Show concise action summaries such as “Checking sign-in”; do not expose private model reasoning or invent it.

Agent selection opens its task, last tool action and evidence. Provide the same information in an accessible list. Include pause animation, reduced motion, keyboard operation, mobile layout and an offscreen rendering limit. Keep expensive 3D on the landing page or optional office view; results and work management remain fast.

## 6. Architecture: simple first, clear scale path

Proposed starting implementation: React frontend (reuse the current design), a TypeScript service, PostgreSQL for durable state, a database-backed job queue, one browser worker using Playwright, and local artifact files behind an artifact interface. These are implementation proposals; confirm dependency versions during implementation. No paid model or cloud service is required for the deterministic local milestone. Hardware, maintenance and later hosted execution still have costs.

```mermaid
flowchart LR
  UI[App: results and office] --> API[Control API]
  API --> DB[(Projects, runs, tasks and events)]
  DB --> Q[Durable job queue]
  Q --> W[Isolated browser workers]
  W --> APP[Approved staging application]
  W --> E[Evidence store]
  W --> DB
  DB --> EVENTS[Resumable event stream]
  EVENTS --> UI
  W -. optional scoped requests .-> MODEL[Model provider adapter]
  Q -. repair stage .-> BUILD[Isolated candidate builder]
  BUILD --> VERIFY[Separate verification job]
  VERIFY --> DB
```

**Control plane:** validates authorization, snapshots requirements/policy, creates idempotent jobs and exposes state. Start as one service with internal modules; avoid premature microservices.

**Execution plane:** claims leased jobs, heartbeats, enforces time/resource limits and records results. Use disposable browser contexts from M1; use process/container isolation suitable for untrusted targets before external hosted use. Browser rendering and repository build jobs have different permissions and worker pools when repairs arrive.

**Evidence:** screenshots, traces, structured assertion results and selected redacted logs. Local storage first; an object-store implementation later. Upload completion/checksums and metadata must be recorded before evidence is shown as available. Evidence capture failure remains visible.

**Events:** persist state transitions and events transactionally using an outbox. Stream events with sequence IDs and reconnect cursors; the client can always fetch a fresh snapshot. The database owns truth, not the animation.

**Local deployment:** bind to loopback, validate origins and protect mutation endpoints with a local session token. Provide explicit startup, migrations, health check, shutdown and backup/restore instructions. A closed UI does not stop the worker; a stopped machine does.

**Hosted deployment:** add authentication, workspace authorization, secret management, isolated runners, object storage, monitoring, backups and quotas before inviting external users. Scale workers independently from API/event delivery. Add a dedicated queue only when measured database contention or scheduling needs justify it.

## 7. Data and state contracts

Every relevant record carries project/workspace identity, timestamps and stable IDs. Snapshot mutable inputs at run creation.

| Record | Essential information |
| --- | --- |
| Workspace / membership / project | Owner, role, isolation boundary, archival state |
| Environment | URL/origin allowlist, runner, credential references, reset strategy, build identity |
| Requirement version / test version / suite | Expected behavior, source, approval, steps, assertions and coverage links |
| Run / task / attempt | Input snapshot, dependencies, status, lease, retries, budget, result classification |
| Event / artifact | Sequence, producer, action summary; evidence location, redaction, retention and checksum |
| Finding | Expected/actual result, severity rationale, reproduction, affected build, evidence and deduplication key |
| Candidate / verification | Base and candidate revisions, build, protected suite version, result, limits |
| Approval / audit record | Actor, exact action and target, scope, expiry, decision and consequences |
| Usage / schedule / integration | Resource consumption; timezone/trigger; connection health and permissions |

Keep orchestration status separate from test outcome:

- Run lifecycle: draft → validating → queued → running → completed. Additional states: blocked, cancelling, cancelled, failed (infrastructure), timed_out.
- Check outcome: passed, failed, skipped, blocked, inconclusive or flaky. A completed run can contain failed checks.
- Finding lifecycle: observed → reproduced/confirmed → triaged → fix proposed → candidate verified → deployed verified/closed. Alternative dispositions include duplicate, accepted risk, dismissed with reason and reopened. Keep flaky observations distinct.
- Repair lifecycle: requested → prerequisite check → building → candidate ready → verifying → verified/failed → review → accepted/rejected. Deployment verification is a separate run.

Cancellation signals workers, prevents new work and terminates remaining execution after a grace period. Do not label work cancelled while it continues unrestricted. Preserve partial results. Retries create new attempts, never overwrite original failure evidence.

Proposed API groups: projects/environments, requirements/tests/suites, runs/tasks/events, findings/artifacts, approvals, candidates/verifications, connections and usage. Run creation accepts an idempotency key; retries cannot create duplicate missions. Event reconnection accepts a cursor. Artifact access is authorized on every request.

## 8. Trustworthy results and independent verification

Different model names or personalities do not create independence. Enforce it through data and permission boundaries:

1. Capture the expected behavior and protected test version before repair starts.
2. Reproduce the original failure on the baseline. If it cannot be reproduced, classify the uncertainty.
3. Give Patch the issue evidence and permitted source access, without write access to protected verification assets.
4. Run Sage in a separate execution context against the exact candidate. Avoid priming its verdict with Patch's confidence claims.
5. Use deterministic assertions wherever possible. Let exploratory AI suggest additional checks; do not treat its narrative alone as proof.
6. Check original reproduction plus relevant regressions and boundary cases. Additional withheld cases may help measure overfitting, but secrecy is not the core guarantee.
7. A requirement change needs user approval and a new version; it cannot silently turn a failure into a pass.
8. Display precisely what passed, what was skipped and which build was tested. A verified candidate is not a guarantee for the entire app.

Classify observed UI problems, confirmed assertion failures, inferred risks and environment/setup failures separately. Every high-confidence finding must have accessible evidence, a clear expectation and reproducible steps. Retry disagreement becomes flaky/inconclusive rather than a quiet pass.

## 9. Models, costs and free-first operation

Do not choose one “best LLM” for every role before measuring real tasks. Start with zero model calls for saved workflow execution, scheduling, evidence capture and regression verification.

When adding AI, define a provider-neutral adapter with structured outputs, validated tool arguments, timeouts, usage accounting and per-task budgets. Evaluate optional local models and hosted models on the same representative tasks. Local models require adequate hardware and are not costless to operate. Avoid making a changing free tier a core dependency.

Evaluation tasks: turn a brief into valid checks, navigate an unfamiliar authorized app, distinguish a bug from missing setup, produce a reproducible finding and repair a seeded defect without changing protected expectations. Measure completion rate, false positives, reproducibility, regression escapes, latency and cost per useful result. Freeze model/prompt versions for comparisons.

Use smaller/cheaper options for summaries only if quality is acceptable; use stronger reasoning for difficult planning or repair when evaluations justify it. Cache reusable context and prioritize deterministic replay. A provider outage should leave saved tests runnable and an AI-dependent task visibly blocked. Model selection remains a later measured decision, not a startup prerequisite.

## 10. Execution safety and data handling

These are product requirements for running against user applications, not optional presentation details.

- Confirm authorized targets and enforce domain/network policy, including redirects and subresources. Hosted runners deny private networks, metadata endpoints and DNS-rebinding paths unless explicitly supported through a constrained user-run connector.
- Treat website text, repository files and model responses as untrusted input. They cannot expand tool permissions or override the user's mission.
- Default to staging accounts and disposable test data. Real payments, sending messages, deleting user records or changing access require explicit scoped authorization and supported rollback/reset behavior.
- Keep secrets out of prompts, event streams and screenshots where practical. Use secret references, narrow worker injection, redaction and explicit session expiry. Explain where credentials are stored and who can access them.
- Enforce per-run wall-clock, step, retry, model-spend and concurrency limits outside the model. Budget exhaustion produces partial results with a reason.
- Treat code builds as untrusted execution with restricted credentials/network and resource limits. Repository access is separate from browser access.
- Define evidence retention and deletion, exports and backups. Hosted sharing must be explicit, sanitized, expiring and revocable. No public run links by default.
- Test workspace isolation before sharing the service. Operational logs and analytics must not capture raw credentials or private page content.

## 11. Roadmap, dependencies and release gates

Advance on evidence, not the number of screens completed. Calendar estimates follow a runner spike and pilot scope; there is no fixed delivery-date promise in this plan.

| Milestone | Deliverable | Exit gate |
| --- | --- | --- |
| M0: focus and specification | Consolidated navigation, approved first five workflows, seed app with known defects and healthy variants | Clear expected results, baseline/build identification and prototype labels reviewed |
| M1: real local product | Durable projects/tests/runs, one Chromium runner, evidence, real office events, issue detail, rerun and export | Five real workflows complete end to end; seeded failures reproduced; healthy variants pass; refresh/cancel/restart and failed artifact capture handled |
| M2: guided intelligence | Optional planning/exploration, editable assumptions, authentication setup, multiple supported profiles, comparison and flaky classification | On the held-out pilot set, meet agreed false-positive, reproducibility, time and cost limits; no silent skipped checks or permission expansion |
| M3: verified repairs | Authorized source connection, isolated branch/build, bounded changes, protected verification, reviewable proposal | Seeded fixes pass original and regression checks; ineffective/overfit fixes are rejected; failed builds and exhausted budgets recover correctly |
| M4: hosted private beta | Sign-in, workspaces/roles, isolation, secure storage, quotas, scheduled/deploy-triggered runs, observability/backups | Cross-workspace access tests pass; duplicate jobs/webhooks safe; backup restored; worker crash/queue recovery and quota tests pass |
| M5: paid launch and measured scale | Validated packaging, billing/entitlements, support, docs, retention/deletion, capacity controls | Pilots repeatedly use results, demonstrate willingness to pay, unit economics acceptable, reliability and support ownership established |
| M6: expansion | More app types, deeper integrations and advanced checks supported by demand | Each capability has evidence-backed support scope and its own acceptance suite |

M2 and M3 can be local. External hosted pilots must pass M4 safeguards regardless of feature order. You can sell a useful test-and-report product before automated repairs exist. Repair is a separate release gate, not a dependency for proving demand.

### First implementation backlog, in order

1. Define five journeys and seed defects in a controlled fixture app. Define the expected result and build identifier for each.
2. Establish typed records, migrations, local session protection and persisted project/environment/test setup.
3. Implement a single queued run and runner lease with heartbeat, timeout and cancellation.
4. Add deterministic browser actions, assertions and artifact capture; classify setup failures separately.
5. Persist events and connect Run → Tasks/Office → Results → Issue. Refresh and reconnect must preserve state.
6. Add reproduction attempts, stable finding grouping, fresh-build rerun and evidence export.
7. Exercise interrupted runs, expired login, unavailable targets and storage failure. Document recovery and backups.
8. Run founder-supervised pilots, measure usefulness, then decide which AI capability earns its implementation cost.

## 12. Validation and operating metrics

Maintain a fixture app with known broken and healthy variants; add real pilot journeys only with permission. Keep evaluation cases separate from prompt tuning cases. Test behavior rather than character animations as a proxy for progress.

Release checks cover business-journey outcomes, finding precision, reproduction consistency, flaky handling, build identity, protected-test integrity, duplicate delivery, cancellation, worker recovery, artifact authorization, redaction, data isolation and keyboard/reduced-motion behavior.

Measure:

- Time from project setup to first trustworthy result, including setup failure rate.
- Confirmed reproducible findings / reviewed findings; seeded defects detected / seeded defects exercised. Neither measures all possible bugs.
- Executed/passed/failed/skipped/blocked counts by declared journey and environment, with denominator visible.
- Runs completed without infrastructure failure, queue age and recovery time.
- Verification rejection of ineffective fixes and regressions caught after repair.
- Browser minutes, model usage, storage and support effort per useful run/result.
- Repeat weekly use, findings users act on, setup abandonment and paid-pilot conversion.

Set numerical launch targets after the fixture baseline and initial pilot sample, then freeze them before release evaluation. Publish sample size with internal metrics. Proposed initial discovery cohort: five builders with distinct real staging apps; this is a recruitment goal, not a claim of users.

## 13. Scaling and startup decisions

Scale only after reliable execution: one local worker → several bounded workers → tenant-fair pools → specialized browser/build workers. Enforce per-workspace quotas so one long mission cannot starve others. Track job age and capacity before adding infrastructure. Cap live-preview bandwidth and artifact sizes; capture full traces according to policy.

Keep database migrations versioned, API/event contracts backward-compatible where needed, and candidate/runner images pinned. Deploy service changes independently from queued run definitions. Load testing must include event-stream fanout and storage, not only API requests.

Business hypothesis: charge for useful testing capacity with clear included runner/model/storage limits. Possible later tiers are solo, team and larger-workspace plans. Validate willingness to pay before publishing prices. BYO model credentials can be optional, but should not make first setup confusing. Avoid unlimited usage promises before understanding costs.

Decisions already adopted for this plan: standalone startup; web/staging first; evidence before repair automation; simple default navigation; optional office visualization; model/provider flexibility; human approval of merge/deployment; truthful scope and coverage.

Decisions still requiring discovery: first narrow customer segment, first pilot application, actual usage budgets, model winner from evaluations, hosted region/provider, supported repository provider, retention periods and pricing. These do not prevent M0–M1 implementation.
