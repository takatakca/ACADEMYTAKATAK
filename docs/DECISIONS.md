# Academy architectural decisions

### 2026-12-19 · Écran 10 · [Verified runtime](P0_RUNTIME_2026-12-19.md) · NO-GO

Keep daemon image identity separate from the missing public API commit. Neither public fingerprints nor two isolated CI successes replace an approved rollback or passing main CI.


### 2026-12-18 · Écran 2 · Coolify / VPS1 · 08:39 EST · NO-GO

A successful job with PUBLIC_ENDPOINTS_UNVERIFIED supplies incident evidence only. Record skipped guest checks as unevaluated, keep current image and served SHA unknown, and retain the earlier independent record intact. Main, PR heads, workflows and production were left unchanged.

Signed Taktak · Écran 2 · [Work log](../WORKLOG.md)


### 2026-12-17 · Écran 10 · 23:38 EST · [P0 reconciliation](P0_NIGHT_RECONCILIATION_2026-12-17.md)

Evidence decision — keep runtime and build digests separate. Do not credit a backup job as recovery, simulated claims as real issuance, or isolated successful runs as release CI. Preserve historical observations and use a new dated pair. No production action approved.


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


Updated 2026-10-15. Maintain these decisions unless the owner explicitly approves revisions.

1. **TAKATAK-V1 is the master dashboard** for all identities, companies, teams, subscriptions, product entitlements and purchase lifecycle. Academy never creates a competing customer CRM or a standalone password/payment system. Learner workbooks are stored only in Academy, keyed by the opaque master identity, not shared across merchants.
2. **Separate frontend and database** for Academy coursework. Learning is indexed by the opaque V1 master identity ID; other merchant tenant data is not replicated.
3. **Paid content is server-gated** by the signed short-lived V1 product session. Free lesson access is public; a professional one-time purchase is not implied by Academy Plus.
4. **Current question banks and post-submission review are low-stakes educational exercises**, not private regulated exam content. Legacy source-based practice includes published answer keys. Reviewed, versioned candidate banks are authored into private PostgreSQL with separate V1 author/reviewer permission, not a guarantee of accredited high-stakes certification.
5. **Points only reward best score per course**, max 100, 80% passing, max three attempts in rolling 24h. Whole-program completion requires all component course lessons AND passed exams.
6. **Course content is generated editorial groundwork**, needing expert review, practice and accessibility improvement. No false assertion of active external AI tutoring or official course accreditation.
7. **Travel professional training is not a government-issued travel agency licence**, travel counsellor certificate or supplier credential. Regulatory claims require official approval.
8. **GitHub main is permitted for Academy** with coherent commits, SHA-aware updates, CI verification and handoff docs. TAKATAK-V1 has its own coordinator and release policy; PR #183 must follow it.
9. **Coolify deployment is opt-in and evidence-based**, protected by a passing CI SHA, deployment UUID and actual operational readiness. Secrets belong exclusively to Coolify/GitHub encrypted stores, not repository history.
10. **No fabricated integrations, conversions or testimonials.** A connected badge requires evidence of a live authorized provider request.
11. **Visual language is electric blue on deep navy.** Original learning illustrations are allowed, but official TAKATAK logos must use approved assets.
12. **Agent continuity is recorded in GitHub** in docs/PROJECT_STATUS.md, TASK_QUEUE.md, AGENT_HANDOFF.md, DEPLOYMENT.md, DECISIONS.md and WORKLOG.md.

13. **Staff exam publishing** requires V1-granted `academy_editor` for draft creation, `academy_reviewer` for publication, and two distinct TAKATAK master identities. Private questions reside only in Academy PostgreSQL; new student tickets bind five selected IDs, learner ID, course, version and expiration with an HMAC.

14. **Educational completion records** require actual completed lessons and passed course exams throughout a program; issuance stores a UUID, frozen course snapshot and earned points in Academy. Anonymous verification exposes no master identity; V1 authorizes `academy_awards_admin` revocation, with reason and audit. These are NOT external professional licences, identity verification or government accreditation.

15. **Release and revalidation**: Academy CI may be manually rerun on `main` through `workflow_dispatch`; the Coolify workflow still requires a successful run on the exact latest `main` SHA plus explicit opt-in. Documentation-only commits must not be misconstrued as a deployed code version.


16. **Exam replay prevention**: one-time candidate tickets carry a signed random UUID nonce; database migration 006 places a unique partial index on non-null `ticket_nonce` in scored attempts. The nonce is saved in the same transaction as grade, and conflicting submissions return HTTP 409. Do not treat a JWT/HMAC alone as sufficient one-time protection.
17. **Disposal-only database CI**: use GitHub Actions PostgreSQL 16 with an isolated random schema, apply ordered migrations and validate constraints. Do not connect CI to any live Academy database or use live credentials for tests. Green CI proves schema invariants in test, not live SSO or production readiness.


