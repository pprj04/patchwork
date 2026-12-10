# Patchwork: prioritized feature catalog

Updated 3 October 2026. Companion to [the product and delivery plan](PRODUCT_AND_DELIVERY_PLAN.md).

This is a proposed backlog. Except for the explicitly identified UI demonstrations, features below are not shipped. Stage labels indicate delivery order, not implementation status or committed dates.

**M0** scope/specification; **M1** real local testing; **M2** guided intelligence; **M3** verified repairs; **M4** hosted private beta; **M5** commercial launch; **M6** demand-led expansion. Every feature within an approved milestone is required for that milestone unless marked optional. Authentication and tenant isolation are prerequisites for any shared hosted use, even if hosted pilots start before M2 or M3.

## A. Brand, onboarding and project setup

| ID | Feature | Stage | Done when |
| --- | --- | --- | --- |
| PW-01 | Interactive landing and sample office | Demo exists; M0 refinement | Sample activity is labeled; mobile, keyboard, pause and reduced-motion controls work; main CTA leads to a valid next step |
| PW-02 | Guided first-project setup | M1 | User can save a project, URL, allowed scope and a first suite without optional expert fields blocking progress |
| PW-03 | Connection diagnostics | M1 | Reachability, TLS and login/setup failures produce specific next steps, separate from test verdicts |
| PW-04 | Environment profiles and build identity | M1 | Every run records its target, browser/viewport and known build or explicit unknown-build limitation |
| PW-05 | Approved requirements and assumptions | M1 | Expected behavior is versioned, sourced and approved; inferred behavior cannot silently become a requirement |
| PW-06 | Credential/session setup | M1 basic; M2 guided | A test account can be used securely; expiry is detected; logs and exports do not expose secrets |
| PW-07 | Test-data and reset configuration | M1 | Run setup documents reusable/disposable data and cleanup; unsafe repeated actions cannot run without permitted scope |
| PW-08 | Projects, drafts and archival | M1 | Projects and run drafts survive restart; archive preserves history and prevents new runs |

## B. Testing engine and execution

| ID | Feature | Stage | Done when |
| --- | --- | --- | --- |
| PW-09 | Versioned test library and suites | M1 | Steps and assertions can be added, edited, grouped and linked to requirement versions; old runs keep old versions |
| PW-10 | Run composer and execution limits | M1 | User can review scope, actions, environment, suite and budget before starting; invalid prerequisites block launch |
| PW-11 | Deterministic browser execution | M1 | Five approved workflows run in Chromium against a controlled app with genuine assertion results |
| PW-12 | Durable background execution | M1 | Closing the page does not end the worker; run state survives service restart and reconnect |
| PW-13 | Queue, leases and bounded retries | M1 | Duplicate job delivery does not duplicate consequential actions; lost workers produce recoverable attempts |
| PW-14 | Stop, timeout and partial results | M1 | Cancel stops new work, interrupts execution within a documented bound and preserves partial evidence |
| PW-15 | Fresh-build rerun | M1 | Rerun creates a new attempt/build record while preserving the original failure |
| PW-16 | Browser/viewport matrix | M2 | Results name every actual engine and emulated viewport; unavailable combinations are shown as skipped/blocked, never real-device coverage |
| PW-17 | Guided scenario generation | M2 | Nova proposes editable tests with sources/assumptions; only approved expectations enter protected suites |
| PW-18 | Bounded exploratory testing | M2 | Scout explores within approved domains/actions/steps; observations become candidate findings with evidence |
| PW-19 | Flaky-result handling | M2 | Repeated disagreement is visible with attempt history; a retry pass does not erase a failure |
| PW-20 | Basic accessibility checks | M2 | Supported automated checks produce element-level evidence and state manual-review limits |
| PW-21 | Visual regression comparisons | M6, optional | Stable baselines, environment controls and intentional-change approval prevent noisy diffs becoming automatic bugs |
| PW-22 | API/contract and performance checks | M6, optional | Each supported check has controlled inputs, limits, reproducible outputs and an honest coverage definition |

## C. Agent manager and visible activity

