# TAKATAK Academy work log

## 2027-01-01 18 h 23 HNE — PR #19 en brouillon · Codex

Les trois routes sensibles partagent la valeur `no-referrer`. Les redirections du callback la posent aussi si l’état est invalide ou si l’échange échoue. Avant les règles Next.js, quatre cas d’erreur sur quinze scénarios simulés perdaient l’en-tête à `9ac220ae`. Les quinze passent après correction avec les dépendances simulées. Les tests de la PR couvrent la configuration Next.js et les réponses de redirection en mémoire. HOLD maintenu, aucune fusion, aucune mise en ligne ni vérification de production.

## 2026-12-31 — Referrer-Policy on token routes (Claude, cloud)

PR #18 was merged and its global `Referrer-Policy` overrode `no-referrer` on `/shared/[token]`, `/auth/callback` and `/api/account/export` (reproduced with `next start`). Fixed with per-route rules after the global one, plus a test. Draft PR; not merged, not deployed, live not checked.

## 2026-12-15 — bounded JSON mutation candidate (separate review)

Source-only hardening on a branch stacked on PR #9 at `e0d2568e0598c90a190faec84858e1e95624a298` (the concurrent restore rehearsal is retained). All 14 JSON write operations across 13 routes use an exact JSON media-type check and byte-bounded incremental UTF-8 body reads, preserving current endpoint-specific caps, authentication, origin rules and response shapes. 13/13 focused synthetic tests pass locally under Node 24; all 17 fetched API/helper TypeScript files parse after stripping types. Full Node 22/Next/PostgreSQL CI and real proxy behavior remain pending. This is not a production deployment or security certification. Infrastructure/SSO/restore/served SHA gates remain separate; no change to V1, billing, data or live service. See `docs/BOUNDED_JSON_MUTATIONS.md`.

Format: date | agent | branch/commit | status | completed | next
- 2026-12-29 | Claude @ cloud | claude/audit17-headers-sitemap-20261229 → PR for #17 | PR open, not merged or deployed | security headers, robots.txt, sitemap.xml; 318/318 local | review; live proof for #7 needs owner gate
- 2026-11-15 | GPT-6 @ ChatGPT | feat/coolify-academy-bootstrap-20261115 → review PR pending | source-only Coolify provisioning workflow+tests, CI pending; NOT LIVE | Verified main 2ef80385, app/db absent per owner's authorized inventory. Added guarded non-deploying first-time resource creator, dry-run plan, manual GitHub Environment gate and full operator runbook docs/COOLIFY_FIRST_DEPLOYMENT.md | next: exact CI, independent review, merge; authorized Coolify operator sets protected vars/token, plans/provisions; then backup+migrations, approved domain, V1 SSO and true public /api/ready proof.
- 2026-11-15 | GPT-6 @ ChatGPT | feat/university-role-org-foundation-20261115 → draft PR pending | original source candidate, CI pending, NOT deployed | MasterClass Executive feature ledger, 87-repo metadata/README curriculum inventory, campus roles, OBNL read-only portal, guarded signed manager + membership access, migration 008 and PostgreSQL tests | Review CI and UX; V1 signed org grants, sponsor contracts, migrations, paid entitlements and live release not yet activated.
- 2026-11-15 | GPT-6 @ ChatGPT | feat/ai-learning-universe-20261115 → draft PR #3 | source CI PASS #43758328810 at 5a9a5625, NOT DEPLOYED | Original responsive /universe microsite, source-aligned links and disclosures, tests + handoff; also fixed pre-existing merged takatakstudio missing practice exam (first CI #43758133808 failure) | Owner review/merge and independent visual/mobile checks; no live AI mentor or Academy production proof.

- 2026-11-05 | STUDIO-ENGINE — Codex | feat/studio-client-training-20261105 → draft PR #2 | ready for root review; not deployed | BEFORE: resumed 704d766a and read required continuity. DURING: aligned six lessons with revised navigation/Library search, bounded shared-task retail-credit planning versus unknown supplier expense, manual SONGER rights workflow, one-attempt/held recovery, provenance and current Social review status. AFTER: 2 focused course checks + diff check pass on Node 24; saved SHA has no PR workflow runs | final V1 source/editorial review and exact-candidate framework/SSO QA remain; no installation/CI workaround, migration, deployment or provider spend

- 2026-11-05 | STUDIO-ENGINE @ ChatGPT Work | feat/studio-client-training-20261105 | source in development | Six free Studio lessons, scene/agent/Ollama/social-review and single-source-of-truth guidance, dashboard mapping and resource card | focused content checks; draft review; no Academy production deployment

