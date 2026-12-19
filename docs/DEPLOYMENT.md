# TAKATAK Academy — Deployment runbook (Coolify)

### 2026-12-19 · Écran 10 · [Verified runtime](P0_RUNTIME_2026-12-19.md) · NO-GO

Existing routed service verified using host labels, local TLS and daemon image identity. Only one image tag found for the application. No known-good rollback qualified. Keep release blocked.


### 2026-12-18 · Écran 2 · Coolify / VPS1 · 08:39 EST · NO-GO

Two client paths failed differently. Envoy reported upstream timeouts while the runner returned no HTTP status. Check host availability, listener, proxy routing, then the routed container and daemon image. Compare like digest types and preserve any existing deployment receipt. No deployment or restart is a diagnostic step.

Signed Taktak · Écran 2 · [Work log](../WORKLOG.md)


### 2026-12-17 · Écran 10 · 23:38 EST · [P0 reconciliation](P0_NIGHT_RECONCILIATION_2026-12-17.md)

One existing route owner was identified in the inspected project. Coolify running tag 5d68ebad and build digests recorded. Current daemon identity, rollback and repeated public commit are still missing. No duplicate, restart, workflow retry on main or release action. Follow the restricted operator handoff.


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


**Current status:** a Dockerfile and gated GitHub Actions workflow exist. No verified production deployment or service configuration is currently recorded.

## Correct service ownership
- TAKATAK-V1 (`takatakca/takatak-v1`) is master account, subscriptions, refunds, product entitlements and billing.
- Academy (`takatakca/ACADEMYTAKATAK`) owns learning content, progress, examinations and program display.
- Academy runs as its own Coolify application attached to this repository's `main`, not as a cloned V1 identity system.

## Prerequisites (do NOT invent values)
1. Authorized Coolify team/project, actual server, Academy application UUID, published domain and TLS.
2. TAKATAK-V1 Academy bridge merged and deployed under V1 coordinator's release controls (PR #183).
3. Academy PostgreSQL database and backup. Apply `db/001_academy.sql` then `db/002_exam_attempt.sql` then `db/003_lesson_workbook.sql` then `db/004_private_exam_bank.sql` then `db/005_program_awards.sql` with explicit approval; never migrate silently on startup.
4. Provision Academy environment variables in Coolify:
   - `NEXT_PUBLIC_TAKATAK_DASHBOARD_URL`
   - `TAKATAK_ACADEMY_LAUNCH_URL` (V1 launch route)
   - `TAKATAK_ACADEMY_EXCHANGE_URL` (V1 one-use exchange route)
   - `TAKATAK_ACADEMY_SERVICE_TOKEN` (long secret shared with V1)
   - `ACADEMY_SESSION_SECRET` (independent random 32+ character key)
   - `DATABASE_URL` (Academy-only PostgreSQL).
5. V1 environment variables: `TAKATAK_ACADEMY_URL`, `ACADEMY_EXPERIENCE_CALLBACK_URL`, `TAKATAK_ACADEMY_SERVICE_TOKEN` matching Academy's token.
6. Use a dedicated Academy subdomain over HTTPS; avoid exposing tokens to the browser.

## Source CI
On this candidate, `.github/workflows/ci.yml` executes Node 22: `npm ci --no-audit --no-fund`, resolved-tree SBOM/audit, `npm run test`, synthetic restore, typecheck, lint, build, static/HTTP regressions and non-root container smoke; main remains unchanged. Test/compile success does not imply runtime authentication or database readiness.

## Coolify automation
`.github/workflows/deploy-coolify.yml` triggers only from a successful `Academy CI` run on the *current* `main` commit. Its production job is **disabled by default**. It requires:
- Repo Actions **variable** `ACADEMY_AUTODEPLOY_ENABLED=true` (explicit release decision).
- Repo Actions **secrets** `COOLIFY_WEBHOOK` (the single Academy resource `https://<coolify-host>/api/v1/deploy?uuid=<academy-uuid>&force=false`) and `COOLIFY_TOKEN` (deploy authorization; deployment inspection also needs read access).
- Repo Actions **variable** `ACADEMY_HEALTHCHECK_URL=https://<academy-public-origin>/api/ready`.
- `production` GitHub Environment; configure approval protection if required by release policy.

