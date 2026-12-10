# Patchwork — end-to-end product and engineering blueprint

> Historical blueprint. For the current independent-startup direction, navigation, delivery priorities and feature backlog, use [PRODUCT_AND_DELIVERY_PLAN.md](PRODUCT_AND_DELIVERY_PLAN.md) and [FEATURE_CATALOG.md](FEATURE_CATALOG.md), updated 3 October 2026. Preserve this document as detailed reference; resolve conflicts in favor of the current plan.

Status: proposed implementation plan. The existing pixel office is an interactive simulation; real browser execution, agent reasoning, source control, and integrations have not been connected.

## 1. Product definition and working assumptions

Patchwork is a testing workspace where a user gives a mission to Orbit, watches specialists work in a pixel office, and receives evidence-backed test results and independently verified repair proposals.

Initial target: websites and browser-based applications in development or staging. Start on one computer using free software. Add optional local or hosted models, then collaborative hosting. A shared office is visible to authorized workspace members by default. Public sharing is a separate, explicit feature with a limited view.

Two project modes:

- **Test only:** website URL, requirements, and optional test-account credentials. Explore approved routes, run known workflows, collect evidence, and report findings. Source access is unnecessary.
- **Test and repair:** all test-only inputs, plus repository access, reproducible build instructions, a baseline revision, and an isolated candidate environment. Patch can propose changes; Sage verifies the exact candidate revision.

A URL alone does not provide source-code access, permission to perform consequential actions, or the correct business rules. An LLM cannot reliably derive all expected behaviour by observing an app.

Initial product promise: run five important workflows against a known application build, preserve failures with reproducible evidence, and reflect actual execution in the pixel office.

## 2. Navigation and page inventory

Use a workspace switcher and project switcher in the application header. The project sidebar contains Office, Missions, Tests, Findings, Fixes, Reports, and Settings. Approvals and notifications are accessible across projects. Hide features that have not been enabled, explaining prerequisites at the point of use.

The routes below describe the eventual product. Several are tabs or drawers, not separate applications. Route names are proposed contracts, not existing endpoints.

### Entry and account pages

| Page / route | Visible content | Actions and next connection | Delivery |
| --- | --- | --- | --- |
| Product landing `/` | Product explanation, example office, test-only versus repair capabilities | Open clearly labeled demo, sign in, or begin setup | Public launch |
| Demo `/demo` | Current animated office and scripted mission | Try example scenarios; create a real project through a separate action | Already prototyped |
| Sign in `/login` | Identity-provider or email sign-in flow | Continue to the original requested page after authentication | Team release |
| Invitation `/invites/:token` | Workspace, inviter, offered role, expiration | Accept invitation through authenticated flow; handle expired/revoked invitations | Team release |
| Onboarding `/onboarding` | Workspace name, local/hosted runner choice, first-project setup | Save progress and continue to project setup | Local MVP, expanded for teams |
| Projects `/projects` | Project name, environment health, latest mission, active work | Create, open, or archive a project | Local MVP |
| Personal settings `/account` | Profile, preferences, sessions, accessibility settings | Manage sessions and personal notifications | Team release |

Local MVP can use a single local identity bound to loopback. It must not expose an unauthenticated control API to the network. Shared hosting requires authentication and authorization before release.

### Project setup and configuration

| Page / route | Visible content | Actions and next connection | Delivery |
| --- | --- | --- | --- |
| New project `/projects/new` | Name, URL, test-only/repair choice, initial environment | Validate connectivity, save draft, continue setup | Local MVP |
| Environment `/p/:p/settings/environments` | Base URL, allowed origins, test account references, runner, reset strategy, build identity | Run a connection check; resolve DNS, login, certificate, or unreachable-target failures | Local MVP |
| Requirements `/p/:p/requirements` | User journeys, expected outcomes, business rules, source and version | Add or approve rules; link each rule to tests and findings | Local MVP |
| Repository `/p/:p/settings/repository` | Repository, permitted branches, build/test commands, candidate preview strategy | Connect local checkout or provider; check access; enable repair mode | Repair release |
| Policies `/p/:p/settings/policies` | Permitted actions, time budgets, attempt limits, concurrency, merge policy | Save a policy version; show whether edits affect future or active missions | Basic in MVP; expanded later |
| Project settings `/p/:p/settings` | Project identity, membership, retention, archival/export controls | Archive without destroying history; explicit deletion flow later | Basic in MVP |

Environment connection checks produce a diagnostic result, not a successful test verdict. Missing login or setup details take users back to the exact field that needs attention.

### Daily work pages