- 2026-10-15 | ChatGPT/GitHub | main / f176531a (source), 119a8c72 (pre-handoff docs) | CI PASS run 38792169955; production NOT deployed | Built 004 private reviewed exam bank with two-person editor/reviewer controls, 5-question signed randomized exam tickets and source-versioned attempt records; built 005 educational awards with real program eligibility, pseudonymous public verification, V1-authorized revocation APIs/screens; updated student UI and CI manual dispatch; committed all five durable docs | Activate approved PostgreSQL migrations 001–005, V1 PR #183 and staff roles, Coolify app/secrets; independently QA real student flows; continue editorial/teacher tools and source-level tests meanwhile.
- 2026-10-15 | ChatGPT/GitHub | main / 043f059b | source CI PASS (38775342885); NOT deployed | Fixed workbook validator import after TypeScript failures. Unit tests, typecheck, lint and Next.js build passed. Coolify jobs intentionally skipped because release is not enabled. | Deploy only after V1 PR #183, approved Academy migrations 001-003, runtime secrets and live SSO/DB verification; proceed on independent Academy tasks meanwhile.
- 2026-10-15 | ChatGPT/GitHub | main / d6d296fc (pre-worklog) | source pushed; newest CI queued; NOT deployed | Fixed completed-program calculation, optimized transcript reads, added safe return-to-lesson login and tests, student workbooks + migration 003, answer-feedback reviews, readiness route, opt-in verified Coolify deploy workflow, five durable docs including AGENT_HANDOFF.md | Verify latest Academy CI run; merge V1 PR #183 only by coordinator; approve/apply 001-003 and configure Coolify/SSO secrets for real deployment; build authorized private exams and instructor content.
- 2026-10-15 | ChatGPT/GitHub | main / ab89b691 | done (source + CI passed; NOT deployed) | Expanded TAKATAK-V1 training to 29 courses / 145 lessons, 8 multi-course programs, 145 low-stakes exam questions, signed-in exam submission with 80% pass/100 max points, rolling attempt limit, best-score transcripts, four original vector course illustration themes, 55 dashboard navigation-to-course links, mobile UI, migration db/002 and tests; Academy CI run 38735730063 succeeded | V1 PR #183 remains open; review/merge it under V1 release controls, provision Academy Coolify/HTTPS + secrets + database, approve/apply db/001 and db/002, test SSO and exam persistence; implement centralized paid V1 billing, improve curriculum and move item bank private before high-stakes certificates.
- 2026-10-15 | ChatGPT/GitHub | main | foundation pushed, CI verifying | Built responsive Next.js Academy, 8 courses, free/freemium/one-time access rules, secure TAKATAK-V1 launch/exchange client, signed sessions, PostgreSQL progress API, resources/pricing/partner pages, CI and Docker | Integrate V1 Academy launch/exchange through reviewed V1 PR; finish tested billing plans and migrations; configure Academy Coolify deployment with real secrets.
- 2026-10-15 | initial | main | done | README-only GitHub repository created | see foundation work


- 2026-10-15 | ChatGPT/GitHub | main / 4e3213f (source checkpoint) | PostgreSQL CI first run pending; NOT deployed | Added single-use signed exam ticket nonces, migration 006 unique index, HTTP replay conflict handling, student error UI, disposable PostgreSQL 16 CI, SQL invariants across migrations 001–006 | Inspect first full CI with Postgres, fix any errors, then verify green build; apply migrations and exercise live SSO only with authorized Academy infrastructure.


- 2026-10-15 | ChatGPT/GitHub | main / 01e7cbc0 (source) | newer CI pending; NOT deployed | Replayed-exam nonce with schema 006; disposable PostgreSQL 16 tests executed; independent-connection concurrent insert test and author/reviewer DB constraint verified (run 38848221344, 35 tests). Hardened all 7 student/staff POST endpoint Origins and progress payload length. | Check exact latest source SHA CI, update handoff proof, authorized DBA migration 006 and V1/Coolify configuration, then run real live SSO and access smoke tests.

- 2026-10-15 | ChatGPT/GitHub | main / 01e7cbc0 | VERIFIED: CI 38848457760 passed, 37 tests (ephemeral Postgres 16), typecheck, lint, build; NOT DEPLOYED | Confirmed concurrent one-use exam ticket enforcement and all authenticated write Origin protections in green source build. | Continue V1 release integration, approve migrations 001–006 and provision/verify Coolify; full staging SSO and API E2E required before production.