Workflow refuses missing or non-HTTPS configuration, ignores outdated CI revisions, requests a Coolify resource deploy, polls the returned deployment UUID and requires the deployed `commit` to match the verified Git SHA. Then checks the public `/api/ready` route for `ready:true`. API acceptance alone is **not** deployment proof.

Coolify docs: https://coolify.io/docs/core/automation/deploy-webhooks and https://coolify.io/docs/api/endpoints/deployments/get-deployment-by-uuid

IMPORTANT: Coolify automatic native GitHub deployment on push can bypass our CI gate. Configure it for external CI-triggered deployment only, or align native deploy policy with required quality gates.

## Live verification
- GET `/api/health`: app liveness and *configuration flags* only.
- GET `/api/ready`: HTTP 200 only when signed central auth bridge env and Academy progress/exam/workbook/private-bank/award tables are available and queryable; HTTP 503 otherwise.
- Run 90-second one-use code, replay and state mismatch smoke tests through V1.
- Validate guest paid-lesson denial and unauthorized exam POST denial.
- Validate actual persisted progress, grade best-score, three attempts in rolling 24 hours and program completion.
- Check `deployment_uuid`, commit, result and app health before communicating that release is live.
- If deployment fails, use Coolify logs, revert/rollback to last verified deployment; never run destructive migration to mask a problem.

## Instructor exam bank activation
V1 must issue short-lived, signed `academy_editor` entitlements to editorial staff and `academy_reviewer` entitlements to independent reviewers. The same master identity cannot publish its own draft. Do not grant roles locally or derive them from browser input. Apply migration 004, verify staff can create drafts at `/instructor/exams`, then have a **different** reviewer inspect and publish a version. A version becomes available to new sittings only after this transition; old public-source banks remain unaccredited low-stakes practice until replaced. Protect the PostgreSQL table and do not expose it through an anonymous database API.

## Academy educational completion awards
The optional program-completion award is issued only after every component course has all lessons completed **and** a passing exam, plus a current V1 entitlement when requesting the record. Its unguessable UUID is verifiable at `/verify/<award-uuid>` without disclosing the holder's master identity or name. A separate V1-signed `academy_awards_admin` entitlement authorizes `/instructor/awards` and the revocation API, which records the reason and administering master identity. The award is a non-accredited **internal educational record**; public verification does not prove who possesses the URL. Test issuance, duplicate prevention, authorized revocation and privacy before enabling in production.

## Revalidate `main` on demand
The Academy CI workflow supports `workflow_dispatch`. When documentation-only commits have advanced the HEAD past the last compiled source SHA, use **GitHub Actions → Academy CI → Run workflow → main** after obtaining authorized repository access. A passing manual CI on exact current HEAD can trigger the gated Coolify workflow if production deployment is explicitly enabled; do not bypass the two independent checks. No external restart/orchestrator is configured by this workflow.


## One-time exam replay migration and disposable database CI
- After authorized database backup and migrations 001–005, apply `db/006_exam_ticket_once.sql` before deploying application commits that require it.
- The migration adds a nullable ticket nonce to preserve historical attempts and a unique partial index so each new signed candidate session can be graded at most once. `/api/ready` requires that index for operational readiness.
- The `Academy CI` verification job creates disposable PostgreSQL 16 credentials only within the GitHub Actions ephemeral runner. It creates a random test schema, executes migrations 001–006 and validates workbook isolation, exam history and award constraints before the build. This CI database is never a production environment.
- New exam API error `exam_ticket_already_used` (409) tells the learner to reload for another attempt; repeated requests cannot farm points on one signed ticket.