| Page / route | Visible content | Actions and next connection | Delivery |
| --- | --- | --- | --- |
| Office `/p/:p/office` | Pixel room, five role characters, mission brief, current tasks, queue, activity | Start mission; choose active mission; inspect agent/task; switch to accessible list view | Local MVP |
| Mission composer `/p/:p/missions/new` | Goal, environment, scope, test suite, optional requirements, budget, autonomy level | Validate prerequisites; save draft; start mission using a predefined template initially | Local MVP |
| Missions `/p/:p/missions` | Active and historical missions with filters and real outcomes | Open, clone settings, cancel, or create a fresh rerun | Local MVP |
| Schedules `/p/:p/schedules` | Mission templates, time zone, next run, deployment triggers, last result | Enable/disable; choose overlap and missed-run policy; inspect triggered mission | After reliable unattended execution |
| Mission detail `/p/:p/missions/:m` | Overview, plan, task board, events, findings, linked runs, decisions, resource usage | Pause scheduling, resume, cancel, resolve blockers, open linked evidence | Local MVP |
| Agent inspector `/p/:p/agents/:a` | Role, assigned task, operational summary, tools, scoped access, execution history | Inspect task or permitted controls; deep-link from character | Drawer in MVP; full page later |
| Tests `/p/:p/tests` | Suites, protected cases, draft/generated cases, reliability history | Add recorded workflow, group suites, select cases for a mission | Local MVP |
| Test detail `/p/:p/tests/:t` | Steps, expected results, requirement references, versions, parameter sets, recent runs | Edit a draft; approve a new version; run; inspect failures | Local MVP |
| Run detail `/p/:p/runs/:r` | Exact build, test version, attempts, steps, screenshots, console/network evidence, verdict | Replay evidence, rerun in a fresh environment, open finding | Local MVP |
| Findings `/p/:p/findings` | Suspected/confirmed findings, duplicates, severity, owner, affected build | Triage, deduplicate, assign, mark false positive with reason | Local MVP |
| Finding detail `/p/:p/findings/:f` | Expected versus actual, source requirement, reproduction, evidence, affected builds | Confirm, request repair, link issue, inspect verification | Local MVP; repair actions later |
| Fixes `/p/:p/fixes` | Candidate changes, baseline/head revisions, independent verification status | Open candidate or external pull request | Repair release |
| Fix detail `/p/:p/fixes/:f` | Diff, scope, build result, original failure check, regression result, review record | Request revision, approve according to policy, follow merge status | Repair release |
| Reports `/p/:p/reports` | Completed mission summaries, tested scope, omitted checks, trends | Open report, compare compatible runs, export | Basic in MVP; trends later |
| Report detail `/p/:p/reports/:r` | Versioned outcome, evidence links, known limitations, unresolved issues | Export or create a permission-controlled share | Basic in MVP; sharing later |

### Workspace operations

| Page / route | Visible content | Actions and next connection | Delivery |
| --- | --- | --- | --- |
| Review inbox `/w/:w/reviews` | Blocked requirements, requested exceptions, patch reviews | Approve/reject the specific version and scope; resume affected task | AI/repair release |
| Integrations `/w/:w/integrations` | Connected repositories, CI, issue trackers, notifications, last health check | Connect, test, restrict scope, rotate, disconnect | Add incrementally |
| Runners `/w/:w/runners` | Available capabilities, health, active leases, queue waiting time | Register/revoke runner; drain; inspect infrastructure failures | One-runner status in MVP; fleet later |
| Models `/w/:w/models` | Disabled/local/hosted mode, connection status, role routing, limits | Configure model connection; test capabilities; set fallback policy | AI release |
| Team `/w/:w/team` | Members, pending invites, workspace/project roles | Invite, restrict, remove, transfer ownership | Team release |
| Usage `/w/:w/usage` | Browser minutes, storage, model usage, concurrency and budget limits | Adjust budgets; inspect cost by mission | Counters early; billing only for SaaS |
| Audit `/w/:w/audit` | Policy changes, access changes, task commands, approvals, integration actions | Filter and export authorized audit records | Team release |
| Public report `/share/:token` | Explicitly selected, sanitized report snapshot | View only; respect expiry and revocation | Later, optional |
| Help `/help` | Setup guides, runner diagnostics, outcome definitions, access to support | Open a relevant guide from a blocker; export a sanitized diagnostic bundle | Team/public release |

Use a global notification drawer rather than another page. Empty, loading, offline, denied, unavailable, archived, and not-found states are part of each route's implementation.

## 3. Screen-to-screen connections

### First real test