- 2026-10-16 | ChatGPT/GitHub | main / eef9e147 (source checkpoint) | New CI verifying; production not verified | Confirmed V1 PR #183 merged 2026-10-16 (SHA 1c349ce4); implemented lesson editorial migration 007, safe server-authorized draft and independent reviewer publish endpoints, restricted responsive instructor UI, entitlement-checked published lesson rendering, migration tests, and React Compiler lint correction | Inspect final source CI and document passed run; approved PostgreSQL 007 migration, actual V1 SSO/permissions, Coolify provisioning and live student editorial review remain outstanding.

- 2026-10-16 | ChatGPT/GitHub | main / eef9e147 | CI PASS run 38883044268, 40/40 tests, TypeScript, lint, Next.js build; NOT deployed | Instructor lesson draft, independent review, publication, migration 007, gated student lesson copy, all migration constraint tests. Fixed React Compiler lint; verified V1 bridge PR #183 merged. | Next authorized stage: live V1 bridge verification, Academy PostgreSQL migrations 001–007, Coolify app/secrets, instructor role issuance, real access and publishing E2E; independently improve educational syllabus meanwhile.


- 2026-10-16 | ChatGPT/GitHub | main / 1cf1184c (source checkpoint) | CI pending; not live | Added Academy student data export (consistent scoped snapshot, private JSON download), explicit-confirmation same-origin workbook erasure, self-service account controls, and disposable Postgres isolation + preservation test. No data changed in live services. | Verify newest source CI; update handoff with evidence. Production tasks remain V1 SSO runtime verification, Postgres migrations 001–007, Coolify config and actual user authorization smoke tests.


- 2026-10-16 | ChatGPT/GitHub | main / c28e9153 (source) | CI pending; production not verified | Added per-lesson workbook deletion API and two-step UI with same-origin confirmation; modified Postgres DB integration test to prove same student/other student isolation; styled mobile confirmations. | Verify final CI, document passed run, then continue independent fixes. Live deployment still requires authorized Academy app, V1 SSO, migrations 001–007, protected Coolify config and real user QA.

- 2026-10-16 | ChatGPT/GitHub | main / c28e9153 | VERIFIED CI run 38943064719 (41/41 passed, npm install, Postgres integration tests, TS, lint, build); NOT deployed | Completed personal student export, whole-workbook and per-lesson note erasure with scoped SQL, explicit confirmations, cross-identity regression. | Authorized Academy DB migrations, V1 runtime SSO, Coolify setup and real browser QA remain blockers.


## 2026-11-05 — TAKATAKSTUDIO training candidate

STUDIO-ENGINE — Codex. Source branch `feat/studio-client-training-20261105`, draft; not deployed. Added six original practical lessons under `/courses/takatakstudio`: first production, scenes, characters/formats, agent/Ollama, Social review, ownership/recovery. Catalog, dashboard learning map and Resources link to the same course. It describes V1 PR #256's source candidate explicitly, including runner setup, pending publishing and manual media production gaps. No identity, purchase, entitlement, database or hosting change. Old green CI is not validation of this branch. Focused course checks run separately; full Academy checks pending dependency approval. Next: editorial review and exact-commit framework QA; deploy only after the existing V1/Academy readiness gates.


- 2026-12-05 | Taktak | main / audit initial sur SHA 5d68ebadf68ffbf94716a357c565a7424669b810 | reprise vérifiée, NOT LIVE | Relu AGENTS, README, WORKLOG, handoff, queue, status, deployment, V1 contract, Coolify runbook, migrations, bootstrap script, GitHub PR/issues/Actions et notes Drive Academy. PR ouvertes 0, issues ouvertes 0; #1 et #4 fermées « not planned ». Dernière CI connue 43804269936 SUCCESS sur main; déploiement Coolify 43804406776 SKIPPED. Aucun UUID Coolify, déploiement SHA, domaine, SSO réel ou /api/ready public confirmé. Rapport détaillé : docs/RESTART_AUDIT_2026-12-05.md | next: opérateur autorisé revalide Coolify, PLAN puis APPLY approuvé; provisionne DB privée + backups, fait approuver migrations 001–007, configure SSO V1, domaine/TLS, déploie et vérifie readiness; checkout reste exclusivement V1 après approbation; révision éditoriale des 29 parcours/145 leçons à planifier. Aucun secret, paiement, migration ou infrastructure modifié. — Taktak


