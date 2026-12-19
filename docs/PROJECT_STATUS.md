# TAKATAK Academy — PROJECT STATUS

### 2026-12-19 · Écran 10 · [Verified runtime](P0_RUNTIME_2026-12-19.md) · NO-GO

Public recovery confirmed across two networks. The running image matches the 5d68ebad build. Published pages match the container by Next.js ID and CSS. No SHA in Health or Ready. 0/4 P0, 35/44 guest checks.


### 2026-12-18 · Écran 2 · Coolify / VPS1 · 08:39 EST · NO-GO

Public incident, 17/17 sampled GETs returned 503. [Independent runner](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/155172950446) resolved DNS but received no HTTP response. No current served SHA. Historical image label 5d68ebad remains unverified today. 0/4 P0 gates closed.

Signed Taktak · Écran 2 · [Work log](../WORKLOG.md)


### 2026-12-17 · Écran 10 · 23:38 EST · [P0 reconciliation](P0_NIGHT_RECONCILIATION_2026-12-17.md)

Latest 23:37 EST public core HTTP 200, service running, ready=true, commit absent. Running label 5d68ebad differs from main ec3bf67e and draft #11. Guest 35/44. Isolated PG16 diagnostics green, exact main CI still failed. Operational closure 0/4.


### Parallel handoff reconciliation — after initial evidence commit