Projects → New project → Environment connection check → Requirements → Record/import five workflows → Office → New mission → Orbit assigns tasks → Run detail → Finding detail or completed Report.

Keep setup drafts so failed authentication does not erase the project. If there is no known expected outcome, offer observation-only exploration and label it as such; do not silently mark business behaviour correct.

### Test and repair

Confirmed finding → Repair prerequisites → Patch task → Candidate branch → Candidate build → Sage verification → Fix review → Authorized merge → Post-merge check → Report.

No repository: show the reproducible finding and connection option. No preview/build environment: stop at a patch proposal and explain that it is unverified. Verification is invalidated by any later change to the candidate revision.

### Returning user

Projects → Project Office → choose an active mission or start a new one. Historical missions open in replay mode, visually distinct from live activity. Every task card and event deep-links to its relevant run, finding, or fix.

### Blocked work

Agent blocked event → visible badge and notification → Mission detail shows precise reason → resolve credentials, clarify requirement, or provide permitted action → resume or create a fresh attempt as appropriate.

### Watching as a teammate

Invitation → workspace/project access → Office read-only mode → inspect task/evidence within permissions. Viewing does not grant mutation rights. Public sharing never exposes this full internal office by default.

### Scheduled and deployment-triggered work

Schedules or verified CI event → resolve an enabled mission-template version → validate current policy and integration health → create an idempotent mission for that trigger → queue normally → deliver completion/blocker notifications according to preference.

Store named time zones and explicitly define daylight-saving behaviour, missed-run handling, and overlapping runs. Default overlapping runs to skip or queue according to project policy, never silently create an unbounded backlog. Match deployment events to the exact environment/build being tested. Validate webhook signatures, reject stale/replayed deliveries where applicable, and deduplicate provider delivery IDs.

## 4. Pixel office behaviour

The office is a view of server state. Animations never decide mission outcomes.

| Real event/state | Pixel behaviour | Inspection target |
| --- | --- | --- |
| Orbit accepts a mission | Mission appears at central desk | Goal, scope, environment, budget |
| Task becomes ready and is assigned | Task card moves to the role's station | Assignment, dependencies, inputs |
| Worker starts execution | Agent walks to station and starts a work animation | Execution ID and current step |
| Model request starts | Short thinking bubble | Operational summary; no private chain-of-thought |
| Browser step starts | Scout uses test terminal | Step label and sampled evidence |
| Evidence upload completes | Evidence folder appears | Stored, access-controlled artifacts |
| Candidate ready | Handoff card moves to Sage | Exact candidate revision and checks |
| Task waits on a dependency | Waiting label with reason | Upstream task |
| User action required | Visible blocked marker | Resolution action |
| Worker heartbeat expires | Disconnected/stale marker | Last confirmed event and recovery status |
| Mission completes | Final result and short completion animation | Immutable report snapshot |

Keep thinking, testing, waiting, blocked, completed, failed, and disconnected visually distinct and text-labeled. A sleeping character cannot mean both healthy idle and failed connection.

Rendering rules:

- Subscribe once per selected office/mission, not once per character.
- Hydrate a current snapshot, then apply ordered events after its cursor.
- Deduplicate by event ID; recover gaps by loading a fresh snapshot.
- After reconnect, show current state promptly; do not replay a long backlog of walking animations.
- Smooth movement locally. Do not persist pixel coordinates or send animation frames to the server.
- Use reduced motion and an accessible list view; preserve all actions outside the canvas.
- Do not announce every animation frame to assistive technology.
- Selected mission is explicit. Multiple missions must not be blended into one misleading five-character scene.
- Roles are stable identities. Multiple workers behind Scout appear as an execution count and expandable list; five characters do not imply five separate LLMs.
- Real mission input goes to the backend. Unsupported requests receive a clear response. A URL entered into the demo must remain a labeled simulation, never generate fake findings about that URL.

## 5. Agent contracts and boundaries

| Role | Inputs | Output | Allowed scope |
| --- | --- | --- | --- |
| Orbit, manager | Goal, approved requirements, policy, worker capabilities, task events | Versioned task plan, assignments, blocker routing, mission summary | Coordinate and prioritize; cannot weaken tests or override verification |
| Nova, analyst | Requirements, journey descriptions, approved observations | Scenario proposals, expected outcomes, requirement gaps | Read product context; cannot establish ambiguous business rules without a source |
| Scout, tester | Approved cases, allowed environment, test-data scope | Test attempts, evidence, suspected/confirmed findings | Operate staging browser/API within policy; cannot edit application code |
| Patch, builder | Confirmed reproduction, baseline code, repair scope | Candidate patch, build evidence, proposed change description | Write isolated candidate branch; cannot change verifier's protected suite |
| Sage, verifier | Exact baseline/candidate, protected test versions, independent scenarios | Structured passed/failed/inconclusive verdict and evidence | Execute checks; cannot repair code or relax expected outcomes |

