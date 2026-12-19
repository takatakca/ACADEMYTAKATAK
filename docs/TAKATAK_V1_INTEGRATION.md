# Academy ↔ TAKATAK-V1 integration contract

### 2026-12-19 · Écran 10 · [Verified runtime](P0_RUNTIME_2026-12-19.md) · NO-GO

The public V1 revision and upstream main differ by 11 commits. The three Academy integration files match. The issuer still grants academy_free alone. 11/11 offline cases passed. Paid lifecycle remains unverified.


### 2026-12-17 · Écran 10 · 23:38 EST · [P0 reconciliation](P0_NIGHT_RECONCILIATION_2026-12-17.md)

Offline pairing of V1 86b5ad97 and #11 48eaa2f1 passed 11 synthetic assertions with fake persistence. Free-only issuance reconfirmed. Simulated course scope and expiry checks do not qualify provider issuance. Resolve identity status semantics with V1 before real non-billable fixture acceptance.


## 2026-12-17 — P0 successor / external merge, CI incident, offline gate checker (EST)

**100% LIVE NO-GO.** Parallel intervention merged PR #8 on 16 Dec 15:57:35 EST; current main `ec3bf67e610e2247ca976d14d721c26050f980d8` has exactly the same Git tree `5b9b0838c2a352aea415e448920384b538fe2a66` as source #8. Exact main push [CI 49903099498](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498/job/153795371283) **FAIL before tests**, postgres:16-alpine pull authentication required three times; [deploy 49903185925](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903185925) skipped. Do not rerun main while auto-deploy gates unknown. #9/#10/#11 heads unchanged and drafts, historical exact-head CI 79/92/112 PASS; no new CI on their heads. Public at 00:44:42–48 EST HTTP200 health/ready, SHA absent; at 01:48:12–41 EST /, health, ready, /programs HTTP503 and individual health/ready retries 503 (Envoy upstream connection timeout; network-path vs origin not resolved). Coolify existing authorized browser reachable but no matching tab; history and direct panel navigation timed out; unauthenticated GET 01:47:46 EST HTTP000 (curl 28, 0 bytes), no inventory. V1 `1be31a64e8446fc1b06c5fd576c9b59aea17565e` still identical grant code blob (free-only). No actual restore or rights. [Current delta and operator protocol](P0_CLOSURE_DELTA_2026-12-17.md), [register v2](P0_EVIDENCE_REGISTER_2026-12-17.json), offline verifier and 43/43 local tests; current register `NO_GO`, 0/4 structurally complete, never attests LIVE. No main/PR source change, no workflow dispatch/merge/deployment, no credentials, no email. Continue on existing P0 handoff branch only.


## 2026-12-16 — P0 evidence closure handoff (EST)

**PASS candidate / NO-GO 100% LIVE; 0/4 operational P0 gates closed.** Supersedes 23:43 (111 tests) source snapshot: #11 remains `48eaa2f145942b49ced03f27ffb1092956302fe6`, CI checkout `4537c1a5a1527baaed9eaa2ceb711e03e9411b57`, [CI 49720650895](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720650895/job/153163131035) **112/112**, no failures/skips; #8/#9/#10 61/79/92 PASS, #9–#11 drafts; `main` `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` unchanged. Public 07:40:22–07:42:08 EST health/ready HTTP 200 but SHA absent; 35/44 guest quality (9 duplicate program titles; 8 initial timeouts recovered). V1 `0521077a5609643780cc02f507a2da94230adfab` grant code still free-only; dashboard wording does not prove paid rights. No actual production restore. Main exact push CI absent and auto-deploy flags unknown; do not dispatch bootstrap or merge/deploy. Read [P0 closure protocol](P0_CLOSURE_EVIDENCE_2026-12-16.md) and [unfilled receipt register](P0_EVIDENCE_REGISTER_2026-12-16.json). Existing Coolify inventory first, real backup/isolated restore, approved real V1 flow/grants/policy, separate release approval and exact main push/serving proof. No code, production change or email; this is a documentation-only successor branch to retain the CI-qualified candidate head.


## Final source qualification — 2026-12-15 23:43 EST

**PASS candidate source / NO-GO production certification.** PR #11 source head `e4fa78cd6c36e13a18b37cd89759ffb7c3391a9b`, integration test ref `34720c85bdc2ed990680f223094d226057f717d0`: [CI 49720307467](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720307467/job/153162012853) SUCCESS, 111/111 tests (0 failed/skipped), four synthetic restore profiles, npm audit 0 reported vulnerabilities, TypeScript, ESLint, Next production build, 42 metadata/catalog routes, 98 transport HTTP checks, extended HTML/RSC, private-grade/replay/teacher/portfolio tests, static browser scan 82 restricted lessons/309 samples + 150 practice explanations/58 files/0 literal matches. Docker build and runtime `UID=1000` and HTTP health commit matched CI integration SHA. The previous container smoke failure (connection reset during startup) was corrected by bounded wait; no production release. Final handoff adds one test-only entitlement matrix (151 lessons × 9 identities = 1,359 synthetic assertions, 863 allows, 496 denies; local 8/8 access tests passed) plus documentation reconciliation; require this final head's own CI. No production mutation.