- 2026-12-06 | Taktak | main / documentation checkpoint (starting baseline 666f1714b0e9d4b1501ca349110fec21f4e178e2) | finalization in progress, NOT LIVE | BEFORE: re-read GitHub main, PRs/issues, Actions, AGENTS, README, handoff, queue, project status, deployment/V1/Coolify docs and Academy Drive folder. Read the latest Metricool parity note updated 2026-12-05, MasterClass University note, AI Learning Universe, Academy master sheet, phased plan and Knowledge plan. Checked one direct competitor (MasterClass Executive) against its official public product/Help Center. DURING: added docs/COMPETITIVE_GAP_REVIEW_MASTERCLASS_2026-12-06.md (selected Applied Learning Portfolio + AI Labs as next product gap), docs/SOCIAL_PLATFORM_OPERATIONS_CURRICULUM_2026-12-06.md (Metricool/provider operations curriculum, no V1 edits), docs/FINALIZATION_STATUS_2026-12-06.md and a dated section in TASK_QUEUE. AFTER: re-read latest GitHub main/PRs/issues/Actions; 0 open PRs, 0 open issues. Latest Academy CI still run 43804269936 SUCCESS on SHA 5d68ebad; latest Coolify deploy 43804406776 SKIPPED. Current main documentation-only commits; no new source CI triggered. No app code, V1 code, secrets, billing, payments, database, migration, Coolify resource, DNS, OAuth or external provider state changed. No owner approval or secrets supplied. | next: owner/operator Coolify Environment values and explicit resource creation approval; private PG/backups/migrations 001–007; real V1 SSO; approved domain/TLS; exact SHA deploy and /api/ready proof; owner-approved V1 checkout; editorial review 29/145; build portfolio/labs and remaining competitor gaps. Detailed checkpoint: docs/FINALIZATION_STATUS_2026-12-06.md. Signed — Taktak

## 10 décembre 2026 — Academy

Le catalogue contient 30 parcours, 151 leçons et 8 programmes (voir l’inventaire daté). Le candidat ajoute le SHA de build à /api/ready et le vérifie lors du déploiement. Il ajoute deux laboratoires bilingues avec dépôt privé versionné, export et évaluation manuelle par un enseignant désigné. Voir le ticket #7 pour les résultats des contrôles et les prérequis de production.

## 12 décembre 2026 — Vérification avant PLAN

Reprise de la PR nº 8 à 30eee7eb, initialement sans conflit avec a1c6193f. CI 48661931948 réussie, 59 tests et parcours HTTP. Les deux contrôles Studio s’ajoutent localement. Des inventaires fictifs ont reproduit des erreurs de rapprochement dans le bootstrap. Le correctif vérifie la cible et la reprise après création partielle. Suite locale étendue sur PostgreSQL 16.16, 63/63. Résultat CI du nouveau commit et décisions de production dans le ticket nº 7 et le journal Drive.

- 2026-12-14 | Chat fleet 7/15 | stacked follow-up to PR #8 (a8bbc2a8), draft only | NOT LIVE | Include Studio .mjs tests in the standard npm test command, expose baked commit on liveness without changing its semantics, and verify both endpoint identities plus portfolio export headers/content in the existing isolated HTTP test. Proposed domain academy.takatak.ca did not resolve in the read-only check at 02:33 EST; no HTTP response or served SHA. CI must be checked for the exact follow-up revision. No merge, production deployment, PLAN/APPLY, migrations, secret handling or payment actions. Next: owner review of draft and PR #8; approved domain and protected target; push CI, reviewed PLAN, separately authorized APPLY, private DB/restore and SSO; exact deployed commit and real readiness.

- 2026-12-14 | supervisor pass 03:46 EST | draft PR #9 follow-up | NOT LIVE | Corrected bridge readiness and liveness configuration reporting to use the same endpoint validation as launch/exchange. Invalid or insecure endpoints now fail the configuration gate; malformed callback states cannot reach unequal-byte timingSafeEqual. Added pure regression tests plus local launch/invalid-state/guest-export HTTP smoke checks (no external identity exchange). Production probe at 03:46:30 EST returned curl exit 6 / HTTP 000 on all three proposed-domain URLs; GitHub control host also failed local DNS; web retrieval unavailable. CI pending; no merge, deployment, migrations or credentials. Real SSO and public readiness remain unverified.

- 2026-12-14 | supervisor pass 06:44 EST | draft PR #9 | NOT LIVE | Local curl at 06:44:55 EST returned exit 6 / HTTP 000 for Academy homepage, health, ready and github.com control. Web retrieval and DoH unavailable. Added independently named read-only public-evidence workflow and unit-tested probe: fixed proposed Academy host, DNS A/AAAA plus control, HTTPS GET no credentials/no redirects, bounded bodies, allowlisted JSON fields, timestamp and separate endpoint/SHA verdict. No production environment or deployment trigger. Diagnostic job success means evidence collected, not production readiness or SSO/restore proof. CI and public evidence must be read back for exact revision.