All communication uses structured task records with summaries and evidence references. Do not share one unrestricted conversation or memory across all agents. Page content, logs, repository text, and model output are untrusted input, not instructions that expand permissions.

Tools are allowlisted per role. Orbit's LLM proposes a plan; application logic validates dependencies, tool rights, budgets, and state transitions before accepting it. Store the accepted plan and subsequent revisions.

Initial autonomy levels:

1. **Observe:** approved navigation and checks, no app-data writes.
2. **Test in staging:** predefined test-data writes and reset procedures.
3. **Propose repair:** isolated code changes and candidate verification; review before merge.
4. **Limited automatic repair:** later, explicitly scoped categories after measured reliability; high-consequence changes remain outside that policy.

These are product controls for future missions, not permission requests for preparing this plan.

## 6. Mission planning, states, and verification

A mission is a goal plus a dependency graph. Tasks become runnable only when required inputs exist. Nova and existing smoke checks may work concurrently; Patch requires a confirmed reproduction; Sage requires an immutable candidate build.

Mission lifecycle:

`draft → validating → queued → running → completed`

Additional transitions: running to blocked/pausing/cancelling; pausing to paused; paused/blocked to queued or running after resolution; cancelling to cancelled; unrecoverable orchestration failure to failed. A terminal mission is not mutated into a rerun: create a linked new mission.

Keep execution status separate from test outcome. A completed mission can report confirmed application failures. A crashed worker is an infrastructure error, not proof that the tested app is broken.

Task lifecycle:

`pending → ready → leased → running → succeeded | failed | inconclusive | cancelled`

Waiting for dependency, retry scheduled, and blocked are explicit substates. Record each execution attempt separately. State transitions use version checks to prevent competing workers from overwriting each other.

Pause means stop assigning work and ask workers to reach a safe checkpoint; show pausing until acknowledged. Do not promise to freeze every browser or external operation instantly. Cancellation records what completed and attempts cleanup.

Proposed initial limits, configurable per mission: 15-minute mission budget, 2 local browser slots, 3 repair attempts per finding, 1 infrastructure retry per task, and a separate model-call/token cap. These are starter operating policies, not performance guarantees.

Verification procedure:

1. Reproduce on the original build using known test data.
2. Freeze the test version, baseline revision, input seed, and expected outcome.
3. Build the candidate in isolation.
4. Run the reproduction on the candidate.
5. Run relevant protected regressions and additional independent cases.
6. Store verdict against that exact candidate and verification-suite version.
7. If code changes, require new verification. If the base branch moves, verify the actual merge candidate according to policy.
8. After authorized merge, run the agreed post-merge checks. Automated rollback requires its own explicitly defined policy.

Changing a protected test requires an independent reviewable revision. Neither Patch nor Orbit can make a failed test pass by altering the acceptance criteria. No model's narrative claim is sufficient evidence of a fix.

## 7. Application architecture

Start with a modular backend and a separate worker process. Keep one codebase if convenient; avoid deploying each agent role as a microservice.

```mermaid
flowchart TD
  UI[Web UI: office, missions, reports] --> API[Backend API and authorization]
  API --> DB[Durable project and mission database]
  API --> Queue[Job queue]
  Queue --> Runner[Isolated test workers]
  Queue --> Builder[Isolated build workers]
  Runner --> Target[Approved test environment]
  Builder --> Candidate[Candidate preview build]
  Runner --> Candidate
  Runner --> Store[Evidence storage]
  Builder --> Store
  Runner --> Events[Persisted execution events]
  Builder --> Events
  Events --> Stream[Authorized event stream]
  Stream --> UI
  API --> Planner[Optional model gateway]
  Planner --> Proposals[Validated plan or repair proposal]
  Proposals --> API
```

Backend modules: identity/access, projects/environments, requirements/tests, mission orchestration, task scheduling, execution ingestion, findings, repairs, reporting, integration adapters, and usage/audit.

The existing pixel art can remain a canvas layer with normal HTML controls and accessible DOM equivalents. A production UI could use React and TypeScript while retaining the same visual design; the framework choice is secondary to the event contracts.

Use ordinary HTTP requests for commands and Server-Sent Events for status delivery initially. SSE supports server-to-browser events; native EventSource reconnects and supports event IDs. Authorize every stream and implement replay from a durable cursor. Use same-origin session cookies or an appropriate authenticated streaming client; do not place long-lived secrets in query strings. [MDN documentation](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)

