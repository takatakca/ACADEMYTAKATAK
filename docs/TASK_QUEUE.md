# Academy TASK QUEUE

### 2026-12-19 · Écran 10 · [Verified runtime](P0_RUNTIME_2026-12-19.md) · NO-GO

Done — runtime digest, two-network recovery, tag and pinned PG16 reruns. Pending — signed attestation, rollback, missing backup date, real isolated recovery, paid lifecycle, reviewed protections, nine program titles and public SHA.


### 2026-12-18 · Écran 2 · Coolify / VPS1 · 08:39 EST · NO-GO

First, VPS1 operator to check shared reachability and correlate edge logs from 13:31:56 to 13:38:50 UTC. Then inspect the existing application image and rollback, obtain approved DBA recovery evidence, qualify V1 issuance and require protected release acceptance. No new resource or automatic retry.

Signed Taktak · Écran 2 · [Work log](../WORKLOG.md)


### 2026-12-17 · Écran 10 · 23:38 EST · [P0 reconciliation](P0_NIGHT_RECONCILIATION_2026-12-17.md)

Done — read-only inventory, three public windows, 44-route check, two successful PG16 diagnostics including owner/ACL checks. Next — operator digest, historical timeout logs and rollback, approved private recovery, real issuer and paid lifecycle, protected release gates and nine title retests. Owners and stop conditions in the linked table.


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


Legend: [x] committed to main; [ ] incomplete or unverified. Tasks are ordered to minimize risk and dependency conflicts.

## Source-level foundation
- [x] Preserve original application; use Next.js 16/React 19, central TAKATAK identity.
- [x] 29 categorized course tracks + 145 starter lessons; 8 structured programs.
- [x] Map TAKATAK-V1 service navigation into Academy training directory.
- [x] Explicit free/Plus/one-time purchase access boundaries.
- [x] Authenticated completion API, graded exams, best-score point accumulation.
- [x] Fix completed-program count, batch student transcript query and surface storage failures.
- [x] Resume the requested lesson or exam after trusted V1 login (relative allowlist).
- [x] Save student-written exercises in private Academy PostgreSQL workbooks, scoped to course/lesson and central TAKATAK identity; show question-by-question feedback after exams.
- [x] Original course illustration assets and mobile-responsive assessment UI.
- [x] Add Coolify workflow gated on green `main` CI and explicit opt-in; require matching deployed commit and operational readiness.
- [x] Implement separate `/api/ready` endpoint for database migration/SSO config checks.
- [x] Add versioned private 10–60-item exam banks, random five-question candidate tickets, V1-authorized editor/reviewer UI, review separation and versioned attempt metadata (migration 004).
- [x] Add revocable privacy-safe internal educational awards for genuinely completed programs (migration 005), issuance/verification API, student experience, and V1-authorized admin revocation interface.

## Required production blockers
- [x] V1 PR #183 already merged by V1 (2026-10-16); actual rollout/SSO and paid/staff grants remain open owner gates.
- [ ] Reconcile the existing Academy public service against the approved Coolify app resource in read-only mode; do not create a duplicate app. Confirm repository, branch, deployment UUID, SHA/digest, domains and proxy.
- [ ] Configure V1 and Academy callback URLs, dedicated service token, session secret, and Academy PostgreSQL `DATABASE_URL` (never commit values).
- [ ] Take Academy DB backup, obtain migration approval and apply `db/001_academy.sql`, `db/002_exam_attempt.sql`, `db/003_lesson_workbook.sql`, `db/004_private_exam_bank.sql`, `db/005_program_awards.sql`.
- [ ] Exercise genuine V1 one-use-code SSO (valid, expired, replay, wrong state) and verify identity-specific private data.
- [ ] Implement V1 paid plans and purchases with payment-confirmed entitlements; test subscription expiry, cancellation, refund and specialist-course isolation.
- [ ] Configure `COOLIFY_WEBHOOK`, `COOLIFY_TOKEN`, `ACADEMY_HEALTHCHECK_URL`, and enable `ACADEMY_AUTODEPLOY_ENABLED` only when migration and service smoke tests succeed.
- [ ] Inspect actual Coolify deployment record and production `/api/ready` for exact commit.
- [ ] Run real authentication, progress storage, exam grading and access-denial E2E on deployed environment.