## Origin checks and secure proxy
All student and instructor POST APIs now reject an Origin whose scheme, host, or port differs from the public request origin. Verify that Coolify/Traefik forwards the browser's HTTPS scheme and intended Academy domain to Next.js (`request.nextUrl.origin` must reflect that origin). Do not change API guards to host-only comparisons or disable CSRF controls for convenience. Check requests from mobile browsers after TLS setup; reject same-host HTTP and unrelated domains.

## SQL replay and ephemeral CI verification
Apply migration 006 before enabling the new exam POST handler. GitHub Actions PostgreSQL tests verify concurrent insertion with a shared nonce using independent connections and two-person editorial review constraint. A 409 `exam_ticket_already_used` means the learner must obtain a fresh signed ticket; neither a repeat submission nor a changed answer can bypass the uniqueness index. **Green isolated CI is not proof that production DB migrations ran.**


## Lesson editorial CMS — activation (migration 007)
- GitHub PR #183 has now been merged into TAKATAK-V1 (2026-10-16, merge commit `1c349ce4`); verify that V1 is **deployed** and SSO truly works before enabling the Academy production release.
- DBA must approve/backup the dedicated Academy PostgreSQL database and apply migrations in order **001 → 002 → 003 → 004 → 005 → 006 → 007**. Never apply a new migration silently at web startup.
- Migration 007 creates `academy_lesson_revision` with exactly one published version per course/lesson, immutable historical revisions, separate author/reviewer IDs. The new `/api/ready` requires this table to be queryable and returns HTTP 503 until configured.
- The staff page `/instructor/lessons` requires signed `academy_editor` or `academy_reviewer` entitlements from TAKATAK-V1; separate accounts must create and approve a real draft. Confirm unavailable roles return 403/404 as appropriate.
- Confirm the student lesson displays only the published revision after checking TAKATAK purchase entitlements; restricted content must not appear to guests or users of unrelated companies.
- Staging QA: draft new revision → GET versions as instructor → verify student still sees old version → different reviewer publishes → verify newly approved copy for an authorized student → verify previous version retired and not returned to students → test original curriculum fallback for untouched lessons.
- Do not activate Coolify auto-deploy until live SSO, migration 007, public HTTPS readiness, canonical Origin and deployment SHA have been verified.

### Latest validation checkpoint
Academy source `eef9e1478e31ed363be28976f292dbefcc28d595` passed GitHub Actions Academy CI run `38883044268` (40 tests, TypeScript, lint, build). This is **test** infrastructure, not a deployed Academy resource; migration 007 still needs DBA backup/approval and execution in the actual authorized service before release.


## Student export and workbook erasure QA
Academy exposes `GET /api/account/export` (authenticated JSON attachment) and `DELETE /api/account/workbooks` (authenticated HTTPS same-origin JSON with `{"confirmation":"DELETE MY WORKBOOKS"}`). Both require all existing Academy tables and the V1 SSO session. The export uses a consistent read-only repeatable-read PostgreSQL transaction and enforces 10,000 records per data category rather than silently truncating. Download must not be publicly cached. Verify an unauthorized account returns 401; an authenticated student sees **only** own progress, graded attempts, workbook answers and award records. Test deletion with two distinct V1 identities; deleting one user's workbook must preserve the other student's submissions and must not change grades, learning progress, or awards. Do not assume erasure reaches backups. Existing database migrations 001–007 are sufficient; no production SQL was executed by this code change.


## Individual saved-workbook erasure
`DELETE /api/workbook` accepts same-origin authenticated JSON `{"course":"<course-slug>","lesson":"<lesson-slug>","confirmation":"DELETE THIS RESPONSE"}`. It deletes only the matching `academy_activity_submission` row for the current TAKATAK master identity, even if that user's subscription to the lesson has since expired. Verify with two distinct V1 accounts and multiple saved lessons that one delete leaves the other student's and same student's unrelated responses intact; grades/awards/progress must remain unchanged. The UI requests a second explicit click. No additional SQL migration beyond existing 001–007 is required.