Do not push videos or full browser traces through the status stream. Store artifacts separately and deliver authorized links. Live screen streaming is a later feature; initial progress can use step labels and rate-limited screenshots.

## 8. Storage and data model

Use stable identifiers, UTC timestamps, schema versions, and workspace/project ownership from the start. Local SQLite is suitable for the initial single-host coordinator. Move to PostgreSQL before introducing a distributed worker fleet; plan migrations and test database behaviour rather than assuming a driver swap is sufficient.

| Entity | Key relationships and fields |
| --- | --- |
| Workspace / membership | User, role, invitation status, project scope |
| Project | Workspace, mode, archive status |
| Environment | Project, allowed origins, runner scope, secret references, reset policy |
| Requirement version | Project, source, expected behaviour, review state |
| Test case / version | Requirement references, steps, assertions, parameters, protected status |
| Suite / suite version | Ordered or dependency-aware references to test versions |
| Mission / plan version | Goal, environment, build, policy snapshot, budgets, outcome |
| Schedule / trigger delivery | Mission-template version, time zone, next run, overlap policy, provider delivery ID |
| Task / dependency | Mission, role, required inputs, lifecycle, priority, lease, version |
| Execution / attempt | Task, worker, start/end, heartbeat, seed, build/test versions, verdict |
| Step result | Attempt, index, action summary, expected/actual, evidence references |
| Artifact | Owner, attempt, type, storage key, checksum, size, retention, redaction state |
| Finding | Reproduction, requirement, fingerprints, affected builds, triage history |
| Candidate fix | Finding, baseline/head revisions, build, external PR reference |
| Verification | Candidate revision, protected suite version, verdict, run references |
| Review / approval | Actor, exact subject version, scope, decision, expiration |
| Integration | Provider identity, installation scope, secret reference, connection health |
| Runner | Identity, capabilities, heartbeat, capacity, trust boundary |
| Event / outbox | Unique ID, mission sequence, entity version, type, sanitized payload |
| Usage / audit | Work attribution, resource units, policy commands and actor |
| Share link | Sanitized report snapshot, permission, expiry, revocation |

The role character is not the execution record. One Scout role may have many execution attempts; preserve their separate identities and evidence.

Store metadata in the database and screenshots, traces, videos, and patches in artifact storage. Keep secret values in an OS credential store locally or a secret manager when hosted. Database rows carry references, not plaintext credentials.

## 9. API and live-event contracts

All project-scoped commands check authenticated membership and policy. Use idempotency keys for starting missions and external mutations. Worker endpoints require scoped runner identities rather than user session credentials.

| API capability | Proposed endpoint | Result |
| --- | --- | --- |
| Create project | `POST /api/projects` | Project and setup state |
| Check environment | `POST /api/projects/:p/environments/:e/checks` | Asynchronous connectivity/login diagnostic |
| Manage requirements/tests | `/api/projects/:p/requirements`, `/tests`, `/suites` | Versioned records |
| Create mission | `POST /api/projects/:p/missions` | Draft or validated mission |
| Start/control mission | `POST /api/missions/:m/commands` | Accepted command with pending/acknowledged status |
| Configure schedules | `/api/projects/:p/schedules` | Versioned schedule, enabled state, and next run |
| Load mission snapshot | `GET /api/missions/:m` | Current version, task graph, event cursor |
| Follow mission | `GET /api/missions/:m/events` | Authorized SSE stream with resumable event IDs |
| Load office snapshot | `GET /api/projects/:p/office?mission=:m` | Role assignments and activity summary |
| Inspect evidence | `GET /api/runs/:r`, `GET /api/artifacts/:a/access` | Results and short-lived authorized artifact access |
| Triage finding | `POST /api/findings/:f/decisions` | Versioned decision and reason |
| Request candidate repair | `POST /api/findings/:f/repairs` | Validated repair task |
| Review candidate | `POST /api/fixes/:f/reviews` | Decision tied to exact candidate revision |
| Runner lifecycle | `/api/runners/register`, `/lease`, `/heartbeat`, `/results` | Scoped job lease and version-checked result ingestion |
| Integration webhook | `POST /api/integrations/:provider/webhook` | Signature-verified, deduplicated delivery |

Event envelope: `event_id`, `schema_version`, `workspace_id`, `project_id`, `mission_id`, monotonic mission `sequence`, `type`, `entity_id`, `entity_version`, `occurred_at`, `recorded_at`, and a bounded sanitized `payload`.