## Curriculum and product completion
- [ ] Instructor editorial review and deeper module content/video, multimedia transcripts, hands-on demonstrations, worked examples and graded practical assignments.
- [x] Private versioned item-bank source, randomized selection, instructor review/publish workflow, signed tickets and schema migration authored.
- [ ] Provision distinct V1 editor/reviewer entitlements, apply migration 004, create original reviewed exam items, and test actual private bank E2E; add risk-based anti-cheating/regulated controls.
- [ ] Provision V1 `academy_awards_admin` entitlement, apply migration 005, test real program award issuance, exact progress/score eligibility, public verification, revoke and idempotency; review jurisdictional educational wording.
- [ ] Student/staff role-authorized instructor CMS: draft/review/publish content, moderation, audit history.
- [ ] Optional AI tutor through server-side provider adapter, privacy minimization, consent, rate/cost limits and grounded answers; no fabricated integration status.
- [ ] Accessible Québec French localization with content, legal notices and assessment parity.
- [x] Academy-only educational program record issuance, privacy-safe public verification and revocation are implemented in source.
- [ ] Complete deployed E2E and official branding/content review for Academy educational awards; **not** government-accredited licensing without approvals.
- [ ] Optional affiliate/referrals only after tracking, contracts, fraud checks and payout reconciliation.
- [ ] Security, accessibility and real-browser regression QA, threat modelling, mobile performance and privacy review.
- [ ] Document operational runbooks and final production evidence; only then consider repository 100% complete.

## Next executable development after this session
Review GitHub `main` / `docs/AGENT_HANDOFF.md`, latest Academy CI, then implement the next independent source-level task (private exam bank/instructor-reviewed syllabus or resilient credential workflow) while V1 and Coolify activation remain externally gated. Do not invent secrets or deployment evidence.

## Next quality milestone
- [x] Add `workflow_dispatch` to Academy CI so latest `main` can be reverified after documentation-only pushes without bypassing tests.
- [x] Verify workflow-source commit `f176531a` via green Academy CI run `38792169955` (tests, typecheck, lint, build).
- [ ] Produce end-to-end database-backed test coverage (approved dedicated test Postgres) for exam-bank four-eyes publication, signed exam tickets, 24h attempt cap, student workbook isolation, educational record issuance/revocation and replay.
- [ ] Prepare deeper instructional content and accessible bilingual training, with instructor approvals and QA.


## Next-generation validation and assessment hardening
- [x] Add unpredictable one-time nonce to candidate-specific signed assessment tickets and enforce unique consumption in the same transaction as persisted grading (migration 006).
- [x] Extend exam API with explicit replay conflict and student retry guidance.
- [x] Add real PostgreSQL 16 ephemeral database service to GitHub CI, apply all six migrations in disposable schema, test exam duplicate prevention, workbook identity isolation, version uniqueness, award revocation.
- [ ] Production DBA backup and apply migration `db/006_exam_ticket_once.sql` after 001–005. Live readiness requires the new ticket uniqueness index.
- [ ] Execute adversarial concurrent exam replay test with actual app sessions and two simultaneous submissions. CI tests validate database constraint, not deployed HTTP concurrency.
- [ ] Confirm latest GitHub CI run for 006 and database integration tests; resolve any errors before enabling deployments.


## Latest incremental hardening and verification
- [x] Prove database replay rejection with simultaneous queries from two separate PostgreSQL connections. CI run `38848221344` succeeded, including 35 tests.
- [x] Test rejection of a private-bank author's self-review at the DB constraint level.
- [x] Centralize exact-scheme-and-host write-Origin verification on progress, workbook, exam, award and instructor mutation APIs; add same-origin tests.
- [x] Enforce actual request-body limit for course progress POST rather than trusting the Content-Length header alone.
- [x] Latest source commit `01e7cbc029c0cb668a6f39d9ec3f1b3ac84e0f65` passed Academy CI `38848457760`: 37 tests, PostgreSQL concurrency, TypeScript, lint and build.
- [ ] Validate public HTTPS Origin behaviour behind configured reverse proxy (Coolify), including intentional HTTP/HTTPS rejection; fix forwarded scheme/host proxy configuration, not by weakening CSRF protection.


## Lesson CMS release checkpoint — 2026-10-16
- [x] Confirm V1 Academy bridge PR #183 was merged by authorized V1 owners; merge commit `1c349ce4` (2026-10-16). V1 production rollout **still unverified**.
- [x] Build Academy lesson-revision storage and migration 007, independent editorial review and publication APIs, staff UI, and entitlement-gated student presentation of approved copy.
- [x] Enforce PostgreSQL one-published-revision-per-lesson and separate-author-reviewer constraints in disposable DB integration tests.
- [x] Confirm source CI `38883044268` on `eef9e1478e31ed363be28976f292dbefcc28d595` passed all 40 tests, PostgreSQL 16 migrations 001–007, TypeScript, lint and build (earlier React Compiler lint issue corrected).
- [ ] Have authorized DB owner back up and apply migration 007 after migrations 001–006. Verify Academy `/api/ready` and live author/reviewer permission tests.
- [ ] Confirm V1 Academy bridge is actually deployed and emits approved `academy_editor`/`academy_reviewer` staff claims. Do not forge local staff roles.
- [ ] Expert-review starter content across courses, multilingual parity, lessons/media/transcripts and regulatory/educational sign-off.


