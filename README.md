# TAKATAK Academy

### 2026-12-17 · Écran 10 · 23:38 EST · [P0 reconciliation](docs/P0_NIGHT_RECONCILIATION_2026-12-17.md)

Three public 200 windows through 23:37 EST. Coolify shows an older running image, public SHA absent, 35/44 guest checks. Isolated PG16 CI passed. Main CI remains red. 0/4 P0 gates closed.


## 2026-12-17 — P0 successor / external merge, CI incident, offline gate checker (EST)

**100% LIVE NO-GO.** Parallel intervention merged PR #8 on 16 Dec 15:57:35 EST; current main `ec3bf67e610e2247ca976d14d721c26050f980d8` has exactly the same Git tree `5b9b0838c2a352aea415e448920384b538fe2a66` as source #8. Exact main push [CI 49903099498](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498/job/153795371283) **FAIL before tests**, postgres:16-alpine pull authentication required three times; [deploy 49903185925](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903185925) skipped. Do not rerun main while auto-deploy gates unknown. #9/#10/#11 heads unchanged and drafts, historical exact-head CI 79/92/112 PASS; no new CI on their heads. Public at 00:44:42–48 EST HTTP200 health/ready, SHA absent; at 01:48:12–41 EST /, health, ready, /programs HTTP503 and individual health/ready retries 503 (Envoy upstream connection timeout; network-path vs origin not resolved). Coolify existing authorized browser reachable but no matching tab; history and direct panel navigation timed out; unauthenticated GET 01:47:46 EST HTTP000 (curl 28, 0 bytes), no inventory. V1 `1be31a64e8446fc1b06c5fd576c9b59aea17565e` still identical grant code blob (free-only). No actual restore or rights. [Current delta and operator protocol](docs/P0_CLOSURE_DELTA_2026-12-17.md), [register v2](docs/P0_EVIDENCE_REGISTER_2026-12-17.json), offline verifier and 43/43 local tests; current register `NO_GO`, 0/4 structurally complete, never attests LIVE. No main/PR source change, no workflow dispatch/merge/deployment, no credentials, no email. Continue on existing P0 handoff branch only.


## 2026-12-16 — P0 evidence closure handoff (EST)

**PASS candidate / NO-GO 100% LIVE; 0/4 operational P0 gates closed.** Supersedes 23:43 (111 tests) source snapshot: #11 remains `48eaa2f145942b49ced03f27ffb1092956302fe6`, CI checkout `4537c1a5a1527baaed9eaa2ceb711e03e9411b57`, [CI 49720650895](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720650895/job/153163131035) **112/112**, no failures/skips; #8/#9/#10 61/79/92 PASS, #9–#11 drafts; `main` `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` unchanged. Public 07:40:22–07:42:08 EST health/ready HTTP 200 but SHA absent; 35/44 guest quality (9 duplicate program titles; 8 initial timeouts recovered). V1 `0521077a5609643780cc02f507a2da94230adfab` grant code still free-only; dashboard wording does not prove paid rights. No actual production restore. Main exact push CI absent and auto-deploy flags unknown; do not dispatch bootstrap or merge/deploy. Read [P0 closure protocol](docs/P0_CLOSURE_EVIDENCE_2026-12-16.md) and [unfilled receipt register](docs/P0_EVIDENCE_REGISTER_2026-12-16.json). Existing Coolify inventory first, real backup/isolated restore, approved real V1 flow/grants/policy, separate release approval and exact main push/serving proof. No code, production change or email; this is a documentation-only successor branch to retain the CI-qualified candidate head.


## Final source qualification — 2026-12-15 23:43 EST

**PASS candidate source / NO-GO production certification.** PR #11 source head `e4fa78cd6c36e13a18b37cd89759ffb7c3391a9b`, integration test ref `34720c85bdc2ed990680f223094d226057f717d0`: [CI 49720307467](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720307467/job/153162012853) SUCCESS, 111/111 tests (0 failed/skipped), four synthetic restore profiles, npm audit 0 reported vulnerabilities, TypeScript, ESLint, Next production build, 42 metadata/catalog routes, 98 transport HTTP checks, extended HTML/RSC, private-grade/replay/teacher/portfolio tests, static browser scan 82 restricted lessons/309 samples + 150 practice explanations/58 files/0 literal matches. Docker build and runtime `UID=1000` and HTTP health commit matched CI integration SHA. The previous container smoke failure (connection reset during startup) was corrected by bounded wait; no production release. Final handoff adds one test-only entitlement matrix (151 lessons × 9 identities = 1,359 synthetic assertions, 863 allows, 496 denies; local 8/8 access tests passed) plus documentation reconciliation; require this final head's own CI. No production mutation.