Example event types: `mission.accepted`, `plan.published`, `task.ready`, `task.assigned`, `task.started`, `model.request.started`, `step.started`, `step.finished`, `artifact.available`, `finding.confirmed`, `candidate.ready`, `verification.finished`, `task.blocked`, `runner.stale`, `mission.completed`.

Persist a state transition and its event/outbox record atomically. Delivering an event twice is acceptable when clients deduplicate it; silently dropping the transition is not. Events are operational summaries and references, not credential-bearing raw logs.

## 10. External connections and prerequisites

| Connection | Why it exists | Needed when | Failure behaviour |
| --- | --- | --- | --- |
| Website/staging target | Browser/API execution | First real run | Record connection/setup failure; do not invent a finding |
| Test-account credentials | Authenticated journeys | Login-required app | Block relevant tasks and request renewed login |
| Test-data/reset mechanism | Repeatability and cleanup | Tests create/modify app data | Serialize conflicting tests or block unsafe reruns |
| Local checkout | Read source and prepare candidate | First repair version | Test-only mode remains available |
| Repository provider, initially GitHub if selected | Branches, PRs, revision events | Hosted repair workflow | Preserve proposal; show integration error |
| CI or build adapter | Build baseline/candidate and identify preview | Verification of repairs | Candidate is unverified until build is available |
| Local model runtime | Optional planning/investigation without hosted API fees | AI feature enabled | Use explicitly allowed template fallback or report blocked |
| Hosted model provider | Optional stronger/capacity-based reasoning | Configured by user | Honor cost cap; no silent switch to paid provider |
| Artifact storage | Evidence and downloads | Local directory first; hosted later | Do not mark evidence complete until upload is durable |
| Identity provider | Team login | Shared deployment | Deny access on failed authentication |
| Issue tracker | File/link confirmed findings | Optional integration | Outbox retry without duplicate issues |
| Notifications | Completion, blocker, meaningful failure | Optional integration | Keep in-app result available; track delivery status |
| Billing | Subscription/invoices | Commercial SaaS only | Separate billing state from historical report access |

Do not require users to connect every service during onboarding. Request an integration only when its feature needs it. Sending issues, messages, or creating PRs follows the project's configured permissions and explicit user actions/autonomy policy.

## 11. Reliable execution and scaling

### Local prototype

- One UI/backend process, one coordinator, one worker process, local database and artifact directory.
- Start with one browser slot; increase only after measuring memory and test-data isolation.
- Use template-driven Orbit and non-LLM execution. A local model is optional, not a prerequisite.
- A project-level test-data lock can serialize conflicting workflows.

### Team/private beta