## Private student data controls
- [x] Ship student-accessible personal Academy JSON export (courses, exam attempts, workbook submissions, internal award records) with signed TAKATAK session, scoped SQL, consistent snapshot, no-store download and size limit.
- [x] Add explicit-confirmation, same-origin-protected self-service erasure of **only** the user's Academy workbook responses; never central TAKATAK clients, payments, grades or awards.
- [x] Add PostgreSQL CI test demonstrating other students' workbook isolation, continued grades/progress, and idempotent repeat erasure.
- [ ] Confirm CI on newest application commit and fix any failures before release.
- [ ] Conduct live V1 SSO, browser download, data-erasure/reload, mobile accessibility, backup/retention and Quebec privacy-law review in authorized deployment. Export is not equivalent to deleting the master TAKATAK account.


## Student workbook deletion granularity
- [x] Add explicit, server-authorized, same-origin deletion of a **single** workbook response without requiring currently active course purchase rights.
- [x] Expose two-step deletion confirmation in lesson workbook UI without deleting progress, exam history, awards or V1 customer records.
- [x] Add PostgreSQL isolation coverage for single-lesson and whole-account workbooks.
- [x] Verify source CI `38943064719` for `c28e915376ffb8a25d534d125e790531be24af0d`: 41 tests passed and TypeScript, lint, build successful.
- [ ] Deploy Academy with authorized SSO/DB and verify these flows end-to-end with two distinct V1 learner accounts; run manual CI on release HEAD.


## 2026-11-05 — TAKATAKSTUDIO training candidate

STUDIO-ENGINE — Codex. Source branch `feat/studio-client-training-20261105`, draft; not deployed. Added six original practical lessons under `/courses/takatakstudio`: first production, scenes, characters/formats, agent/Ollama, Social review, ownership/recovery. Catalog, dashboard learning map and Resources link to the same course. It describes V1 PR #256's source candidate explicitly, including runner setup, pending publishing and manual media production gaps. No identity, purchase, entitlement, database or hosting change. Old green CI is not validation of this branch. Focused course checks run separately; full Academy checks pending dependency approval. Next: editorial review and exact-commit framework QA; deploy only after the existing V1/Academy readiness gates.


## 2026-11-05 — Next Studio training review

STUDIO-ENGINE — Codex. DURING: aligned existing lessons with the V1 #256 safety fixes without adding identities, billing or publishing jobs. AFTER: both focused course checks pass; no full framework or deployed-course claim. Next: independently review the revised recovery and commercial-rights guidance against the final V1 PR head, then validate the exact Academy candidate through the existing release gates when dependency validation is authorized. Do not use another installer or remote CI to bypass the recorded installation rejection. Real media, OAuth upload permission and destination receipts remain V1/Studio prerequisites.


### Final Studio course review targets

2026-11-05 — STUDIO-ENGINE — Codex. Review the six lessons against the final Create / Projects / Library / Your agent / Scheduled / Apps & connections candidate. Verify customer retail-credit ceilings separately from supplier-expense evidence; unknown supplier cost is neither free usage nor profit. Preserve one-writer-task-per-format/day planning limits; do not teach parallel backend orchestration, automatic cost routing or artifact reuse as enabled. SONGER remains a manual companion: lyrics/composition brief → owner's existing SONGER account → specific unlocked output and rights evidence. Account and plan confirmation plus media/provenance validation remain pending.


## AI Learning Universe microsite — 2026-11-15 (feature branch only)
- [ ] Review/merge the original `/universe` M0 design, Academy homepage entry, source link validation and clear AI-concept disclosures. See `docs/AI_LEARNING_UNIVERSE.md` and branch `feat/ai-learning-universe-20261115`; not on main until reviewed.
- [ ] Confirm GitHub CI on exact PR SHA (unit tests, Next typecheck, lint, build), then independent mobile/keyboard/contrast review.
- [ ] M1: consent-based, cost-capped, source-grounded server-only tutor with live tests and human-reviewed lessons; no activation without V1 identity/entitlement approval.
- [ ] M2+: multilingual original generated video/voice, AI labs, reviewed artifacts and governed community; no claims of active tutors before implemented.
- [ ] Confirm actual Coolify deployment and production readiness of Academy before announcing availability.