| ID | Feature | Stage | Done when |
| --- | --- | --- | --- |
| PW-23 | Orbit task coordination | M1 deterministic; M2 AI planning | Tasks have dependencies, owner role, limits and outputs; completed work unblocks eligible tasks without bypassing policy |
| PW-24 | Live task/event stream | M1 | Refresh/reconnect recovers from a cursor or snapshot without missing or duplicating task state |
| PW-25 | Moving agent office | Demo exists; real events M1 | Agent position/status corresponds to real assigned work; no invented progress; inaccessible animation has a list equivalent |
| PW-26 | Agent inspector | M1 | Selecting an agent shows current task, last action summary, status and evidence links without exposing secrets or private reasoning |
| PW-27 | Browser evidence/live view | M1 stills; M2 bounded live preview | Screenshot timestamps and latency are clear; disconnect does not stop the run; preview access is authorized |
| PW-28 | Scoped approval inbox | M2; run consent M1 | Approval names action/target/scope and expires; the worker cannot broaden or reuse it outside that scope |
| PW-29 | Multiple simultaneous missions | M4 | Per-workspace limits, fair scheduling and clear office/run selection prevent mixed evidence or starvation |

## D. Findings, reports and trust

| ID | Feature | Stage | Done when |
| --- | --- | --- | --- |
| PW-30 | Evidence capture and retention | M1 | Screenshots/traces/assertions are linked to attempts, redacted where supported and protected; failed capture is explicit |
| PW-31 | Reproducible issue detail | M1 | Finding includes expected/actual behavior, steps, environment/build, severity rationale and original evidence |
| PW-32 | Triage and stable issue grouping | M1 basic; M2 smarter grouping | User can confirm/dismiss/accept risk with a reason; repeated findings retain all occurrences without merging unrelated bugs |
| PW-33 | Honest run report and export | M1 | Report shows executed, passed, failed, skipped, blocked and inconclusive work with evidence links and scope limitations |
| PW-34 | Fix brief export | M1 | Selected findings produce a usable brief for any builder, with requirements, reproduction and evidence references |
| PW-35 | Run comparison and coverage gaps | M2 | Comparable tests/environments are aligned; missing checks and changed versions are visible; no misleading overall coverage percentage |
| PW-36 | Bulk triage and selected handoff | M2 | User previews selected changes; permissions and partial failures are handled per item |
| PW-37 | Protected independent verification | M3 | Sage runs the original reproduction plus regressions against the exact candidate; Patch cannot edit the protected suite |
| PW-38 | Restricted report sharing | M4 | Explicitly selected content is sanitized and accessible through revocable, expiring authorization; raw credentials/artifacts remain private |

## E. Repair workflow

| ID | Feature | Stage | Done when |
| --- | --- | --- | --- |
| PW-39 | Repository and build prerequisites | M3 | Authorized repo/base revision/build commands are validated; missing source or preview setup clearly blocks repair |
| PW-40 | Isolated repair attempt | M3 | Patch edits only a disposable branch/workspace under resource/network limits and cannot silently mutate the deployed app |
| PW-41 | Candidate preview and identity | M3 | Candidate URL is linked to the exact revision/build and cannot be confused with baseline or another proposal |
| PW-42 | Reviewable repair proposal | M3 | User sees diff, issue links, developer checks, independent results and limits before acceptance; proposal never auto-merges by default |
| PW-43 | Post-deployment verification | M3 manual trigger; M4 webhook | Checks target the resulting deployed build; an old candidate verdict cannot close a new release failure |
| PW-44 | Repair limits and failure recovery | M3 | Attempts stop at configured limits; failed build, rejected change and verification failure leave usable evidence and cleanup |

## F. Accounts, connections and recurring work