Public 23:39:12–23:39:19 EST: three endpoints 200, commit absent, 35/44 guest quality (42 HTTP200, one 401, one 403), nine duplicate-brand titles; Coolify 302 /login. Direct DNS resolver failure also affected github.com: not proof of NXDOMAIN. Main `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` unchanged, #9 and #10 preserved draft. Private local evidence bundle saved separately (audit, SBOM, tests, build, public probe). Owner gates remain as in the detailed audit.

**V1 contradiction reconciled:** [V1 PR #183](https://github.com/takatakca/takatak-v1/pull/183) was merged at 2026-10-16T05:34:34Z, commit `1c349ce40ef36ed92d115fb675f0df7fa3d0d465`; no need to merge it again. Current upstream main `fcb2200d5112eb3af162470660c572984e3582e1`, read-only source inspection of launch/exchange and `src/lib/experiences/academy-experience-access.ts` confirms 43-character state/code, 90s code TTL, one-use updateMany, 10m session, JSON envelope compatible in normal case; still returns only `academy_free`. Six synthetic shape/access checks passed. Therefore paid Plus, single course, editor/reviewer and organization/admin grants require V1 owner implementation/approval and real deployment evidence; they cannot be qualified by Academy synthetic cookies. No actual provider code, login, password, account, payment or secret was used. No changes to V1 repository.

Additional residuals: review score/boolean consistency for historical/imported exam rows before accepting mastery policy; resource inventory and production backup outstanding. Maintain separate date-stamped approved educational/content-distribution decision and staff scope. Re-read final CI, then match deployed SHA, actual SSO, PostgreSQL backup/restore and release approval before LIVE certification.


## 2026-12-15 23:35–23:40 EST — successor audit / assessment and supply-chain candidate

Main unchanged at `a1c6193ff83abfd19449bcb65f7c310af73b3d5d`. Draft #9 at `e0d2568e0598c90a190faec84858e1e95624a298` (CI 49469607739: 79/79 and 4/4 synthetic restore profiles), draft #10 at `8bf99dbdf8111dba54c6419318df8fceac1f185e` (CI 49470088853: 92/92, 4/4 synthetic restores, TypeScript/lint/build, 42 public-route checks and portfolio). New stacked draft keeps both existing review branches intact. See `docs/ACADEMY_AUDIT_SUCCESSOR_2026-12-15.md` for policy decisions, evidence and owner gates. Direct public HTTPS GET at 23:35:25 EST: home/health/ready 200, TLS verification zero, title TAKATAK Academy | Learn. Build. Grow.; ready true and service takatak-academy but both reported commit absent/null. Coolify panel 302 to /login; no sign-in or resource inventory. Availability confirmed at that instant; certification NO-GO. No production changes.

Candidate: lockfile v3, npm ci, Next and ESLint configuration 16.5.2 (npm audit before 1 critical / 2 high, after 0 reported; 454 resolved entries with integrity; local CycloneDX 1.5 360 installed components); candidate-only mastery ledger distinguishes practice scores from independently reviewed bank versions, protects private feedback, retains historical awards, checks ticket source/version, adds synthetic HTTP and SQL regressions and non-root image verification. Local alternate Node24 invocation 81 passed/2 DB tests skipped, TypeScript pass, lint no errors (one prior warning); full Node22/PostgreSQL CI required. These are conservative candidate proposals, not approved product policy or deployed behavior. Teacher access scope, repository-source distribution, real provider claims, branch rules and production backup/restore are explicit owner gates.

Education platform for the **GROUPE TAKATAK** ecosystem. Its master dashboard and identity authority is [TAKATAK-V1](https://github.com/takatakca/takatak-v1). The Academy is an independent learning UI, **not an independent CRM, billing engine or user directory**.

## Implemented foundation

- Next.js 16 / React 19, responsive electric-blue on navy Academy frontend.
- **29 course paths and 145 lessons** across the existing SEO, Shopify, local SEO, websites, social, AI, travel and telecom foundation and 21 additional module-aligned TAKATAK-V1 service courses. Each service course maps to the main dashboard's actual module route.
- Free lesson previews plus server-side subscription/purchase gates.
- Central TAKATAK sign-in bridge with state-bound launch, short-lived one-time code exchange and signed HttpOnly session cookies. A missing bridge fails closed.
- Student dashboard and authenticated lesson completion API backed by PostgreSQL.
- Access-controlled written exercise workbook per lesson (PostgreSQL migration 003) and per-question learning feedback after exam submissions.
- Pricing, resources and partner information pages that do not advertise unapproved rates.
- SQL learning-progress and graded-exam history tables (do not copy billing, customer records or other tenant data).
- **8 sequenced programs** (/programs) with course roadmaps, lesson prerequisites for exams, individual assessment grading and cumulative student points.
- **Final knowledge exams:** five questions per course; 80% passing mark; 20 points per correct answer; three attempts per rolling 24-hour window, best course score only; server-verified results shown in /account.
- Original blue/cyan/violet/orange course illustrations stored in public/course-art/.
- GitHub Actions verification and container build for Coolify when production is approved.

This is a **working application foundation**, not a claim of live paid checkout, licensing authorization or deployed production. Deeper instructor-reviewed content, video hosting, an educator CMS, verified certificates, secure private exam item banks and advanced analytics require further work. Exams currently use **publicly viewable source-code item banks** and must be treated as low-stakes learning checks, not high-stakes external accreditation.

## Running the project

Node.js 22 is required. Install with `npm install`, copy `.env.example` to `.env.local`, then:

```bash
npm run dev
npm run test
npm run typecheck
npm run lint
npm run build
```

Visit http://localhost:3000. Free lessons work without auth or database. To track progress and graded exams, use a PostgreSQL instance and explicitly apply `db/001_academy.sql` followed by `db/002_exam_attempt.sql` and `db/003_lesson_workbook.sql` through an approved migration process; never run migrations automatically on startup. If 002 is missing, exam submission fails closed with a 503; no points are silently awarded.

## Identity and payment boundary

**Master application:** `takatakca/takatak-v1`.

1. Academy `/auth/start` generates a random state cookie and sends browser to `TAKATAK_ACADEMY_LAUNCH_URL?state=<random>`.
2. TAKATAK-V1 authenticates the person via TAKATAK Auth, verifies the master identity, creates a one-time 90-second launch code, and returns to Academy `/auth/callback?code=<code>&state=<same state>`.
3. Academy verifies the original state and exchanges code server-to-server at `TAKATAK_ACADEMY_EXCHANGE_URL` using a dedicated service token.
4. TAKATAK-V1 atomically consumes the code, verifies the user is active and returns a restricted session snapshot.
5. Academy sets a signed HttpOnly session with maximum 15-minute TTL. Entitlements must be supplied by TAKATAK-V1; they cannot be added by the student.
6. A paid lesson is served only for valid `academy_plus`, `academy_course:<course-slug>` or `academy_all_access` entitlements. **Specialist purchases are not unlocked by Academy Plus alone.**
7. Free courses and free lesson previews are publicly readable. Signing in is only necessary for saving progress and accessing a verified paid entitlement.

Exchange response schema:

```json
{
  "ok": true,
  "session": {
    "masterIdentityId": "uuid-from-takatak",
    "displayName": "First Last",
    "productCode": "academy",
    "entitlements": ["academy_free"],
    "expiresAt": "2026-10-15T12:00:00.000Z"
  }
}
```

TAKATAK-V1 manages purchase flows and future subscription webhooks. **This Academy deliberately has no Stripe payment collection or browser-controlled purchase activation.** Until catalog plans, approved prices, entitlements and verified webhooks exist at TAKATAK-V1, paying for Academy is not possible.

## Environment variables

| Name | Use |
|---|---|
| `NEXT_PUBLIC_TAKATAK_DASHBOARD_URL` | Main TAKATAK-V1 dashboard navigation |
| `TAKATAK_ACADEMY_LAUNCH_URL` | TAKATAK-V1 authenticated launch endpoint |
| `TAKATAK_ACADEMY_EXCHANGE_URL` | TAKATAK-V1 protected one-time code exchange |
| `TAKATAK_ACADEMY_SERVICE_TOKEN` | Server-only dedicated Academy service token; use same value at TAKATAK-V1 |
| `ACADEMY_SESSION_SECRET` | Random session-signing secret, minimum 32 characters |
| `DATABASE_URL` | Academy-owned PostgreSQL progress database connection |

Never commit real secrets. Use Coolify runtime secret variables. Sign-in URLs must use HTTPS in production, and the callback must be exactly configured at V1.

## Health and release gates

GET `/api/health` reports running and whether authentication / learning storage are configured; it does **not** claim integration or paid checkout is active until real server-to-server exchange testing.

CI runs unit tests, type-checking, linting and build. A passing CI run means source-level checks pass, **not** that a Coolify production deployment succeeded.

Provision the Academy as its own Coolify app connected to this repository, configure domain and secrets, apply approved SQL migration, then test real callback/auth exchange and progress. Existing TAKATAK-V1 release controls prohibit unrelated agents from pushing V1 main or directly deploying it.

## Professional courses

The Travel Advisor track contains learning exercises but is **not** itself an official travel agent licence or a government accreditation. Québec travel agency permits and travel counsellor certificates have distinct legal requirements administered by the OPC: https://www.opc.gouv.qc.ca/commercant/permis-certificat/agentsdevoyages/ and https://www.opc.gouv.qc.ca/commercant/permis-certificat/conseiller/

## Student progression and scoring

1. Explore a free lesson from the course catalog or browse a curated multi-course program.
2. Sign in using the TAKATAK-V1 master account to save course progress.
3. Complete each available lesson and its practical exercise; advanced lessons require a verified V1 entitlement.
4. When all lessons of a course are complete and accessible, open its final assessment.
5. The server checks session, prerequisites, entitlements and answer choices before recording the score.
6. Five questions at 20 points each; 80% to pass. Three submissions are allowed in a rolling 24-hour period. Points are calculated from the best score **per course**, not from the sum of every retry.
7. Personal exam history, passing marks, cumulative points and program achievement status appear in the private /account and /programs pages.

**Important:** The current exam item banks are in the public source repository. They are for low-stakes practice and not suitable as tamper-resistant regulated professional examinations. Before real professional certifications, move the question bank to an access-controlled datastore, add instructor review, randomized items, identity verification and independent accreditation where applicable.

## Next steps

See [the TAKATAK-V1 integration contract](docs/TAKATAK_V1_INTEGRATION.md), plus [work log](WORKLOG.md).

## Private reviewed examinations
Academy includes an opt-in private PostgreSQL assessment bank, with a restricted staff desk at `/instructor/exams`. A V1-signed `academy_editor` entitlement can author 10–60 original items. A different V1-signed `academy_reviewer` identity must approve publication. Students see five selected items bound to a signed expiring token; saved scores record the bank version. Legacy public-source quizzes remain educational practice until they are replaced by independently reviewed private questions. Requires migration `db/004_private_exam_bank.sql` after 001–003.

## Internal program completion records
After all required course lessons and exams pass, the student may issue an optional Academy education completion record. An opaque UUID lets others check the program, course count, frozen exam points, issue date and active/revoked status at `/verify/<uuid>` without revealing the learner's identity. Only a verified TAKATAK-V1 `academy_awards_admin` may revoke via the restricted `/instructor/awards` interface. The feature is source-complete but needs database migration 005 and end-to-end production testing; it does not confer government or external professional credentials.


## Lesson editorial desk (source implementation)
TAKATAK-authorized course editors and independent reviewers may maintain versioned plain-text lesson content at `/instructor/lessons`. Lesson drafts and revisions live in Academy PostgreSQL (`db/007_lesson_revisions.sql`), never in a second customer/identity database. A different TAKATAK master account must approve each draft before student pages can display the reviewed lesson. Existing free, Plus and one-time purchase boundaries remain fixed in the code catalog. Migration 007, signed staff roles and runtime DB config are needed before this feature becomes operational in production.


## Student data portability and workbook privacy
From `/account`, signed-in Academy students can download a JSON export of their own Academy learning progress, exam attempts, exercise responses and educational awards. The application enforces `master_identity_id` filtering in SQL, a bounded consistent database snapshot and private no-store download headers. They can also permanently erase **only their own saved workbook text** with the exact confirmation `DELETE MY WORKBOOKS`. Grade history, progress, awards, payments and the central TAKATAK-V1 customer identity remain unchanged. This control is not a full data-subject or TAKATAK master-account deletion. See `docs/DEPLOYMENT.md` for production identity, privacy and verification requirements.


To erase one exercise without deleting every workbook, open its Academy lesson and select “Delete this response”, then explicitly confirm. This deletes only the saved `master_identity_id` + course + lesson entry. To erase all responses, use the separate account-level control. Neither action deletes exams, learning history, Academy awards or TAKATAK-V1 accounts.


## AI Learning Universe — concept preview
The separate `/universe` microsite (introduced in branch `feat/ai-learning-universe-20261115`) offers an original immersive visual introduction and links into existing Academy programs. AI mentor illustrations on that page are explicitly concepts; **no interactive AI tutor, generated voice, AI lab engine or community is activated by this change.** See `docs/AI_LEARNING_UNIVERSE.md` for the phased, consent- and cost-governed roadmap. This section is documentation of proposed source changes, not production-deploy proof.


## First-time Coolify bootstrap (protected and opt-in)
The existing GitHub `main` builds successfully but, per the owner-supplied Coolify operator inventory, the Academy application and dedicated PostgreSQL are **not yet provisioned**. See `docs/COOLIFY_FIRST_DEPLOYMENT.md` for a manual, dry-run-first resource bootstrap and separate operational migration/SSO/privacy/verified release gates. Nothing in `.github/workflows/academy-coolify-bootstrap.yml` runs on push; it cannot provision without protected Coolify API configuration, exact-main successful CI, and an explicit typed approval. The bootstrap intentionally does not launch containers, collect tuition, create a public domain, set secrets, or run SQL migrations.