## University parity + organization capability (branch 2026-11-15)
- [ ] Review original MasterClass public feature parity inventory at `docs/UNIVERSITY_FEATURE_PARITY_2026-11-15.md`, keep it current until every owned capability has QA/launch proof.
- [ ] Expand 87-repository metadata/README source inventory into approved product-specific sample curricula after exact-sha, license and redaction review (74 public / 13 private; private never copied into public modules).
- [ ] Review/merge independent university/organization foundation branch, run Node 22 tests/typecheck/lint/build and browser mobile QA.
- [ ] Have authorized operator back up and apply migration `db/008_organizations.sql` only after live existing schema and V1 identity contract audit; no automatic migration.
- [ ] Design/approve master org identity + permission synchronization, revoke behavior, billing-confirmed group license and OBNL sponsorship contracts before activating any group learner seats.
- [ ] Provide staff CMS for lessons, labs, rubric reviews, scheduled events, cohort management with scoped privacy; do not expose student chats/workbooks to employers by default.
- [ ] Build source-grounded teacher, user-controlled memory, dictation, original Runway/HeyGen media, feedback/portfolio and source-provenance checks; cost/consent caps before provider spend.


## Production bring-up — source-ready Coolify bootstrap (2026-11-15)
- [ ] Validate feature branch `feat/coolify-academy-bootstrap-20261115` (Node 22 CI, tests, typecheck, lint, build) and merge after code/security review; no automatic infrastructure changes.
- [ ] Authorized operator supplies the exact GROUPE TAKATAK Coolify project UUID, server/destination UUID, trusted HTTPS control-plane origin and least-privileged API token to protected GitHub `production` Environment.
- [ ] Run manual `Academy Coolify infrastructure bootstrap (manual)` in **plan** mode; reconcile existing resources and choose a single target.
- [ ] Run reviewed **apply** mode to create only `academy-takatak` and private `academy-takatak-db` if absent. Record both UUIDs. Neither starts automatically.
- [ ] Configure PostgreSQL persistent volume, backup/restore rehearsal, private networking; run reviewed ordered migrations 001–007 with verified schema. Migration 008 OBNL optional only after staff contract approval.
- [ ] Confirm Academy domain/DNS/HTTPS and V1 launch/exchange deployed endpoints and dedicated secrets; never post values in issues.
- [ ] Complete Law 25 privacy and student/teacher/tenant isolation proof, paid-denial tests, `/api/ready` real HTTP 200. Use GitHub CI-gated Coolify deploy only after signed release readiness and check matching deployment UUID + SHA.
- [ ] Later: approve V1-owned paid tuition product, taxes, refunds, seats/OBNL contracts, and separately permitted Runway/HeyGen production; don't preactivate.


## 2026-12-06 — owner finalization order and verified live blockers
- [x] Re-read current main, open PRs/issues, Actions, AGENTS, README, WORKLOG, handoff, project status, task queue, deployment runbook, V1 integration contract, Coolify bootstrap and Academy Drive folder.
- [x] Record the current production truth and ordered owner dependencies in `docs/FINALIZATION_STATUS_2026-12-06.md`.
- [x] Review one direct competitor, MasterClass Executive, against Academy source; record sourced parity and gaps in `docs/COMPETITIVE_GAP_REVIEW_MASTERCLASS_2026-12-06.md`.
- [x] Translate the latest Drive Metricool parity note into `docs/SOCIAL_PLATFORM_OPERATIONS_CURRICULUM_2026-12-06.md`; V1 is read-only and its provider status is not proof of Academy/live provider functionality.
- [ ] Owner/operator: configure the protected GitHub production Coolify origin, exact project/server/destination UUIDs and API token. Keep secrets in protected settings only.
- [ ] Authorized operator: run manual bootstrap PLAN, inspect target, then APPLY with explicit resource-creation approval; capture application and private PostgreSQL UUIDs.
- [ ] Configure persistent private PostgreSQL and backup/restore evidence; approve and apply migrations 001–007 in order. 008 remains separately optional.
- [ ] Confirm Academy domain/TLS, real V1 launch/exchange endpoints, callback, dedicated service token and session secret; verify actual SSO and tenant isolation.
- [ ] Deploy reviewed exact SHA; verify Coolify deployment UUID, served SHA, HTTPS, /api/ready=200 and authorized learner journeys.
- [ ] Owner approves V1-owned CAD plans, tax/refund policy, payments and entitlement lifecycle; no Academy-local Stripe.
- [ ] Complete full editorial/source/license review of all 29 course paths / 145 starter lessons; refresh FR-CA and EN. Use the social operations curriculum guide.
- [ ] Implement Applied Learning Portfolio + AI Labs (briefs, rubric, versioned private submissions, human feedback, learner-controlled share/expiry/revocation); then Notes/Saves, opt-in learner memory, dictation, moderated cohorts/events and source-grounded tutor.
- [ ] No feature is marked LIVE until exact production deployment and real authorized user/provider evidence are captured.