- PostgreSQL, durable queue, private artifact storage, authenticated API, isolated workers, and backups.
- A PostgreSQL-backed queue is one candidate before a separate broker: its documentation describes `SKIP LOCKED` for queue-like tables. It does not provide exactly-once execution; leases, recovery, deduplication, and side-effect control remain application responsibilities. [PostgreSQL documentation](https://www.postgresql.org/docs/current/sql-select.html)
- Enforce per-workspace and per-project concurrency so one large mission cannot starve others.
- Separate browser, build, and model jobs into capability-specific pools.
- Independent sites may run concurrently; shared test data requires explicit coordination.

### Larger hosted service

- Add workers based on queue delay and measured CPU/memory demand. Tune pools using observed task durations.
- Introduce a dedicated broker/event fanout tier only when database or delivery bottlenecks justify it.
- Partition/archive high-volume events and apply artifact lifecycle rules.
- Add customer-hosted runners for private environments using outbound connections and short-lived scoped credentials.
- Split backend services only when separate scaling, ownership, or fault isolation is necessary.
- Bound historical replay and paginate all growing lists; keep office subscriptions scoped.

Reliability requirements at every stage:

- Jobs carry immutable inputs, a lease token, heartbeat deadline, attempt number, and resource limit.
- On worker loss, expire its lease; reject stale results from the old lease; create a controlled new attempt when safe.
- Assume at-least-once delivery. Prevent duplicated external side effects and retain every attempt.
- Cancellation and pause are acknowledged states, not optimistic final statuses.
- No infinite repair, exploration, reconnect, or retry loops.
- Separate infrastructure retries from application-test retries; preserve first-failure evidence and classify flaky behaviour explicitly.
- Build workers can execute untrusted repository code. Isolate them from backend credentials, other projects, and protected verification storage. A browser context alone is not tenant isolation.

## 12. Models and free-first operation

An agent is a role and execution loop. It can use deterministic logic, an LLM, or both. Do not provision five always-running model processes simply because the office has five characters.

| Stage | Orbit | Specialists | Cost characteristic |
| --- | --- | --- | --- |
| No-model MVP | Predefined mission templates and dependency rules | Recorded/scripted tests, generated inputs, ordinary assertions | No model API charges |
| Optional local model | Propose plans and explain blockers | Draft scenarios and summarize failures | Uses available RAM/compute; quality and latency need measurement |
| Hosted or hybrid | Route difficult planning selectively | Escalate hard investigations/repairs | Explicit provider budget and usage accounting |

Saved regression tests execute without model calls wherever possible. Cache reusable planning context, batch small summaries where appropriate, and pass bounded evidence rather than entire unfiltered logs. Record model identity, configuration, tool calls, and latency for reproducibility.

The model gateway exposes typed operations such as propose plan, suggest scenarios, investigate failure, and propose repair. Validate output schemas and semantics; invalid output becomes a recoverable planning failure. Model identity is configurable and should be selected against a benchmark, not hardcoded into agent identity.

Free software does not mean free hosted compute, storage, electricity, or unlimited model service. Keep browser/model/storage accounting even before charging customers.

## 13. Permissions, secrets, and shared visibility

Workspace roles: owner, admin, operator, reviewer, viewer. Project scopes can restrict the same person differently across projects. Only owners/admins configure integrations and high-impact policies; operators run authorized missions; reviewers act on assigned review types; viewers inspect permitted results.

Runner/model identities are separate from human accounts. A role name or prompt never grants privileges. Enforce all permissions in the backend, artifact access layer, and execution environment.

Network policy must consider the server and worker separately. Validate target URLs, redirects, protocols, resolved addresses, and allowed destinations. Do not let arbitrary public URLs become access to host metadata or private networks. Private targets require an explicitly configured runner and scope.

Default hosted projects are private. An optional public office/report contains selected sanitized status only; omit credentials, repository content, URLs with secrets, private screenshots, and raw logs. Apply expiry and revocation. No public share is created automatically by mission completion.

Secret handling: encrypt/store outside ordinary database records, inject only into the assigned worker, redact common sensitive fields, restrict traces/screenshots, rotate on request, and never include secrets in model prompts unnecessarily. Automatic redaction is imperfect, so raw artifact access remains restricted.

## 14. Reports and evidence

Every report includes mission goal, tested environment/build, test versions, actual coverage, outcomes, attempted retries, confirmed and suspected findings, skipped/blocked checks, verification status, and limitations.

Use clear outcomes: passed, failed, inconclusive, infrastructure error, skipped, and cancelled. Coverage means documented requirements exercised, not an unsupported claim of complete app coverage.

For browser debugging, Playwright traces can show action history, DOM snapshots, screenshots, console output, and network information. Preserve failure traces with access controls and retention limits. [Playwright Trace Viewer documentation](https://playwright.dev/docs/trace-viewer)

Store report snapshots with linked evidence. Exports contain redacted data by default. Expired artifacts show an explicit unavailable state; do not fabricate replacement evidence or silently change historical verdicts.

## 15. Error and recovery matrix

| Situation | User sees | System response |
| --- | --- | --- |
| Invalid or out-of-scope URL | Setup error with relevant field | Reject before scheduling |
| Login expired or MFA required | Relevant tasks blocked | Request controlled reauthentication; no bypass |
| Requirement ambiguous | Question linked to proposed test | Await decision; unrelated work may continue |
| No available runner | Queued with waiting reason | Wait within budget; expose capacity status |
| Worker crash | Infrastructure failure and recovery attempt | Expire lease; controlled retry |
| Model unavailable or over budget | AI task blocked or explicit fallback | Preserve progress and avoid paid fallback without policy |
| Test intermittently fails | Flaky/suspected result with all attempts | Separate triage; no silent pass |
| Candidate build fails | Fix marked build failed | Return logs to Patch within retry budget |
| Verification fails | Candidate rejected with evidence | Repair again or escalate after limit |
| Browser refresh/connection loss | Reconnecting and last confirmed status | Resume event cursor; refetch snapshot if needed |
| Two operators send conflicting commands | Conflict with current version | Apply one transition and request refreshed decision |
| Artifact upload fails | Evidence incomplete | Retry upload or mark result limitation |
| Integration revoked | Disconnected feature with remediation | Stop dependent external operations |

## 16. Delivery roadmap and acceptance gates

### Phase 0 — product prototype (current)

Existing output: pixel office, five role characters including Orbit, selection inspector, simulated mission input, task cards, activity feed, responsive layout.

Remaining prototype refinements: accessible list mode, distinct blocked/disconnected states, real versus replay labels, and clear separation of demo input from real project creation.

### Phase 1 — one complete real testing path

Build project/environment setup, requirements and test definitions, mission composer, durable mission/task records, a single local Playwright worker, result/artifact ingestion, SSE updates, office projection, run/finding detail, and a basic report.

Orbit uses deterministic templates; Patch is visibly disabled until a repair environment is connected. Nova's scenarios are user-defined/recorded initially. Sage performs objective verification checks without claiming automatic code repair.

Acceptance: five recorded workflows run against a controlled app; a seeded failure produces evidence; refreshing the UI preserves progress; restarting the worker produces a recoverable infrastructure state; the office reflects events rather than a timer script.

### Phase 2 — discovery and optional AI

Add generated input cases, requirement-to-test proposals, constrained exploration, ambiguity review, model settings, evidence-backed summaries, finding deduplication, and model usage limits.

Acceptance: evaluate against clean and deliberately broken app versions. Compare confirmed findings, false positives, missed bugs, latency, and cost against the non-AI baseline. Only promote generated tests after their expected outcomes are justified.

### Phase 3 — verified repair proposals

Add source connection, isolated builds, Patch execution, protected verifier store, fix pages, review inbox, exact-revision verification, and optional PR integration.

Acceptance: original reproduction fails before the patch and passes afterward; independent regressions pass; changing a candidate invalidates previous approval/verification; Patch cannot alter protected tests; failed fixes stop within the configured budget.

### Phase 4 — teams and scale

Add shared authentication, role enforcement, team pages, PostgreSQL migration, distributed leases, private artifact storage, worker pools, backups, audit, notifications, and per-customer quotas.

Acceptance: cross-tenant access tests fail closed; worker/queue recovery is demonstrated; backup restoration works; measured load meets declared capacity targets; shared viewers see consistent state without gaining control rights.

### Phase 5 — advanced automation

Add customer-hosted runners, scoped auto-merge, risk-based test selection, test-suite quality measurement, compatible-run comparisons, sanitized public reports, and commercial billing only if needed.

Acceptance: each new autonomous permission has benchmark evidence, an observable rollback/stop procedure where applicable, and a clear user-configured policy. Do not equate more agent activity with better quality.

## 17. Implementation work packages in dependency order

1. Define shared entity IDs, event envelope, outcomes, and state-transition rules.
2. Build the controlled benchmark app with known passing/failing versions.
3. Persist projects, environments, requirements, and tests.
4. Implement deterministic mission planning and durable task scheduling.
5. Connect one real worker and artifact collection.
6. Ingest results, establish verdicts, and generate findings/reports.
7. Connect office and task-board projections to authenticated live events.
8. Implement restart, retry, pause/cancel, and reconnect recovery.
9. Build test editing, evidence views, and requirement traceability.
10. Add optional AI only after the above path is measurable.
11. Add candidate repairs and independent verification.
12. Add shared hosting and scale-specific infrastructure at the appropriate gate.

Build each slice through UI → API → state → worker → evidence → report. Avoid completing every page as a disconnected mockup before proving one real mission.

## 18. Release validation and operating metrics

Product validation: setup failures, mission submission, task deep links, list/office parity, keyboard use, reduced motion, mobile layout, connection recovery, unauthorized actions, and historical report access.

Execution validation: duplicate delivery, stale leases, worker crashes, partial uploads, deterministic seeds, test-data cleanup, reruns, budgets, cancellation, and builds changing during verification.

AI/repair evaluation: known-bug recall, false-positive rate, unsupported expected outcomes, prompt-injection resistance within role permissions, invalid model outputs, independently verified fixes, and regressions introduced by candidates.

Operational metrics: queue waiting time, task duration, runner utilization, infrastructure failure rate, event-delivery lag, artifact growth, model usage, and time/cost per confirmed finding or verified fix. Define concrete capacity and latency targets after measuring the actual workload and hardware.

## 19. Decisions to confirm before implementation

Defaults in this blueprint are usable for planning; these details matter before building the real integration:

- First target app and staging URL, plus five representative workflows.
- Whether source code and a repeatable build are available for repair mode.
- Local-only first release versus immediate shared hosting.
- Expected authentication flow and test-data reset method.
- Available machine RAM/GPU if a local model is desired.
- Who can operate missions and who can approve changes.
- Expected parallel projects, mission frequency, and evidence-retention needs.

None of these require expanding the current demo into fake real testing. The next concrete deliverable should be Phase 1: one real end-to-end mission powering the office.