Public 23:39:12–23:39:19 EST: three endpoints 200, commit absent, 35/44 guest quality (42 HTTP200, one 401, one 403), nine duplicate-brand titles; Coolify 302 /login. Direct DNS resolver failure also affected github.com: not proof of NXDOMAIN. Main `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` unchanged, #9 and #10 preserved draft. Private local evidence bundle saved separately (audit, SBOM, tests, build, public probe). Owner gates remain as in the detailed audit.

**V1 contradiction reconciled:** [V1 PR #183](https://github.com/takatakca/takatak-v1/pull/183) was merged at 2026-10-16T05:34:34Z, commit `1c349ce40ef36ed92d115fb675f0df7fa3d0d465`; no need to merge it again. Current upstream main `fcb2200d5112eb3af162470660c572984e3582e1`, read-only source inspection of launch/exchange and `src/lib/experiences/academy-experience-access.ts` confirms 43-character state/code, 90s code TTL, one-use updateMany, 10m session, JSON envelope compatible in normal case; still returns only `academy_free`. Six synthetic shape/access checks passed. Therefore paid Plus, single course, editor/reviewer and organization/admin grants require V1 owner implementation/approval and real deployment evidence; they cannot be qualified by Academy synthetic cookies. No actual provider code, login, password, account, payment or secret was used. No changes to V1 repository.

Additional residuals: review score/boolean consistency for historical/imported exam rows before accepting mastery policy; resource inventory and production backup outstanding. Maintain separate date-stamped approved educational/content-distribution decision and staff scope. Re-read final CI, then match deployed SHA, actual SSO, PostgreSQL backup/restore and release approval before LIVE certification.


## Ownership

TAKATAK-V1: master identity, login, master customer/CRM records, product catalog, subscriptions, purchases, entitlements, billing, refund/cancel/revocation and dashboard module navigation.

Academy: catalog/course presentation, private lesson content, lesson completion, learning analytics, classroom resources and eventual content authoring.

Never query TAKATAK-V1 database directly from Academy; exchange only minimal short-lived product-session information.

## First live bridge phase

Deploy TAKATAK-V1 endpoints:
- GET /api/experiences/academy/launch?state=<43 character base64url>
- POST /api/experiences/academy/exchange, Authorization: Bearer <dedicated service token>
- Environment: ACADEMY_EXPERIENCE_CALLBACK_URL and TAKATAK_ACADEMY_SERVICE_TOKEN

The launch redirects back to Academy's HTTPS `/auth/callback` with exactly the same state and a random one-time code. The exchange must revalidate identity and account status, consume the code once, then return the JSON schema in README.md. Codes expire in 90 seconds; Academy product session max 15 minutes; cancel/suspend takes effect at next session refresh or immediately when introspection/revocation hooks are added.

The first live phase may return only `academy_free` to authenticated users, since no paid catalog has yet been provisioned. Never infer paid access from a query string, a checkout redirect or a local progress record.

## Pricing and entitlement catalogue to implement in TAKATAK-V1

- Product `academy`.
- Free plan `academy_free` (entry), entitlement `academy_free`.
- Monthly Plus plan with approved CAD price (not yet set), entitlement `academy_plus`. Its source of truth must be confirmed payment/subscription status.
- Individual professional course purchases: `academy_course:<slug>` entitlements, issued only after confirmed payment and eligibility checks. Plus does not imply specialist access.
- Optional admin-issued `academy_all_access` must have audit logs and explicit authorized grant.
- Refunds, cancellations, failed invoices and subscription expiry must automatically affect entitlement issuance.
- Preserve master-identity and tenant-scoped visibility rules in the billing administration screens.

## Student experience

- Public catalog and free lessons: accessible to all.
- Learner account: authenticate through TAKATAK-V1. There is no Academy-specific password database.
- Lessons 1 and 2 of every freemium/professional course are free in the initial curriculum.
- Subsequent lessons: middleware/service gate on the server for the specific lesson and entitlements.
- One-time paid travel course is a separate purchase. Its pedagogical completion certificate, if later offered, is not a legal permit or certification.
- Progress saved in Academy PostgreSQL as master identity ID + course slug + lesson slug.
- Dashboard: a gated TAKATAK-V1 navigation entry opens Academy in the same browser session through secure launch, not by embedding private records in public URLs.

## Operational gates

1. Verify approved Academy domain and callback over HTTPS.
2. Provision secrets in both apps, never in source.
3. Verify genuine TAKATAK login, original-state matching and one-time exchange, including expired/replayed code rejection.
4. Verify paused/cancelled subscription and refunded one-time purchase do not unlock advanced content.
5. Apply Academy-only learning-progress SQL after explicit approval and database backup.
6. Complete automated and manual accessibility, mobile, security and payment checks.
7. Only then enable protected billing checkout and market the platform as generally available.

## Planned course content and capabilities

Video lesson library, instructor/administrator CMS, draft-review-publish workflow, quizzes and graded assessments, certificate templates with unique verification URLs, French Canadian translations, syllabus versioning, affiliate referrals with fraud prevention and payouts, free SEO/GEO audit tools connected to TAKATAK SEO APIs, advanced student analytics, course prerequisites, organization/team seats.

The example affiliate percentages from other companies are **not** TAKATAK contractual rates and should not be presented as actual TAKATAK offers.