Current verified baseline: main `666f1714b0e9d4b1501ca349110fec21f4e178e2` before this documentation batch; current code baseline `5d68ebadf68ffbf94716a357c565a7424669b810` had Academy CI 43804269936 SUCCESS. Coolify deploy 43804406776 was SKIPPED. Documentation-only commits are [skip ci] and do not change the application source or its prior CI evidence.

## 10 décembre 2026 — Academy

Vérifier la cible protégée et le domaine avec Matt. Après le PLAN et l’approbation APPLY, vérifier sauvegarde/restauration, migrations 001–007, SSO réel et le SHA public. Faire réviser les 30 parcours / 151 leçons. Évaluer séparément la migration facultative 009, les accès enseignants, la conservation et le partage. Poursuivre les autres fonctions du plan pédagogique et les approbations V1.

## 12 décembre 2026 — Vérification avant PLAN

[ ] Matt vérifie le domaine et la cible, examine la PR nº 8 et statue sur la fusion. Après CI push réussie sur le dernier main, suivre la fiche de décision de COOLIFY_FIRST_DEPLOYMENT.md. Le PLAN réel, l’accord APPLY, les preuves PostgreSQL, SSO et de livraison restent à consigner.


## 2026-12-15 — successor release assurance
- [x] Re-establish repository/PR baseline and repeat credential-free Academy endpoints.
- [x] Add candidate exchange response/redirect/cookie validation and seven focused synthetic tests.
- [ ] Obtain exact-head Academy CI and verify the real V1 response contract in an authorized isolated rehearsal; do not send codes or service tokens into chat/logs.
- [ ] Reconcile existing Academy resource and database with protected Coolify inventory; do not create duplicates.
- [ ] Review curriculum distribution and assessment assurance, reproducible dependency installation, Docker runtime privileges and branch/release protection before commercialization.
- [ ] Preserve separate explicit release approvals for restoration/migrations, V1 entitlement lifecycle, portfolio sharing and commercial activation.

## 2026-12-15 — recovery follow-up
- [x] Author synthetic four-profile recovery rehearsal wired to CI on the candidate; validate shell syntax and refusal paths locally.
- [ ] Confirm exact-head CI including four profile receipts and full application tests.
- [ ] Authorized operator: prove real private backup, restore on segregated instance, roles/grants, migration profile, RPO/RTO and cleanup; no production access implied by synthetic CI.


### Follow-on: recovered private regression patch
The private audit patch was recovered from the Library and adapted onto this draft without changing #10: 15 additional focused tests including all route-specific caps, stalled cancellation and huge declared lengths; local 28/28 request-body tests passed. 98 built-server HTTP checks (14 operations × 7 cases) now execute in disposable PostgreSQL CI and remain pending until the exact run finishes. Includes known-length and chunked oversize, exact cap, malformed JSON, media type, cross-origin and guest checks.


### Source confidentiality regression, 23:41 EST
The second CI 49719944961 (head 9419a08a; PR merge-test ref 55318cde) verified 111/111 tests, 0 fail/skip, 4/4 synthetic restores, 0 npm audit vulnerabilities, typecheck/lint/build, 42 public routes, 98 transport cases, extended HTML/RSC paid/teacher/replay/private-grade checks and portfolio. Only the initial container health startup race failed; the next commit pin/wait correction is retained. In addition, scanned the actual local Next build: 30 courses / 151 lessons; all 82 restricted lessons (309 full text/activity samples), 150 practice answer explanations, 58 browser JS chunks, zero exact literal/JSON-escaped matches. An automated regression scanner is added to CI. This does not prove absence under arbitrary encoding, nor private-source confidentiality: public GitHub source still distributes these files, requiring owner policy. CI will run the same scanner on built browser JS/maps.


## 2026-12-19 • Recovery qualification

VPS operator to confirm reachability and prior immutable image. DBA and owner to approve real restore scope and recovery objectives. Verify same-snapshot integrity. [Results and next steps](RECOVERY_QUALIFICATION_2026-12-19.md).