Google Drive revision guard detected a concurrent append without overwriting. Read [the parallel release-trigger report](https://github.com/takatakca/ACADEMYTAKATAK/blob/c092692fb1170499c7a023d8763e1f95112ecf0b/docs/RELEASE_TRIGGER_RECONCILIATION_2026-12-17.md) and actual [candidate workflow](https://github.com/takatakca/ACADEMYTAKATAK/blob/c092692fb1170499c7a023d8763e1f95112ecf0b/.github/workflows/deploy-coolify.yml). Branch `fleet/academy-release-trigger-20261217` code SHA `4b1d3171067c580fe2d22261168528572064f092`, docs/head `c092692fb1170499c7a023d8763e1f95112ecf0b`: candidate requires same-repository, successful completed `push` CI on main, exact SHA and existing opt-in before deployment. It is **not on main**; 23 local tests reported by parallel pass, not independently rerun here, no full CI/deployment proof. Independent exact tree comparison is consistent (#8 equals main; #9+/branches remain divergent). Do not duplicate, merge or retarget this work; release owner reviews guard alongside stack before approved integration. Parallel public probes reported core 503 at 01:47:06/01:49:22 EST, panel curl 28/HTTP000 at 01:47:02/01:49:31 EST, consistent with our later probes. The public evidence and registered gates remain NO-GO. Main retry remains prohibited absent verified deployment flags and exact authorization.


## 2026-12-17 — P0 successor / external merge, CI incident, offline gate checker (EST)

**100% LIVE NO-GO.** Parallel intervention merged PR #8 on 16 Dec 15:57:35 EST; current main `ec3bf67e610e2247ca976d14d721c26050f980d8` has exactly the same Git tree `5b9b0838c2a352aea415e448920384b538fe2a66` as source #8. Exact main push [CI 49903099498](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498/job/153795371283) **FAIL before tests**, postgres:16-alpine pull authentication required three times; [deploy 49903185925](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903185925) skipped. Do not rerun main while auto-deploy gates unknown. #9/#10/#11 heads unchanged and drafts, historical exact-head CI 79/92/112 PASS; no new CI on their heads. Public at 00:44:42–48 EST HTTP200 health/ready, SHA absent; at 01:48:12–41 EST /, health, ready, /programs HTTP503 and individual health/ready retries 503 (Envoy upstream connection timeout; network-path vs origin not resolved). Coolify existing authorized browser reachable but no matching tab; history and direct panel navigation timed out; unauthenticated GET 01:47:46 EST HTTP000 (curl 28, 0 bytes), no inventory. V1 `1be31a64e8446fc1b06c5fd576c9b59aea17565e` still identical grant code blob (free-only). No actual restore or rights. [Current delta and operator protocol](P0_CLOSURE_DELTA_2026-12-17.md), [register v2](P0_EVIDENCE_REGISTER_2026-12-17.json), offline verifier and 43/43 local tests; current register `NO_GO`, 0/4 structurally complete, never attests LIVE. No main/PR source change, no workflow dispatch/merge/deployment, no credentials, no email. Continue on existing P0 handoff branch only.


## 2026-12-16 — P0 evidence closure handoff (EST)

**PASS candidate / NO-GO 100% LIVE; 0/4 operational P0 gates closed.** Supersedes 23:43 (111 tests) source snapshot: #11 remains `48eaa2f145942b49ced03f27ffb1092956302fe6`, CI checkout `4537c1a5a1527baaed9eaa2ceb711e03e9411b57`, [CI 49720650895](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720650895/job/153163131035) **112/112**, no failures/skips; #8/#9/#10 61/79/92 PASS, #9–#11 drafts; `main` `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` unchanged. Public 07:40:22–07:42:08 EST health/ready HTTP 200 but SHA absent; 35/44 guest quality (9 duplicate program titles; 8 initial timeouts recovered). V1 `0521077a5609643780cc02f507a2da94230adfab` grant code still free-only; dashboard wording does not prove paid rights. No actual production restore. Main exact push CI absent and auto-deploy flags unknown; do not dispatch bootstrap or merge/deploy. Read [P0 closure protocol](P0_CLOSURE_EVIDENCE_2026-12-16.md) and [unfilled receipt register](P0_EVIDENCE_REGISTER_2026-12-16.json). Existing Coolify inventory first, real backup/isolated restore, approved real V1 flow/grants/policy, separate release approval and exact main push/serving proof. No code, production change or email; this is a documentation-only successor branch to retain the CI-qualified candidate head.


## Final source qualification — 2026-12-15 23:43 EST

**PASS candidate source / NO-GO production certification.** PR #11 source head `e4fa78cd6c36e13a18b37cd89759ffb7c3391a9b`, integration test ref `34720c85bdc2ed990680f223094d226057f717d0`: [CI 49720307467](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720307467/job/153162012853) SUCCESS, 111/111 tests (0 failed/skipped), four synthetic restore profiles, npm audit 0 reported vulnerabilities, TypeScript, ESLint, Next production build, 42 metadata/catalog routes, 98 transport HTTP checks, extended HTML/RSC, private-grade/replay/teacher/portfolio tests, static browser scan 82 restricted lessons/309 samples + 150 practice explanations/58 files/0 literal matches. Docker build and runtime `UID=1000` and HTTP health commit matched CI integration SHA. The previous container smoke failure (connection reset during startup) was corrected by bounded wait; no production release. Final handoff adds one test-only entitlement matrix (151 lessons × 9 identities = 1,359 synthetic assertions, 863 allows, 496 denies; local 8/8 access tests passed) plus documentation reconciliation; require this final head's own CI. No production mutation.

Public 23:39:12–23:39:19 EST: three endpoints 200, commit absent, 35/44 guest quality (42 HTTP200, one 401, one 403), nine duplicate-brand titles; Coolify 302 /login. Direct DNS resolver failure also affected github.com: not proof of NXDOMAIN. Main `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` unchanged, #9 and #10 preserved draft. Private local evidence bundle saved separately (audit, SBOM, tests, build, public probe). Owner gates remain as in the detailed audit.

**V1 contradiction reconciled:** [V1 PR #183](https://github.com/takatakca/takatak-v1/pull/183) was merged at 2026-10-16T05:34:34Z, commit `1c349ce40ef36ed92d115fb675f0df7fa3d0d465`; no need to merge it again. Current upstream main `fcb2200d5112eb3af162470660c572984e3582e1`, read-only source inspection of launch/exchange and `src/lib/experiences/academy-experience-access.ts` confirms 43-character state/code, 90s code TTL, one-use updateMany, 10m session, JSON envelope compatible in normal case; still returns only `academy_free`. Six synthetic shape/access checks passed. Therefore paid Plus, single course, editor/reviewer and organization/admin grants require V1 owner implementation/approval and real deployment evidence; they cannot be qualified by Academy synthetic cookies. No actual provider code, login, password, account, payment or secret was used. No changes to V1 repository.

Additional residuals: review score/boolean consistency for historical/imported exam rows before accepting mastery policy; resource inventory and production backup outstanding. Maintain separate date-stamped approved educational/content-distribution decision and staff scope. Re-read final CI, then match deployed SHA, actual SSO, PostgreSQL backup/restore and release approval before LIVE certification.


## 2026-12-15 23:35–23:40 EST — successor audit / assessment and supply-chain candidate

Main unchanged at `a1c6193ff83abfd19449bcb65f7c310af73b3d5d`. Draft #9 at `e0d2568e0598c90a190faec84858e1e95624a298` (CI 49469607739: 79/79 and 4/4 synthetic restore profiles), draft #10 at `8bf99dbdf8111dba54c6419318df8fceac1f185e` (CI 49470088853: 92/92, 4/4 synthetic restores, TypeScript/lint/build, 42 public-route checks and portfolio). New stacked draft keeps both existing review branches intact. See `docs/ACADEMY_AUDIT_SUCCESSOR_2026-12-15.md` for policy decisions, evidence and owner gates. Direct public HTTPS GET at 23:35:25 EST: home/health/ready 200, TLS verification zero, title TAKATAK Academy | Learn. Build. Grow.; ready true and service takatak-academy but both reported commit absent/null. Coolify panel 302 to /login; no sign-in or resource inventory. Availability confirmed at that instant; certification NO-GO. No production changes.

Candidate: lockfile v3, npm ci, Next and ESLint configuration 16.5.2 (npm audit before 1 critical / 2 high, after 0 reported; 454 resolved entries with integrity; local CycloneDX 1.5 360 installed components); candidate-only mastery ledger distinguishes practice scores from independently reviewed bank versions, protects private feedback, retains historical awards, checks ticket source/version, adds synthetic HTTP and SQL regressions and non-root image verification. Local alternate Node24 invocation 81 passed/2 DB tests skipped, TypeScript pass, lint no errors (one prior warning); full Node22/PostgreSQL CI required. These are conservative candidate proposals, not approved product policy or deployed behavior. Teacher access scope, repository-source distribution, real provider claims, branch rules and production backup/restore are explicit owner gates.

## 2026-12-15 — bounded JSON mutation candidate (separate review)

Source-only hardening on a branch stacked on PR #9 at `e0d2568e0598c90a190faec84858e1e95624a298` (the concurrent restore rehearsal is retained). All 14 JSON write operations across 13 routes use an exact JSON media-type check and byte-bounded incremental UTF-8 body reads, preserving current endpoint-specific caps, authentication, origin rules and response shapes. 13/13 focused synthetic tests pass locally under Node 24; all 17 fetched API/helper TypeScript files parse after stripping types. Full Node 22/Next/PostgreSQL CI and real proxy behavior remain pending. This is not a production deployment or security certification. Infrastructure/SSO/restore/served SHA gates remain separate; no change to V1, billing, data or live service. See `docs/BOUNDED_JSON_MUTATIONS.md`.


Last reviewed: 2026-10-15 (GitHub main). Source of truth: https://github.com/takatakca/ACADEMYTAKATAK

## Confirmed status
- Main repository: `takatakca/ACADEMYTAKATAK`, branch `main` (push permission confirmed).
- Existing application: Next.js 16 / Node.js 22 / PostgreSQL; **do not restart from scratch**.
- Existing content: 29 courses, 145 authored introductory lessons, 8 multi-course programs; learning route directory mapping 55 TAKATAK-V1 navigation entries.
- Free and paid course access checked server-side against short-lived SSO entitlements.
- V1 single sign-on consumer, session handling, course progress, five-question exams, best-score points and learning transcript implemented in source.
- Optional course-program completion awards: verified eligibility across every lesson and exam; immutable unique UUID record, privacy-safe public verification and restricted V1-admin revocation, all implemented in source.
- Student academic achievement counts are corrected to count **whole programs**, not individual passing courses.
- PostgreSQL migrations 001/002/003/004/005 exist for lessons, exams, workbooks, private reviewed assessment banks and revocable educational program awards. They are **not known to be applied in production**.
- Original course-cover SVG assets exist; no official TAKATAK logo invented.
- CI: Academy tests, typecheck, lint and Next.js build validated on GitHub. Latest commit-specific run must be checked again after every further push.

## Incomplete / not claimable as launched
- Public Academy HTTPS availability verified at 23:39 EST on 2026-12-15; Coolify inventory, running image/commit, actual runtime secrets and operational readiness remain unverified.
- TAKATAK-V1 Academy bridge PR #183 merged 2026-10-16; current V1 source still issues free-only entitlement; production bridge and paid access are not qualified. V1 owns master identity and payment.
- Subscription/one-time paid commerce and revocations are not provisioned in V1; Academy instructor and award-admin role entitlements are not issued by V1 yet.
- Complete instructor-reviewed lesson videos, downloadable materials, bilingual delivery, CMS and external AI tutor are not finished.
- Existing legacy exam answer keys remain in public GitHub and are **low-stakes practice**. A separately stored PostgreSQL private bank with author/reviewer separation, signed exam tickets and randomized 5-of-10+ questions is now implemented in source, but not activated/seeded in production. Not a regulated professional credential.
- No independently verified live payment, SSO, PostgreSQL, reviewed exam bank, student award issuance or exam E2E has occurred.
- `/api/health` only confirms a running app; `/api/ready` now checks bridge env, database tables and read permissions, returning HTTP 503 until ready.
- Production deploy workflow is explicitly disabled unless `ACADEMY_AUTODEPLOY_ENABLED=true` and Coolify credentials and health URL are provided.

## Deployment truth
Not verified deployed. A green CI is not equivalent to a healthy production service. Do not mark 100% until requirements, dependencies and live checks pass.

## Documents
- `docs/TASK_QUEUE.md` — pending work and blockers.
- `docs/AGENT_HANDOFF.md` — last work, next action, exact commands.
- `docs/DEPLOYMENT.md` — deployment and verification process.
- `docs/DECISIONS.md` — architectural decisions and release constraints.
- `docs/ACADEMY_LEARNING_ARCHITECTURE.md` — course and assessment contract.

## Release checkpoint 2026-10-15
- Last fully successful application CI on `491e088e96322219147529faffac3a130ccfe6ea`: GitHub run `38791816925` (test, typecheck, lint and build).
- `.github/workflows/ci.yml` now also supports manual `workflow_dispatch` on current `main` for a fresh production-candidate validation after documentation-only commits.
- Workflow-source update `f176531a73196bb4ef668152c59afb6452833fcc` PASSED Academy CI run `38792169955`: tests, typecheck, lint and Next.js build. Documentation-only commits followed, so the latest main HEAD is not an independently retested deployable source revision until CI is manually redispatched.
- Live Coolify release is still intentionally disabled and V1 PR #183 remains open. No migration, payment processing or real Academy student SSO was tested in production.


## Exam replay and database regression — 2026-10-15
- Added migration `db/006_exam_ticket_once.sql` (unique non-null random v4 UUID ticket nonce on `academy_exam_attempt`), signed per-student ticket binding and explicit one-use handling. A replayed exam token cannot persist a second grade after successful submission, including concurrent duplicate requests.
- Added `tests/db-integration.test.ts`: uses a disposable PostgreSQL schema and applies migrations 001–006; exercises uniqueness, published exam version constraints, learner-scoped workbook access, and revocable awards. GitHub Actions now provisions an isolated PostgreSQL 16 service and supplies `ACADEMY_TEST_DATABASE_URL` to `npm run test`.
- The live Academy application is still NOT VERIFIED deployed. A passing ephemeral CI database test is not production DB/SSO verification. Confirm the latest workflow run on the source commit before claiming CI success.


## Security and DB verification — 15 October 2026, evening
- Source baseline: `01e7cbc029c0cb668a6f39d9ec3f1b3ac84e0f65`, Academy `main`. Post-change CI outcome must be inspected by SHA.
- Migration `006_exam_ticket_once.sql` is source-committed and REQUIRED before new code starts grading. A cryptographic UUID on each HMAC-signed exam ticket is inserted into the same transaction as its grade; a unique PostgreSQL index blocks replay, including concurrency.
- GitHub CI now runs 16.x PostgreSQL with schema-scoped 001–006 migrations and concurrent duplicate-ticket tests. Run `38848221344` passed 35 tests, typecheck, lint and build; this was before the subsequent shared Origin controls.
- All seven student/staff POST routes check complete same-origin (including HTTPS scheme/port), and progress body length is checked after reading, not just claimed Content-Length. Coolify proxy must retain the correct external scheme and host.
- Production remains **NOT VERIFIED DEPLOYED**. V1 SSO PR #183 and real runtime/DB migration/roles remain prerequisites.

## Verified CI for newest application code
- `01e7cbc029c0cb668a6f39d9ec3f1b3ac84e0f65` passed GitHub Academy CI run `38848457760` (37 passed, zero failed; npm install, unit/integration tests against PostgreSQL 16, typecheck, lint, build). The database tests included two concurrent connections with a shared one-use exam nonce.
- Documentation updates after this source SHA are `[skip ci]`; they do not themselves change the compiled app. For an exact-head production candidate use the existing manual `workflow_dispatch` on `main` and follow the gated deployment runbook.


## Editorial course CMS — 2026-10-16
- GitHub-confirmed TAKATAK-V1 integration PR #183 **MERGED** at 2026-10-16T05:34:34Z, V1 merge SHA `1c349ce40ef36ed92d115fb675f0df7fa3d0d465`. No verified V1 production release, SSO runtime credentials or paid subscription fulfillment yet.
- Added `db/007_lesson_revisions.sql`: versioned private draft / published / retired learning content per course and lesson. Prevents two active versions and self-review through PostgreSQL constraints; keeps audit metadata.
- Academy-owned lesson editorial API `/api/instructor/lessons` (read/write) and `/api/instructor/lessons/publish` use server-verified `academy_editor` and `academy_reviewer` TAKATAK entitlements, separate authors/reviewers, complete same-origin checks and bounded JSON.
- `/instructor/lessons` offers staff editorial drafting, review and publishing UI. Student lessons only use approved published text **after** passing existing lesson-access policy; original curriculum remains fallback, no leaked drafts.
- Disposable PostgreSQL 16 CI applies migrations **001–007** and verifies new approval/one-published-per-lesson constraints.
- **No migrations or services were changed in production.** Coolify deployment is not verified; source-level functionality is not a live deployment.

## Final source verification for lesson CMS
- **Success:** SHA `eef9e1478e31ed363be28976f292dbefcc28d595` passed GitHub Actions Academy CI run `38883044268`, **40 tests succeeded / 0 failed**, including PostgreSQL migrations 001–007, lesson self-review and unique published revision constraints, TypeScript, ESLint and Next.js build.
- Coolify auto-deploy is still intentionally skipped, not verified; no production database migration 007 or live V1 SSO smoke test was run.


## Student data access and workbook erasure — 2026-10-16
- Added authenticated `GET /api/account/export`, serving private, no-store downloadable JSON containing only the signed TAKATAK master identity's Academy lesson progress, graded attempts, saved workbook text and internally issued program award records. Excludes payment/CRM/merchant data, examiner answer keys and all other student identities.
- Added same-origin protected `DELETE /api/account/workbooks` requiring exact `DELETE MY WORKBOOKS` confirmation and signed central SSO session. Only rows in `academy_activity_submission` matching `master_identity_id` are deleted. Student progress, exam attempts, awards and V1 identity/billing are preserved.
- Account learner UI provides a self-service export and an explicit irreversible erasure control. No additional database migrations required (uses existing tables from 001–007).
- Disposable PostgreSQL CI tests verify that deletion of master-1 workbooks does not affect master-2, progress or exam history, and repeat deletion is idempotent. **CI result on latest source must be checked**, not inferred.
- Live Academy deployment, application database migrations and genuine V1 SSO still need external verification. Source changes do not imply completed production launch.


## Per-lesson workbook privacy control — 2026-10-16
- Added signed-master-ID-scoped `DELETE /api/workbook` for **one** saved course/lesson response (same-origin and exact `DELETE THIS RESPONSE` confirmation), including after paid lesson access expires. Did not change workbook save restrictions or other students' records.
- Added two-step confirmation on each authorized lesson's workbook form and mobile-responsive privacy controls. Account-wide workbook erasure remains available separately.
- Database CI now checks single-lesson deletion leaves the same student's other lesson intact and all other students' data untouched, followed by the existing bulk-erasure assertions.
- Last source SHA before handoff docs: `c28e915376ffb8a25d534d125e790531be24af0d`; confirm exact GitHub CI run before claiming pass. No changes were made to live Academy/PostgreSQL/Coolify.

### Final verification — student privacy controls
- Latest code SHA `c28e915376ffb8a25d534d125e790531be24af0d` **PASSED** Academy CI run `38943064719` (41 tests; isolated PostgreSQL 16, migrations 001–007, workbook isolation and erasure, TypeScript, ESLint, Next.js build). No source-CI failures remain known for this SHA.


## 2026-11-05 — TAKATAKSTUDIO training candidate

STUDIO-ENGINE — Codex. Source branch `feat/studio-client-training-20261105`, draft; not deployed. Added six original practical lessons under `/courses/takatakstudio`: first production, scenes, characters/formats, agent/Ollama, Social review, ownership/recovery. Catalog, dashboard learning map and Resources link to the same course. It describes V1 PR #256's source candidate explicitly, including runner setup, pending publishing and manual media production gaps. No identity, purchase, entitlement, database or hosting change. Old green CI is not validation of this branch. Focused course checks run separately; full Academy checks pending dependency approval. Next: editorial review and exact-commit framework QA; deploy only after the existing V1/Academy readiness gates.


## 2026-11-05 — Studio safety guidance continuation

STUDIO-ENGINE — Codex. Resumed draft PR #2 from saved `704d766ad4119d8801367ce8afa3e8626cd8f4fd`. Updated the existing six-lesson course for V1 #256's review candidate: one-attempt tasks and held ambiguity, saved-output/credit request evidence, production-specific scene editing, current Social review status on replay, read-only YouTube authorization and commercial provenance. This is training copy, not activation of media generation or publishing. Two focused course checks and `git diff --check` passed locally on Node 24; Node 22/framework/build/SSO/database/media E2E remain unverified for this candidate. Read-only GitHub workflow lookup found no PR-triggered run on the saved SHA. No installation, remote CI dispatch, migration or deployment.


### Latest owner steering — Studio navigation, costs and SONGER

2026-11-05 — STUDIO-ENGINE — Codex. Course copy now matches the in-module navigation: Create, Projects, Library, Your agent, Scheduled, Apps & connections. Library guidance covers workspace-scoped search/format filtering and paginated Load more drafts, without presenting browsing as automatic model reuse. Added retail TAKATAK credit ceilings versus unknown supplier expense, bounded shared-task planning, and the manual SONGER companion workflow. Parallel backend agents, automatic cost-based routing and automatic artifact reuse are not enabled. SONGER's exact account/plan/output rights remain unverified; no automated access or music generation was performed.


Verified source receipt: companion V1 draft #256 is `bb80d0cce4a0fe640b5a07d35114b7bdcbf55a96`. This Academy continuation remains source-only; 2 focused course checks pass and full framework/live integration validation is pending. — STUDIO-ENGINE — Codex


## AI Learning Universe concept M0 — 2026-11-15
Feature branch: `feat/ai-learning-universe-20261115`, review pending. Added an original, blue-on-navy `/universe` landing page with self-disclosed AI mentor concept artwork, source-derived program/course counts, existing real Academy program links, responsive/reduced-motion CSS and homepage entry. Blueprint: `docs/AI_LEARNING_UNIVERSE.md`; source test: `tests/ai-universe.test.ts`. No LLM provider, generated voice, payment system, DB migration or production deployment was activated. Current Academy runtime/SSO/DB status remains unverified; CI on this PR SHA pending.


### Verified M0 source quality (15 Nov 2026)
Academy CI GitHub Actions run 43758328810 passed on source SHA `5a9a5625e189f602afee43c3d35ff51aa7d3ae27`: unit and PostgreSQL tests, Node 22 typecheck, lint and Next.js build. Initial run 43758133808 failed because previously merged TAKATAKSTUDIO was missing its five-question practice-exam key; restored five original low-stakes questions in `src/lib/exams.ts` on the feature branch. Run success is not live service/SSO/DB/deployment validation. Draft PR #3 is open; no release made.

## 2026-11-15 — Original University campus and Québec OBNL source foundation
An original public competitive parity matrix covers key AI teaching, notes, speech, cohorts, reviewed labs, careers, group enrollment, pricing, portfolio, privacy and access; it does not claim access to private MasterClass videos or scripts. GitHub authenticated metadata exposed 87 repositories (74 public, 13 private), with reviewed README snapshots across major verticals. Sensitive/private data is excluded from teaching content.
New branch `feat/university-role-org-foundation-20261115` adds student campus navigation, existing instructor role entry points, public OBNL offer page, and a read-only organization dashboard using V1-signed `academy_org_manager`/`academy_org_admin` entitlement AND approved organization/active manager membership from Academy PostgreSQL. Migration 008 schema authored with no auto-application. Seat records cannot unlock paid lessons, and a reserved seat cannot become active without an external V1 approval reference. Includes isolated PG and role unit tests; CI and runtime pending. No changes to paid checkout, identity master, or production secrets.


## 2026-11-15 — First-time Coolify provisioning controls
Latest verified Academy main `2ef80385bceb224254ca00e7d5e902df26204880` has post-merge CI success (43781806034); production Coolify deploy 43781939618 was skipped by explicit opt-in. Owner-supplied authorized full Coolify resource inventory found NO Academy application and NO dedicated Academy database. New source branch `feat/coolify-academy-bootstrap-20261115` adds `scripts/coolify-provision-academy.mjs`, guarded manual `.github/workflows/academy-coolify-bootstrap.yml`, independent dry-run/duplicate/security tests, and `docs/COOLIFY_FIRST_DEPLOYMENT.md`. No runtime credentials, app, DB, domain, migration, invoice or deployment were created by this source work. Exact feature CI pending. Live target must be independently provided and verified by an authorized Coolify operator before activation.


## 2026-12-06 — finalization checkpoint
Current main has documentation-only finalization records. Open PRs: 0. Open issues: 0. The latest verified application-source CI remains run 43804269936 SUCCESS on SHA 5d68ebadf68ffbf94716a357c565a7424669b810. The latest Coolify production job remains 43804406776 SKIPPED. Current main documentation commits are not a new application-source CI run.

No verified Academy Coolify application/database UUID, deployment UUID, served production SHA, public domain, HTTPS readiness response, real TAKATAK-V1 SSO exchange, or production migration/backup evidence is available in this checkpoint. Therefore Academy is NOT VERIFIED LIVE. This is a statement about missing proof, not an assertion that a production service is down.

New dated records:
- `docs/FINALIZATION_STATUS_2026-12-06.md` — current source/production truth and ordered owner-dependent release gates.
- `docs/COMPETITIVE_GAP_REVIEW_MASTERCLASS_2026-12-06.md` — one direct competitor, MasterClass Executive, public feature comparison and selected Applied Learning Portfolio + AI Labs enhancement.
- `docs/SOCIAL_PLATFORM_OPERATIONS_CURRICULUM_2026-12-06.md` — maps the latest Academy Drive Metricool parity note into course content while keeping takatak-v1 read-only.
- `docs/TASK_QUEUE.md` and `WORKLOG.md` — updated with the same checkpoint.

The selected competitor enhancement is specified, not implemented/live: project briefs, explicit rubrics, private versioned learner submissions, instructor feedback/revisions, portfolio export and revocable expiring share links. No AI provider or new billing integration is required for the first version.

The latest Drive Metricool note (modified 2026-12-05) is a cross-project curriculum input and references takatak-v1 issue #281. That issue is closed as “not planned”; V1 remains read-only from this Academy work. Provider registry entries are not evidence of OAuth approval, live data, publishing receipts or production operation.

Signed — Taktak

## 10 décembre 2026 — Academy

Production à vérifier. Le déploiement Coolify 43804406776 a été sauté. L’inventaire reproductible du catalogue figure dans CATALOGUE_2026-12-10.md. Le portfolio privé du candidat comprend deux exercices FR-CA/EN. La collecte des preuves LIVE dépend d’une cible Coolify confirmée, d’un PLAN révisé et du SSO V1.

## 12 décembre 2026 — Vérification avant PLAN

Le contrôle du 12 décembre retrouve main à a1c6193f sans CI push associée. Le bootstrap attend cette preuve sur le dernier main. La PR nº 8 ajoute le rapprochement des ressources avec l’environnement et le serveur. Aucun reçu de production n’a été établi. Voir le ticket nº 7.


## 2026-12-15 — successor audit
Public Academy returned HTTP 200 for homepage, health and ready on the 00:05 EST retry; neither API exposed a commit field. The first homepage request timed out. This is a point-in-time availability check, not verified release identity or uptime. Coolify inventory, actual V1 SSO, migration state, PostgreSQL backup/restore and paid-flow authorization remain open. PR #9 remains a candidate; #8 is its base. Do not interpret the historic first-provisioning notes as authorization to create duplicate resources. The exact candidate CI must pass before review.

## 2026-12-15 — synthetic recovery step
PR #9 candidate adds a separate PostgreSQL recovery drill (four feature profiles) to Academy CI. No production backup or migration attempted; public served SHA, Coolify inventory, live V1 SSO and production recovery still uncertified. See docs/DB_RESTORE_REHEARSAL.md. Require exact-head CI and explicit operator proof separately.


### Source confidentiality regression, 23:41 EST
The second CI 49719944961 (head 9419a08a; PR merge-test ref 55318cde) verified 111/111 tests, 0 fail/skip, 4/4 synthetic restores, 0 npm audit vulnerabilities, typecheck/lint/build, 42 public routes, 98 transport cases, extended HTML/RSC paid/teacher/replay/private-grade checks and portfolio. Only the initial container health startup race failed; the next commit pin/wait correction is retained. In addition, scanned the actual local Next build: 30 courses / 151 lessons; all 82 restricted lessons (309 full text/activity samples), 150 practice answer explanations, 58 browser JS chunks, zero exact literal/JSON-escaped matches. An automated regression scanner is added to CI. This does not prove absence under arbitrary encoding, nor private-source confidentiality: public GitHub source still distributes these files, requiring owner policy. CI will run the same scanner on built browser JS/maps.


## 2026-12-19 • Recovery qualification

Public access unverified after two timeout windows. PRs #9–11 merged into feature bases. Main remains ec3bf67e. Certification NO-GO. [Results and next steps](RECOVERY_QUALIFICATION_2026-12-19.md).