| ID | Feature | Stage | Done when |
| --- | --- | --- | --- |
| PW-45 | Provider-neutral model connection | M2 | Structured outputs, validation, timeout and usage accounting work; optional AI failure does not disable saved deterministic tests |
| PW-46 | Runner health and connection management | M1 local; M4 hosted | Ready/busy/offline states are explicit; diagnostics lead to the affected configuration rather than endless “connecting” |
| PW-47 | Sign-in and workspace membership | M4, before hosted access | Sessions, invitations, revocation and owner/admin/member/viewer permissions are enforced server-side |
| PW-48 | Schedules and deployment triggers | M4 | Timezone, pause, overlap and missed-run rules are explicit; duplicate webhooks are idempotent and authenticated |
| PW-49 | In-app completion/action notifications | M2; external channels M4 | Only useful state changes notify; user chooses external channels and notification scope |
| PW-50 | Issue tracker/repository integration | M4 | Explicit handoff preserves evidence links and avoids duplicates; disconnected/limited access has actionable errors |
| PW-51 | Usage budgets and billing entitlements | Budgets M1; billing M5 | Runner/model/storage use is visible; enforced limits match the plan; billing changes cannot silently erase results |
| PW-52 | Private-network runner connector | M6, optional | User explicitly connects a scoped runner; authenticated transport and target policy avoid exposing a private network to arbitrary jobs |

## G. Reliability, security and product operations

| ID | Feature | Stage | Done when |
| --- | --- | --- | --- |
| PW-53 | Target/action policy enforcement | M1; hosted hardening M4 | Domain/redirect/network and consequential-action restrictions are enforced outside model prompts |
| PW-54 | Secret and artifact access controls | M1 local; hosted M4 | Secrets are referenced rather than copied into events; artifact and credential access follows project/workspace permissions |
| PW-55 | Audit trail | M1 core events; M4 access audit | Run, approval, expectation and repair decisions identify actor, time, scope and related version |
| PW-56 | Tenant isolation and fair quotas | M4 | Cross-workspace read/write/artifact attempts fail; one tenant cannot consume every worker |
| PW-57 | Backup, restoration and deletion | M1 local; M4 service | Restore is exercised; retention is documented; deletion covers artifacts, active data and backup lifecycle as documented |
| PW-58 | Monitoring and support diagnostics | M1 basic; M4 alerts | Queue age, runner failures, event lag and artifact failures are observable without leaking private application content |
| PW-59 | Quality evaluation suite | M0 fixtures; every release | Seeded broken/healthy cases, false positives, ineffective repairs and recovery cases have reproducible evaluation records |
| PW-60 | Accessible responsive product UI | M1 onward | Primary journeys work by keyboard and on supported small screens; pause/reduced motion, focus, labels and loading/error states are verified |
| PW-61 | Product analytics and pilot feedback | M2; paid funnel M5 | Setup abandonment, useful findings and repeat use are measurable without capturing raw page contents or secrets |
| PW-62 | Launch docs and support process | M5 | Supported scope, setup, limits, incident contact and recovery expectations are clear and tested by a new user |

## Dependency map

```mermaid
flowchart TD
  A[Requirements and fixture app] --> B[Projects, tests and persisted state]
  B --> C[Queue and deterministic runner]
  C --> D[Evidence, findings and reruns]
  C --> E[Live tasks and real office activity]
  D --> F[Guided AI and exploration]
  D --> G[Source access and isolated repairs]
  G --> H[Protected candidate verification]
  B --> I[Authentication and tenant boundaries]
  D --> J[Hosted operational safeguards]
  I --> K[Shared private beta]
  J --> K
  K --> L[Schedules and integrations]
  K --> M[Measured pricing and launch]
```

The local testing MVP is complete only when setup → real execution → persisted evidence → finding → fresh-build rerun works. An animated office, generated test plan, or successful model response alone does not satisfy that gate.

## Explicitly outside the first releases

- Real-device farm and native Android/iOS application automation.
- Unrestricted penetration testing, compliance certification or “all vulnerabilities found” promises.
- Autonomous production data changes, payments, merges or deployments without scoped authorization.
- A generic agent marketplace, custom workflow programming language or organization-wide autonomous development.
- Broad enterprise identity/compliance functionality before customer demand and operational readiness.
- A large new UI redesign before the core testing loop is validated.

The first product can be valuable with **test → evidence → fix brief → verify new build**. Automatic code repair is an expansion of that product, not the only reason to launch it.