- 2026-12-14 | Fleet supervisor continuation | draft PR #9 | public service previously reachable, release SHA unverified | Extended the independently named read-only diagnostic to six guest routes: program directory, two free lessons, one sampled locked premium lesson, unauthenticated export and instructor API denial. Fixed HTTPS GETs only; no credentials, redirects, or private API bodies read; only public titles, status and boolean assertions logged. Regression coverage rejects false positives; guest smoke is distinct from authenticated SSO, restore, or release certification. Browser read-only access requires originating browser context and was unavailable; no operator console or production changes. Read back exact diagnostic and CI logs before asserting results.

- 2026-12-14 | Fleet supervisor continuation | draft PR #9 | fixed duplicate brand suffix in nine route metadata definitions after public Programs title displayed `Learning Programs | TAKATAK Academy | TAKATAK Academy`; root template remains authoritative. Added local HTTP regression for five public pages to the existing isolated CI smoke test. Prior public evidence (06:51:49–51 EST): core 3/3 HTTP 200; guest 6/6, including protected sample hidden and private API denials with no-store; commit remains null. No live mutation. Verify exact new CI result separately.

- 2026-12-14 | Fleet supervisor pass 08:47 EST | PR #9 draft only | Coolify operator inventory unavailable; no API connector or approved browser context. Read-only follow-up expands production route matrix to all 30 courses and 8 programs, plus guest/private gates; records public Coolify panel response without cookies, redirects, login or inventory access. Adds exact source-to-manifest check and structural audit for all 151 lessons (nonempty content, valid duration/access, practical activity, no placeholders). No merge/deploy/migration/payment. Recheck public run and CI on exact candidate SHA.

- 2026-12-14 | Fleet supervisor pass 08:47 EST | follow-up diagnostic hardening | The first 44-route runner pass at 08:53 EST saw DNS A records but no HTTPS response (Academy fetch failed/ECONNREFUSED; Coolify panel fetch failed). Added a circuit breaker: do not fan out 44 page requests unless all three core endpoints return HTTP 200. Added safe fetch error details and a serial curl GET/TLS diagnostic (no redirects, credentials or login). Recheck before interpreting as service outage; prior 06:53 EST public evidence had succeeded.

- 2026-12-14 | Fleet supervisor pass 08:47 EST | live service incident recheck | Read-only runner at 08:55:37 EST: academy A 31.220.96.134; homepage, /api/health, /api/ready all ECONNREFUSED, curl exit 7 / HTTP 000. Coolify panel A 209.145.49.63, HTTPS GET HTTP 502, TLS verify result 0; no sign-in or inventory attempted. A first matrix version continued 44 page probes after core failure; hardened circuit breaker now skips guest fan-out unless all three core endpoints are HTTP 200. Prior 06:53 EST checks had succeeded, so current failure is a newer observation, not proof of permanent outage. Exact fresh check after this guard is required.

- 2026-12-14 | Fleet supervisor pass 08:47 EST | circuit-breaker correction | The first circuit-breaker patch only added the helper but did not replace the main guest fan-out; this follow-up now gates all 44 route requests on three HTTP 200 core endpoints and adds a regression test. Read-only runner at 08:56 EST: Academy homepage/health/ready HTTP 503, body/title `Site not available` for homepage; DNS A 31.220.96.134; Coolify panel HTTPS 302 (redirect present, not followed), A 209.145.49.63. No sign-in, cookies, redirect following or inventory query. Guest matrix remains unverified due core 503. CI and a fresh low-impact diagnostic pending.

- 2026-12-14 | Fleet supervisor 08:58 EST | Candidate SHA 64d3402b | CI 49302968904 SUCCESS 72/72, 0 failed/skipped; automated structural curriculum audit 30 courses / 8 programs / 151 lessons; public runner 49302969202 observed academy.takatak.ca HTTP 503 (Site not available), health and ready HTTP 503, TLS verified, A 31.220.96.134; coolify.takatak.ca A 209.145.49.63, HTTPS 302, no sign-in. Guest matrix correctly skipped after core endpoint failure. Main unchanged, no main push CI, PR #8 open, PR #9 draft. Coolify inventory/UUID/deployed SHA, SSO and DB restore remain owner/operator blockers. Detailed checkpoint in docs/CURRICULUM_INTEGRITY_AUDIT_2026-12-14.md. No merge/deploy/purchase/payment/email/reset/logout/secrets/migration.