18. **Same-origin mutations:** all credentialed student and staff write endpoints require an exact trusted browser Origin including protocol, host and port. Bare host comparison does not protect an HTTPS session from same-host HTTP pages. Only local development may use HTTP. In production, configure proxy forwarding to preserve canonical HTTPS origin; do not bypass checks to fix misconfigured proxies.
19. **Concurrency evidence:** ephemeral PostgreSQL CI creates separate DB clients and races two attempted inserts with an identical nonce. Exactly one must persist, with the other rejected under SQLSTATE 23505; this does not replace a live V1 authenticated HTTP load test.


20. **Editorially reviewed lessons** are owned by Academy, versioned in database migration 007 and stored with opaque V1 author and independent reviewer identifiers. A newly published revision retires the previous one atomically under a per-course/lesson transaction lock. The original code-authored curriculum remains the fallback for lessons without an approved revision; it does not count as professionally reviewed content.
21. **Lesson-access preservation**: editorial revisions may change title, paragraphs and practical activity only. The static curriculum's free/Plus/purchase access, lesson slug, duration, exam milestones and master identity contract cannot be overridden by editorial input. The student route must verify access before querying for published body copy. All fields render as escaped React text.

22. **Source release evidence**: a passing 40-test CI on SHA `eef9e147` confirms the CMS code compiles and PostgreSQL 16 isolated test schema accepts migrations 001–007. The separate Academy Coolify production release requires successful live SSO and migrations, exact deployed SHA and HTTPS operational readiness; the V1 PR #183 merge is not the same as its production deployment.


23. **Personal Academy data access:** authenticated student export returns a complete bounded consistent JSON snapshot using only queries scoped by `master_identity_id`. It excludes central TAKATAK CRM, payments, secrets, question answer banks and unrelated students' records. Download response must be private/no-store with attachment disposition.
24. **Student-authored workbook erasure:** a separate explicit confirmation permits irreversible removal only from `academy_activity_submission` for the currently authenticated V1 subject. Past exam attempt audit, learning progress, issued educational awards and V1 identity/payment state remain unchanged. Do not silently infer full account deletion from workbook erasure; retention/backup decisions still require governance.


25. **Individual workbook erasure:** students may delete one of their own exercise responses (even after losing paid lesson access) using signed V1 identity, exact same-origin validation and explicit `DELETE THIS RESPONSE` confirmation. The DELETE query always scopes by `master_identity_id`, course and lesson, and never deletes progress, exams, awards, central customer records or another student’s notes.

26. **Privacy release evidence:** student-owned JSON export and whole-workbook/per-lesson deletions passed isolated PostgreSQL CI run `38943064719` (41 tests) on source `c28e9153`. Live user rights, backup retention and actual Academy deployment must be independently verified before claiming production readiness.


## 2026-11-05 — TAKATAKSTUDIO training candidate

STUDIO-ENGINE — Codex. Source branch `feat/studio-client-training-20261105`, draft; not deployed. Added six original practical lessons under `/courses/takatakstudio`: first production, scenes, characters/formats, agent/Ollama, Social review, ownership/recovery. Catalog, dashboard learning map and Resources link to the same course. It describes V1 PR #256's source candidate explicitly, including runner setup, pending publishing and manual media production gaps. No identity, purchase, entitlement, database or hosting change. Old green CI is not validation of this branch. Focused course checks run separately; full Academy checks pending dependency approval. Next: editorial review and exact-commit framework QA; deploy only after the existing V1/Academy readiness gates.


## 2026-11-05 — Studio training safety contract

STUDIO-ENGINE — Codex. Teach recovery in terms of evidence: stable request ID, saved-output ID, central credit event and actual provider/destination confirmation. An ambiguous billable result or upload must not be replayed automatically or repaired by creating a new operation. Review status can change after a handoff; a repeated handoff must not be taught as a new pending approval or proof of publication. Connected/read-only YouTube access is insufficient for upload. Commercial use requires actual asset provenance, account-plan license evidence and any necessary source/likeness/voice permissions; configured credentials alone prove none of these. V1 remains sole identity, permissions, billing and connection authority.


### Studio credits, collaborators and manual SONGER boundary

2026-11-05 — STUDIO-ENGINE — Codex. Customer TAKATAK retail credits, provider currency/credit expense and realized revenue/margin are separate measures. Unknown expense is not zero and cannot support a profit claim. Shared planning must expose one writer task per format/day and prevent hidden collaborator multipliers; parallel backend agents, automatic cost routing and automatic reuse are not operational in this candidate. Existing drafts remain discoverable through the tenant-scoped Library.