**Release validation checkpoint (2026-10-16):** last tested source SHA `c28e915376ffb8a25d534d125e790531be24af0d`, GitHub Academy CI run `38943064719`, 41 tests successful including disposable PostgreSQL, typecheck/lint/build. This does NOT prove production Coolify deployment; no real SSO student-workbook erasure smoke test occurred.


## 2026-11-05 — TAKATAKSTUDIO training candidate

STUDIO-ENGINE — Codex. Source branch `feat/studio-client-training-20261105`, draft; not deployed. Added six original practical lessons under `/courses/takatakstudio`: first production, scenes, characters/formats, agent/Ollama, Social review, ownership/recovery. Catalog, dashboard learning map and Resources link to the same course. It describes V1 PR #256's source candidate explicitly, including runner setup, pending publishing and manual media production gaps. No identity, purchase, entitlement, database or hosting change. Old green CI is not validation of this branch. Focused course checks run separately; full Academy checks pending dependency approval. Next: editorial review and exact-commit framework QA; deploy only after the existing V1/Academy readiness gates.


## 2026-11-05 — Studio training release boundary

STUDIO-ENGINE — Codex. The revised Studio lessons remain on draft PR #2; nothing was deployed. Two local content checks do not validate the Academy framework, V1 worker/database locks, media providers or publishing adapters. The saved `704d766a` has no PR-triggered workflow runs in the read-only GitHub lookup. Preserve the prior automatic-review rejection of dependency installation: no alternate installer or remote CI workaround was run. Studio flags remain off under V1 ownership; no Academy change enables a Studio runner, grants upload scope, buys credits or creates a publishing receipt. Full checks and the existing exact-SHA/SSO/DB/Coolify gates remain required before release.


### Latest Studio lesson alignment is source-only

2026-11-05 — STUDIO-ENGINE — Codex. New navigation/search, measured cost concepts and manual SONGER guidance describe the continuing V1 review candidate. The Academy changes do not enable parallel provider agents, automatic cost routing, automatic artifact reuse, SONGER site automation or any scheduler/publication adapter. SONGER account/plan access and specific commercial output rights have not been checked. Two course content checks and diff validation pass locally; existing deployment gates and installation-rejection limits still apply. No runtime credentials, CI dispatch or deployment changed.


## AI Universe branch does not authorize deployment (2026-11-15)
The public `/universe` route on `feat/ai-learning-universe-20261115` is source-only and explicitly labels AI tutor imagery as a concept. Its addition must not turn on `ACADEMY_AUTODEPLOY_ENABLED`, claim voice/LLM features or bypass the existing controlled Coolify, V1 master identity, reviewed migration and real readiness gates. No new secrets, deployment UUID or migrations were supplied for this phase. Confirm exact PR SHA, CI and accessibility before considering a reviewed release.

## University organization rollout gate (2026-11-15)
`db/008_organizations.sql` is an additive Academy-only migration candidate. It is NOT activated on any production database by source commits. `academy_organization`, `academy_org_membership`, `academy_org_program_seat` must be provisioned with V1-approved master identities; Academy does not create paid access. Organization dashboard uses server-side signed identity and membership + approved status, never browser role flags or unscoped reporting. `/api/ready` deliberately does not depend on the optional org tables until group enrollment is approved and supported. Confirm V1 exact release SSO/entitlements, schema backup, access revocation, two-organization isolation, no student PII exposure, and end-to-end tests before enabling. No enterprise seat or OBNL price is set here.