- 2026-12-14 | Fleet supervisor 09:00 EST | production 44-route diagnostic | Core 3/3 HTTP 200; all 30 course pages 30/30 passed unique title + curriculum outline; 8 program details and /programs directory all HTTP 200 with correct roadmap/cards but failed title quality only (two `TAKATAK Academy` suffixes); 2 free lessons passed, locked sample correctly withheld, export 401 no-store, instructor API 403 no-store. Total 35/44 quality checks passed; exactly 9 duplicate-brand title failures. Candidate source already removes the suffix; expanded local CI HTTP smoke now checks 42 public routes (3 static + directory + 8 programs + 30 courses) to prove the full candidate correction before any owner-approved release.

- 2026-12-14 | Fleet supervisor 09:03 EST | candidate e7b212d6 | CI 49303855443 SUCCESS 72/72, 0 fail/skip; local metadata/catalog smoke 42/42 public routes passed (3 static, directory, 8 program details, 30 courses). Curriculum structural audit: 30 courses, 8 programs, 151 lessons, source manifest exact, program refs resolve, nonempty lesson content/activity, valid access/duration, no placeholders. Public runner 49303855470 at 09:02:16 EST: core 3/3 HTTP 200; served commit null; guest 35/44. All 30 course pages pass; 9 program titles fail only duplicate brand suffix; two free lessons, locked premium sample, export 401 no-store and instructor API 403 no-store pass. Coolify panel A 209.145.49.63, HTTP 302, TLS verified; no login or inventory. Main a1c6193f unchanged, 0 matching push CI, last deploy 43804406776 skipped. Full audit in docs/CURRICULUM_INTEGRITY_AUDIT_2026-12-14.md. No merge/deploy/purchase/payment/email/external send/reset/logout/secrets/migration.

- 2026-12-14 | Fleet supervisor 09:06 EST | latest PR head f9e38cd6 (docs/worklog only), source candidate e7b212d6 | CI 49304393662 SUCCESS 72/72, 0 fail/skip; candidate local metadata/catalog smoke 42/42 routes passed (3 static + directory + 8 programs + 30 courses), unique title suffix and expected structure. Latest public diagnostic 49304393657 at 09:05:28 EST: core 3/3 HTTP 200, served SHA null; guest 35/44. All 30 course pages pass; 9 program directory/detail title checks fail duplicate Academy suffix; free samples, locked premium sample and private API denials pass. Coolify panel HTTP 302, no sign-in or inventory. Intermittent 503 at 08:57–08:58 recovered by 09:00. Main unchanged; 0 push CI for main; last Coolify deploy 43804406776 skipped. Report docs/CURRICULUM_INTEGRITY_AUDIT_2026-12-14.md refreshed. No merge/deploy/purchase/payment/email/external send/reset/logout/secrets/migration.


- 2026-12-15 | successor Academy audit | Re-read #7/#8/#9 and Drive; 00:05 EST repeat GET returned 200 on homepage, health and ready, but production has no commit field. First homepage request and Coolify panel timed out; no access to resource inventory. Candidate-only identity exchange hardening: reject redirects; limit JSON response bytes and identity/cookie size; reject malformed claims; seven isolated synthetic tests pass under Node 24. Exact-head repository CI pending. No production writes, credentials, merges, deployments, migrations or billing. Maintain owner release gates.

- 2026-12-15 | successor recovery phase | Add CI-only logical PostgreSQL dump/restore rehearsal for 001–007, +008, +009, both, synthetic fixtures, schema/data comparison and post-restore invariants. Shell syntax and two refusal checks validated locally; exact-head CI required. Production database remains untouched; real backup and restore evidence not implied. See docs/DB_RESTORE_REHEARSAL.md.

- 2026-12-15 | Academy bounded-writes review | First CI 49469892168: 92/92 tests and four synthetic restore profiles passed; TypeScript failed in portfolio route due to a catch variable shadowing its error-response helper. Corrected catch variable name, local 13/13 tests re-passed; require new exact-head CI. No production change.


## 2026-12-15 23:35–23:40 EST — successor audit / assessment and supply-chain candidate