The owner's existing music service is SONGER. Use a manual companion workflow until provider-supported access and account-specific rights are verified; do not automate the website to simulate an API. [SONGER terms](https://songer.co/terms) restrict automated access. [Its ownership guidance](https://help.songer.co/en/articles/11332706-song-lyrics-and-artwork-ownership) describes rights in specific unlocked outputs, not resale rights to the service; [unlocking guidance](https://help.songer.co/en/articles/12577060-how-to-unlock-songs-in-songer) does not itself prove this account's plan or a particular song's rights. Preserve actual downloaded assets and applicable license evidence before commercialization.


## 2026-11-15 — immersive Academy direction
Keep the current independent Academy application and central TAKATAK-V1 identity/payment authority. Add an original `/universe` microsite, with no MasterClass copyrighted assets/code/text and no invented affiliations. Label all AI mentor/voice/cohort simulations as future goals until actual approved, consent-based, secure, cost-limited services pass live tests. New generated instructor likenesses/voices require rights and explicit AI disclosure. See `docs/AI_LEARNING_UNIVERSE.md`. M0 branch changes do not alter exam integrity, tenant privacy, billing or live deployment.

## 2026-11-15 University policy — organization permissions and content rights
- Full competitor FEATURE parity as a product checklist; never import MasterClass proprietary course videos, scripts, instructor likenesses, design assets or paywalled materials. Public help pages only establish capabilities, not access to private material.
- All 87 accessible TAKATAK repositories are candidate sources, not approved public training data; 13 are private. Readme/metadata audit is not a full code review. Protected client, family, legal, employee and credentials remain excluded without approved consent/redaction.
- Academy organization sponsor records in optional migration 008 are not TAKATAK-V1 identity or billing records. Never issue paid entitlement based on a seat row. Org manager access requires BOTH verified short-lived V1 manager entitlement AND active, approved organization membership in Academy; no role self-promotion, organization discovery, or cross-tenant grades.
- Institution/OBNL partnerships require actual signed terms, billing policy and privacy review. Lessons, voice and avatar outputs require original or licensed inputs, valid avatar consent, and accountable editor approval before commercial publication.


## 2026-11-15 — Coolify provisioning separated from launch
- Owner authorized continued Academy deployment preparation. Authorized operator inventory reports no Academy app or dedicated DB; never repurpose unknown production databases. Only GROUPE TAKATAK/production and explicitly selected server are acceptable.
- A reviewed Node22 Coolify bootstrap may create **undeployed** isolated Academy application and PostgreSQL 16 resource records after explicit operator API authorization. Default is read-only plan; only manual production GitHub Actions workflow with typed approval may apply. No domain until owner/DNS/TLS confirmation. No native automatic Git-push deploy bypass.
- Source bootstrap cannot access Coolify secrets or user infrastructure by itself; a passing CI does not prove resources created. Separate backed-up migrations, SSO, tenant privacy, mobile QA, financial gate and exact deployed SHA plus `/api/ready` are mandatory release evidence.

## 10 décembre 2026 — Academy

Le SHA présenté au public provient du BUILD_ID incorporé lors de la construction. L’évaluation des projets est humaine. L’apprenant choisit l’identifiant du réviseur à chaque version. Le réviseur doit détenir le droit V1 academy_reviewer. Une révision enregistrée est immuable pour préserver l’historique.

## 12 décembre 2026 — Vérification avant PLAN

Le nom d’une ressource sert à repérer un candidat. Avant de le réutiliser, le bootstrap rapproche son UUID avec les inventaires du projet en production et du serveur. Une destination explicitement fournie doit être vérifiable. Une base nécessite une confirmation explicite de visibilité privée. Toute divergence impose un nouvel inventaire avant la création.


## 2026-12-15 — candidate exchange invariants
Reject redirects in server-to-server identity exchange and accept only bounded JSON with the documented Academy product identity shape. A session must fit its explicit cookie budget; excess claims fail closed rather than being silently truncated. Use only synthetic test inputs; no real provider calls for candidate verification. Production integration compatibility remains a separate gate, not implied by unit or CI success.

## 2026-12-15 — recovery proof boundary
Keep synthetic backup/restore validation separate from production backup ownership, privileges, encryption, restore isolation and RPO/RTO. The CI drill uses temporary databases and does not read any real dump, secrets, V1 or Coolify. Require four test profiles for optional-schema compatibility and independent operator evidence for release.


## 2026-12-19 • Recovery qualification

For recovery of the current service reject a fallback that reuses its SHA or image digest. Require independent backup identity, measured age and full recovery duration. [Results and next steps](RECOVERY_QUALIFICATION_2026-12-19.md).