## First Coolify application/database from zero — 2026-11-15
The owner confirmed an authorized read-only Coolify inventory with **zero** Academy apps or dedicated databases. The GitHub deploy job was skipped by the explicit opt-in setting; absence of an app is a separate barrier. An isolated, manual bootstrap option is tracked in `docs/COOLIFY_FIRST_DEPLOYMENT.md`: `scripts/coolify-provision-academy.mjs` plus `.github/workflows/academy-coolify-bootstrap.yml`. The script verifies the exact GROUPE TAKATAK project/server, lists resources and creates at most one named Academy Dockerfile app and private PostgreSQL resource, **not started, not deployed, without a domain**. Existing unrelated resources remain unchanged. GitHub production Environment (required reviewers suggested), API secret and explicit typed `apply` approval are required to run. The script does not migrate, add environment secrets, issue charges or verify public readiness. Operator must follow first-time runbook and preserve actual UUID/SHA/health receipts. No Coolify access is available in this chat and no infrastructure exists as a result of writing these source files.

## 10 décembre 2026 — Academy

Le build Docker attend SOURCE_COMMIT, le SHA Git complet en minuscules du checkout construit. Configurer cette valeur dynamique comme argument de build et la vérifier sur une version candidate avant le premier déploiement. Le contrôle compare la valeur commit de /api/ready avec le SHA indiqué par Coolify et la CI. Le portfolio est facultatif. Faire approuver puis appliquer db/009_lab_portfolio.sql dans une transaction après sauvegarde, vérifier la restauration et les droits V1 puis activer ACADEMY_LABS_ENABLED=true. La migration 009 est indépendante de la migration 008.

Le partage public exige en plus ACADEMY_LAB_SHARING_ENABLED=true après approbation. Chaque lien requiert le consentement de l’apprenant et une version acceptée. Le lien expire après sept jours et peut être révoqué. Masquer les jetons de partage dans les journaux du proxy et appliquer la politique de conservation avant activation.

## 12 décembre 2026 — Vérification avant PLAN

Utiliser la [fiche de décision PLAN/APPLY](COOLIFY_FIRST_DEPLOYMENT.md) pour les contrôles préalables et les reçus à conserver. Le rapprochement exige les inventaires du projet en production, des ressources du serveur en cas de réutilisation et des destinations si une destination a été choisie.


## 2026-12-15 — exchange contract and existing-resource reconciliation
Candidate exchange requires a successful, non-redirected application/json response; it rejects bodies above 16 KiB (including streamed data), invalid identity fields and session tokens beyond the 3500-character budget. Validate the real V1 integration in a separately authorized environment with synthetic/approved learners. These limits guard a browser session; they do not prove that V1 is reachable or one-time codes are enforced. Never weaken the guard to force a successful exchange: reconcile the V1 contract first. Existing Academy public HTTP 200 prohibits assuming that provisioning is still from zero. Record actual application/database/deployment identity, image/commit, schema and isolated restore before any authorized change.

## Synthetic restore qualification (candidate, 2026-12-15)
Academy CI requires a separate logical dump/restore drill using the ephemeral PostgreSQL 16 service and no real backups. See docs/DB_RESTORE_REHEARSAL.md. Four profiles cover core 001–007 and optional 008/009 independently and combined. No ACL/ownership restore or production RPO/RTO proof is supplied by the drill. Historical first-provisioning instructions are not authorization to create duplicates: reconcile the existing Academy service and DB first.


### Container verification follow-up (23:40 EST)
CI 49719863998 (first source commit) passed build, test/restore and built-server HTTP; the Docker image built, image-user and exec UID guards passed, but the health check reset during startup (curl 56), then an empty JSON parse failed. Corrected the smoke harness to wait for readiness on refusal/reset with bounded retry and synthetic-container logs on exit; pinned the actual Node 22 Alpine image index digest observed from that successful image build. No production image was pushed. Exact-head CI required for the revised harness. GitHub Actions v4 runtime deprecation and ESLint 9 lifecycle remain follow-up dependency maintenance.


## 2026-12-19 • Recovery qualification

Keep sharing disabled until revocations are reconciled. Confirm the optional migration set before enabling labs. No deployment performed. [Results and next steps](RECOVERY_QUALIFICATION_2026-12-19.md).