Main unchanged at `a1c6193ff83abfd19449bcb65f7c310af73b3d5d`. Draft #9 at `e0d2568e0598c90a190faec84858e1e95624a298` (CI 49469607739: 79/79 and 4/4 synthetic restore profiles), draft #10 at `8bf99dbdf8111dba54c6419318df8fceac1f185e` (CI 49470088853: 92/92, 4/4 synthetic restores, TypeScript/lint/build, 42 public-route checks and portfolio). New stacked draft keeps both existing review branches intact. See `docs/ACADEMY_AUDIT_SUCCESSOR_2026-12-15.md` for policy decisions, evidence and owner gates. Direct public HTTPS GET at 23:35:25 EST: home/health/ready 200, TLS verification zero, title TAKATAK Academy | Learn. Build. Grow.; ready true and service takatak-academy but both reported commit absent/null. Coolify panel 302 to /login; no sign-in or resource inventory. Availability confirmed at that instant; certification NO-GO. No production changes.

Candidate: lockfile v3, npm ci, Next and ESLint configuration 16.5.2 (npm audit before 1 critical / 2 high, after 0 reported; 454 resolved entries with integrity; local CycloneDX 1.5 360 installed components); candidate-only mastery ledger distinguishes practice scores from independently reviewed bank versions, protects private feedback, retains historical awards, checks ticket source/version, adds synthetic HTTP and SQL regressions and non-root image verification. Local alternate Node24 invocation 81 passed/2 DB tests skipped, TypeScript pass, lint no errors (one prior warning); full Node22/PostgreSQL CI required. These are conservative candidate proposals, not approved product policy or deployed behavior. Teacher access scope, repository-source distribution, real provider claims, branch rules and production backup/restore are explicit owner gates.


### Follow-on: recovered private regression patch
The private audit patch was recovered from the Library and adapted onto this draft without changing #10: 15 additional focused tests including all route-specific caps, stalled cancellation and huge declared lengths; local 28/28 request-body tests passed. 98 built-server HTTP checks (14 operations × 7 cases) now execute in disposable PostgreSQL CI and remain pending until the exact run finishes. Includes known-length and chunked oversize, exact cap, malformed JSON, media type, cross-origin and guest checks.


### Container verification follow-up (23:40 EST)
CI 49719863998 (first source commit) passed build, test/restore and built-server HTTP; the Docker image built, image-user and exec UID guards passed, but the health check reset during startup (curl 56), then an empty JSON parse failed. Corrected the smoke harness to wait for readiness on refusal/reset with bounded retry and synthetic-container logs on exit; pinned the actual Node 22 Alpine image index digest observed from that successful image build. No production image was pushed. Exact-head CI required for the revised harness. GitHub Actions v4 runtime deprecation and ESLint 9 lifecycle remain follow-up dependency maintenance.


### Source confidentiality regression, 23:41 EST
The second CI 49719944961 (head 9419a08a; PR merge-test ref 55318cde) verified 111/111 tests, 0 fail/skip, 4/4 synthetic restores, 0 npm audit vulnerabilities, typecheck/lint/build, 42 public routes, 98 transport cases, extended HTML/RSC paid/teacher/replay/private-grade checks and portfolio. Only the initial container health startup race failed; the next commit pin/wait correction is retained. In addition, scanned the actual local Next build: 30 courses / 151 lessons; all 82 restricted lessons (309 full text/activity samples), 150 practice answer explanations, 58 browser JS chunks, zero exact literal/JSON-escaped matches. An automated regression scanner is added to CI. This does not prove absence under arbitrary encoding, nor private-source confidentiality: public GitHub source still distributes these files, requiring owner policy. CI will run the same scanner on built browser JS/maps.


## Final source qualification — 2026-12-15 23:43 EST

**PASS candidate source / NO-GO production certification.** PR #11 source head `e4fa78cd6c36e13a18b37cd89759ffb7c3391a9b`, integration test ref `34720c85bdc2ed990680f223094d226057f717d0`: [CI 49720307467](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720307467/job/153162012853) SUCCESS, 111/111 tests (0 failed/skipped), four synthetic restore profiles, npm audit 0 reported vulnerabilities, TypeScript, ESLint, Next production build, 42 metadata/catalog routes, 98 transport HTTP checks, extended HTML/RSC, private-grade/replay/teacher/portfolio tests, static browser scan 82 restricted lessons/309 samples + 150 practice explanations/58 files/0 literal matches. Docker build and runtime `UID=1000` and HTTP health commit matched CI integration SHA. The previous container smoke failure (connection reset during startup) was corrected by bounded wait; no production release. Final handoff adds one test-only entitlement matrix (151 lessons × 9 identities = 1,359 synthetic assertions, 863 allows, 496 denies; local 8/8 access tests passed) plus documentation reconciliation; require this final head's own CI. No production mutation.

Public 23:39:12–23:39:19 EST: three endpoints 200, commit absent, 35/44 guest quality (42 HTTP200, one 401, one 403), nine duplicate-brand titles; Coolify 302 /login. Direct DNS resolver failure also affected github.com: not proof of NXDOMAIN. Main `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` unchanged, #9 and #10 preserved draft. Private local evidence bundle saved separately (audit, SBOM, tests, build, public probe). Owner gates remain as in the detailed audit.

**V1 contradiction reconciled:** [V1 PR #183](https://github.com/takatakca/takatak-v1/pull/183) was merged at 2026-10-16T05:34:34Z, commit `1c349ce40ef36ed92d115fb675f0df7fa3d0d465`; no need to merge it again. Current upstream main `fcb2200d5112eb3af162470660c572984e3582e1`, read-only source inspection of launch/exchange and `src/lib/experiences/academy-experience-access.ts` confirms 43-character state/code, 90s code TTL, one-use updateMany, 10m session, JSON envelope compatible in normal case; still returns only `academy_free`. Six synthetic shape/access checks passed. Therefore paid Plus, single course, editor/reviewer and organization/admin grants require V1 owner implementation/approval and real deployment evidence; they cannot be qualified by Academy synthetic cookies. No actual provider code, login, password, account, payment or secret was used. No changes to V1 repository.

Additional residuals: review score/boolean consistency for historical/imported exam rows before accepting mastery policy; resource inventory and production backup outstanding. Maintain separate date-stamped approved educational/content-distribution decision and staff scope. Re-read final CI, then match deployed SHA, actual SSO, PostgreSQL backup/restore and release approval before LIVE certification.



## 2026-12-19 • Portfolio recovery candidate

Verified two synthetic recovery pairs and bilingual sharing controls. 123 tests passed locally. Production is unverified. [Recovery notes](docs/PORTFOLIO_RECOVERY_2026-12-19.md).


## 2026-12-19 • Completion record recovery candidate

Exercised the 25-lesson program, issuance, revocation and two isolated restores. The older reader ignored the hold. Both readers refused reissue on the reconciled copy. [Award recovery](docs/AWARD_RECOVERY_2026-12-19.md).


## 2026-12-19 • Workbook and review recovery

Completed the synthetic single and bulk erasure journey, independent publication and project review. All three readers showed stale data before reconciliation. Reference preserved. [Evidence](docs/LEARNING_RECOVERY_2026-12-19.md).

TAKTAK_DONE • Taktak / Academy • 2026-12-19 EST


## 2026-12-19 • Assessment recovery qualification

Seven synthetic restores, 229 HTTP observations and 12 React submissions. Restoring old decisions reactivated retired assessment issuance, lost attempts and restored withdrawn sharing on an unchanged generation. Simulated provider consumption remained independent. [Signed evidence](docs/ASSESSMENT_RECOVERY_2026-12-19.md).


## 2026-12-19 • Recovery reconciliation

Built a read-only synthetic comparison command. All five single-table regressions detected. Local suite 149/149 and 26 verifier checks as expected. [Signed evidence](docs/RECOVERY_RECONCILIATION_2026-12-19.md).


## 2026-12-19 • Recovery event journal

Recorded 24 synthetic receipts. All 27 journal checks met expectations. The repository passed 174/174 and the held candidate denied 28/28 protected requests. [Signed evidence](docs/RECOVERY_JOURNAL_2026-12-19.md).


## 2026-12-19 • Collector crash recovery

Eight process interruptions, 24 effects for 24 decisions, zero duplicates or omissions observed. All 198 tests passed locally. [Signed evidence](docs/COLLECTOR_RECOVERY_2026-12-19.md).


## 2026-12-19 • Witness recovery

Nine process interruptions. All 24 decisions applied exactly once in this run. Local PostgreSQL suite 228/228. The held reader denied 192/192 protected requests. [Signed evidence](docs/WITNESS_RECOVERY_2026-12-19.md).

## 2026-12-19 • Supervisor loss and cold recovery

Three supervisor failures and four fresh PostgreSQL clusters. Recovery matched 25 decisions and retry added zero effects. Local suite 264/264. [Signed evidence](docs/SUPERVISOR_RECOVERY_2026-12-19.md).

## 2026-12-19 • Concurrent recovery and fencing

Two concurrent supervisors, expiry during publication, and one late HTTP erasure tested. All 26 synthetic decisions reconciled once. Local suite 289/289. [Signed evidence](docs/RECOVERY_FENCING_2026-12-19.md).

## 2026-12-19 • Authority failover and generation rollback

Tested two authorities with identical local lease numbers, delayed requests, a restored registry and lost replies. Require independent generation evidence before publication. [Signed evidence](docs/AUTHORITY_FAILOVER_2026-12-19.md).
