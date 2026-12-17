# P0 closure evidence — 2026-12-16 EST

## 2026-12-17 — P0 successor / external merge, CI incident, offline gate checker (EST)

**100% LIVE NO-GO.** Parallel intervention merged PR #8 on 16 Dec 15:57:35 EST; current main `ec3bf67e610e2247ca976d14d721c26050f980d8` has exactly the same Git tree `5b9b0838c2a352aea415e448920384b538fe2a66` as source #8. Exact main push [CI 49903099498](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498/job/153795371283) **FAIL before tests**, postgres:16-alpine pull authentication required three times; [deploy 49903185925](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903185925) skipped. Do not rerun main while auto-deploy gates unknown. #9/#10/#11 heads unchanged and drafts, historical exact-head CI 79/92/112 PASS; no new CI on their heads. Public at 00:44:42–48 EST HTTP200 health/ready, SHA absent; at 01:48:12–41 EST /, health, ready, /programs HTTP503 and individual health/ready retries 503 (Envoy upstream connection timeout; network-path vs origin not resolved). Coolify existing authorized browser reachable but no matching tab; history and direct panel navigation timed out; unauthenticated GET 01:47:46 EST HTTP000 (curl 28, 0 bytes), no inventory. V1 `1be31a64e8446fc1b06c5fd576c9b59aea17565e` still identical grant code blob (free-only). No actual restore or rights. [Current delta and operator protocol](P0_CLOSURE_DELTA_2026-12-17.md), [register v2](P0_EVIDENCE_REGISTER_2026-12-17.json), offline verifier and 43/43 local tests; current register `NO_GO`, 0/4 structurally complete, never attests LIVE. No main/PR source change, no workflow dispatch/merge/deployment, no credentials, no email. Continue on existing P0 handoff branch only.


**Decision: source candidate PASS (112/112), public availability observed, 100% LIVE certification NO-GO (0/4 P0 gates closed).** Prepared receipts are not proof. This runbook is an operator handoff, not permission to execute any state-changing command. No merge, deploy, visibility change, payment, reset, logout, account addition, credential/code entry, production writes/deletion or email. Every exceptional action needs Matt's explicit approval for that exact target and step. Do not reuse secrets or paste raw logs, identity data, database content, URL query tokens, cookies, HARs, dumps, private infrastructure IDs or account details into public GitHub.

## A. Reconciliation of current evidence

| Ref | Exact source SHA | Successful CI run | Tests | State |
|---|---|---:|---:|---|
| main | a1c6193ff83abfd19449bcb65f7c310af73b3d5d | No exact main push CI | — | Unchanged; protected=false, rulesets=[] |
| #8 | a8bbc2a85c77406494657d88144dca604cc709a9 | 48999708881 | 61/61 | Open |
| #9 | e0d2568e0598c90a190faec84858e1e95624a298 | 49469607739 | 79/79 | Open draft, base #8 |
| #10 | 8bf99dbdf8111dba54c6419318df8fceac1f185e | 49470088853 | 92/92 | Open draft, base #9 |
| #11 | 48eaa2f145942b49ced03f27ffb1092956302fe6 | 49720650895 | 112/112 | Open draft, base #10 |

CI #11 [job log](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720650895/job/153163131035) tested GitHub's integration ref 4537c1a5a1527baaed9eaa2ceb711e03e9411b57, not an eventual merged main SHA. Latest handoff 2026-12-15 23:46 EST supersedes 23:43 notes reporting 111 tests/e4fa78c. CI confirms 1,359 access cases, 98 HTTP transport cases, 42 catalogue routes, four synthetic PostgreSQL restore profiles explicitly production_restore_verified=false, zero reported npm advisories, non-root UID 1000, matching health/runtime CI build SHA. Static scan covered 82 paid lessons, 309 snippets, 150 explanations, 58 compiled files, zero literal matches; not arbitrary-encoding proof, nor source confidentiality. PR #9 probe run 49469607809 completed but three endpoints REQUEST_FAILED, guest sweep skipped: not production evidence. Latest GitHub deploy run 43804406776 skipped; other deployment channels remain possible.

Public GETs (TLS verified, no credentials) 2026-12-16 07:40:22–07:42:08 EST: homepage 200, title TAKATAK Academy | Learn. Build. Grow.; /api/health 200 running, /api/ready 200 ready:true, identityBridge configured, learningStorage ready, **no commit SHA in either**. 44 guest checks: 35/44 quality pass after retry, 42 HTTP 200, expected private export 401 and instructor 403 (no-store), 30/30 courses, 2/2 free lessons, locked preview content excluded, 9/9 program/directory pages have duplicated title suffix. Eight transient initial timeouts recovered on retry; not evidence of sustained outage. Existing live host proves do not blindly create a new Coolify resource. Coolify unauthenticated GET 302 /login, no redirect followed; connected browser unavailable (originating browser context required); no login attempted.

V1 main 0521077a5609643780cc02f507a2da94230adfab advanced since previous handoff; Academy launch/exchange grant source unchanged. [Immutable source](https://github.com/takatakca/takatak-v1/blob/0521077a5609643780cc02f507a2da94230adfab/src/lib/experiences/academy-experience-access.ts) still issues academy_free only. Dashboard Academy UI now describes billing verifying subscriptions and granting access while code does not issue paid grants: prospective UX, NOT real rights. No Academy code changed this pass. Keep PR heads unchanged; documentation-only branch based on #11 captures this record.

## B. P0-1 — Existing Coolify resource / runtime identity (read-only)

| Step | Operator action | Required receipt and fail condition |
|---|---|---|
| C1 | Use existing authorized read-only operator UI/session or authorized Coolify inventory GETs, never enter credentials here. Inventory existing Projects/environments and identify resources by BOTH academy.takatak.ca and repository takatakca/ACADEMYTAKATAK. | Exact project, environment, resource UUID, server/destination identity in restricted record; STOP on no match, multiple candidates, permission or conflicting domain/repo. |
| C2 | Read resource config, source branch/commit, build context, domain, proxy/route, native auto-deploy flags; deployment history and latest actual running deployment. | Current deployment UUID, status, start/end timestamps, full Git commit, image ID/digest, build source, proxy route, branch. Do not assume configured revision is the running one. |
| C3 | Authorized host operator, using already identified Academy container only: inspect selected metadata. | Running container ID, image ID/digest/revision, health and start time; match the deployment record. Never dump environment, all labels or unrelated workloads. |
| C4 | Repeat external HTTPS GET /, /api/health, /api/ready with no-store checks; capture response timestamps/status/SHA, do not export sensitive headers. | SHA in both health endpoints equals exact approved release when published. At present SHA absent; C1–C3 may identify current release but cannot alone certify new candidate. |
| C5 | Read last known good rollback release, immutable image and schema compatibility. | Private rollback receipt; no known verified digest/compatibility = publication STOP. |

Example narrow host lookups (only operator, exact known Academy container and image, no secrets):
```sh
docker inspect --format '{{.Id}} {{.Name}} {{.Image}} {{.State.Status}} {{.State.StartedAt}}' "$ACADEMY_CID"
docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}not-configured{{end}}' "$ACADEMY_CID"
docker image inspect --format '{{.Id}} {{json .RepoDigests}} {{index .Config.Labels "org.opencontainers.image.revision"}}' "$IMAGE_ID"
```
If revision label or registry digest is absent, mark missing and use explicit independent build/deployment provenance, not a fabricated value. Proxy remote IP is not host identity. Historical first-deployment zero-resource instructions are superseded by current public service observation. Do not dispatch bootstrap PLAN/APPLY: even PLAN requires successful exact-main Academy CI event=push, missing on docs-only main [skip ci]. No duplicate provisioning. If read-only is unavailable, handoff limited to inventory; no login/secret entry.

## C. P0-2 — Actual PostgreSQL backup and isolated recovery

CI is not backup proof. Candidate runs four PG16 synthetic configurations: core migrations 001–007 (6 tables), org +008 (9), labs +009 (8), both (11). Checks schema and deterministic fixture rows, UTF-8, sequence, uniqueness, ticket replay, FK/check/cascades. Restore uses --no-owner --no-privileges, so ACL/ownership aren't proved; fixture script is CI-only, never execute against prod or clone of real data. /api/ready only checks core table SELECT/index name plus flag-specific labs, not full schema/constraints/index definitions, org, privileges, writes, RTO or backups.

| Step | Preconditions and execution | Required private receipt |
|---|---|---|
| DB1 | Identify source app/DB UUIDs, PostgreSQL version, actual schema/migration state, volume/private network/TLS, authorized backup provider, encryption, retention and access. Matt/DBA approves numeric RPO/RTO and recovery scope before testing. | Source-target identity, approved objectives, schedule, last successful artifact/job ID, bytes, timestamps, SHA256, age. Confirm archive trust and retention. |
| DB2 | Read-only metadata via vault-backed named libpq service; no password on command line or in logs. | PG major, table/index/constraint/ACL metadata, no learner rows. |
| DB3 | Prefer trusted existing backup. Retrieve into approved encrypted restricted storage; confirm digest at creation/retrieval, list TOC and inspect trusted DDL; never restore untrusted dump. Fresh source dump ONLY if separately authorized for source load/retention. | Artifact/digest and snapshot ID evidence privately, not published; source counts/canonical digests may be compared only at same snapshot. A historical dump without baseline limits exact data equivalence proof. |
| DB4 | Separate authorization to restore to NEW empty DB on isolated non-prod instance/volume. DBA checks target differs from prod, compatible PG major, separate credentials/network/no public route, no egress to SSO/payment/email/webhooks. | Target identity and empty preflight, start/end and exit. No --clean, --create, drop or production restore. |
| DB5 | Validate restored schema and data versus archived same-snapshot baseline, actual index definitions/constraints, FK, sequences, extensions, ACL/roles/ownership separately, least privilege. App smoke on isolated clone only; signed fake identity/write test only when separately authorized. | Signed integrity/completeness and ACL attestation, recovery durations and measured RPO/RTO; record missing evidence as FAIL/UNVERIFIED. |
| DB6 | Approve disposition/retention of isolated restored personal data separately. | No data copied to GitHub or journal; private artifact link/attestation only. |

Operator shell examples; do not execute in this handoff. Restricted paths/services pre-provisioned by DBA. 
```sh
umask 077
set +x
psql -X -w -v ON_ERROR_STOP=1 'service=academy_prod_ro'
# In psql:
# BEGIN READ ONLY;
# SELECT current_database(),current_user,current_setting('server_version_num'),current_schema();
# SELECT schemaname,tablename FROM pg_catalog.pg_tables WHERE schemaname NOT IN ('pg_catalog','information_schema');
# COMMIT;
sha256sum "$DUMP"
pg_restore --list "$DUMP"
# ONLY if separately approved fresh source backup and private path:
# pg_dump -w --format=custom --file="$ENC_DIR/academy.dump" --dbname='service=academy_prod_ro'
# ONLY after independent isolated-target identity and emptiness verification:
# pg_restore -w --exit-on-error --single-transaction --no-owner --no-privileges --dbname='service=academy_restore_admin' "$DUMP"
```
For exact fresh snapshot comparison, DBA opens BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY; SELECT pg_export_snapshot(); keeps transaction open through dump with --snapshot="$SNAPSHOT_ID" and canonical row digest/count/schema capture at same snapshot; sequence values may change concurrently, compare archive rather than moving live source. Existing backup without same-snapshot baseline cannot be compared to current changing prod as if equivalent. pg_dump alone excludes cluster globals/PITR/WAL; establish whether required. No unrelated project data. RPO = age of recoverable backup relative to designated recovery point; RTO includes retrieval/decryption/restore/validation/smoke. STOP on ambiguous identity, bad digest, unknown/exceeded RPO/RTO, untrusted artifact, restore or ACL/integrity mismatch; never repair prod or delete on own initiative. References: https://www.postgresql.org/docs/16/app-pgdump.html and https://www.postgresql.org/docs/16/app-pgrestore.html .

## D. P0-3 — Actual V1 SSO and paid-rights issuance

Read-only config presence/version checks: V1 TAKATAK_ACADEMY_URL, ACADEMY_EXPERIENCE_CALLBACK_URL exact /auth/callback, TAKATAK_ACADEMY_SERVICE_TOKEN; Academy TAKATAK_ACADEMY_LAUNCH_URL (/api/experiences/academy/launch), TAKATAK_ACADEMY_EXCHANGE_URL (/api/experiences/academy/exchange), corresponding service-token version, independent ACADEMY_SESSION_SECRET, DATABASE_URL. Operator establishes actual deployed SHAs/images of BOTH systems, HTTPS routing, clocks. No values or actual login/code submitted by successor. Real flow only with specific authorization, pre-existing approved isolated synthetic personas on provider; no account additions, logout, reset, credential entry, production data mutation or real payment. Test guest routes separately. Source validation below is not actual issuance.

| ID | Scenario / test | Expected gate |
|---|---|---|
| S01 | V1 dashboard → Academy /auth/start?next=/account → V1 launch → exact callback → account | 303 expected hops, allowed hosts/paths, correct subject, HttpOnly Secure SameSite=Lax local cookie, no-store; never retain query codes/state or cookie values. |
| S02 | Guest vs fixture A account export; fixture B probes fixture A progress | Guest 401, A authorized only; B cannot read other data, no export contents retained. |
| S03 | Invalid/unknown state/code, callback replay, concurrent exchange | Reject; exactly one exchange succeeds; provider code TTL 90 seconds. |
| S04 | Wrong bearer, wrong product, malformed/oversized response, expired claims, provider unavailable | Fail closed, no session/privilege escalation. V1 declared Content-Length cap is not independent streamed cap; test isolated oversized/no-length case. |
| S05 | Redirect attempts and unknown hosts | No open redirects; only approved exact callback. |
| S06 | Session expiry and revocation | V1 issued JWT 10 min; Academy max 15 min; renewed exchange drops revoked claims; residual issued-session access until expiry requires explicit policy/introspection if immediate revocation required. |
| R01 | Guest/free/expired/wrong course or case/role-only | Paid lesson remains denied; HTTP 200 locked page is not grant. Use approved content presence/absence assertions, never paste lesson/answer. |
| R02 | academy_plus fixture | /courses/shopify/checkout permitted, /courses/travel-agent/travel-regulation denied. Free controls /courses/shopify/store-model and /courses/travel-agent/industry. |
| R03 | academy_course:shopify / academy_course:travel-agent | Exact course only; no cross-user/cross-product/cross-course access. |
| R04 | academy_all_access | Candidate supports override, not approved V1 paid catalog offer; do not issue without explicit product decision. |
| R05 | Payment lifecycle via approved existing synthetic fixtures (NO live purchase) | No/pending/failed/refunded/reversed/revoked not entitled after renewed exchange; active approved grant yields exact SKU, dedup/replay/idempotency/expiry proven in source-of-truth. |
| R06 | academy_editor vs independent reviewer vs learner, academy_awards_admin | Role-specific denial, own draft publish conflicts (409); no production publication; protected answer bank/assets never exposed to learners. Global author/reviewer draft-bank scope requires Matt's approval or server-side narrowing. |
| R07 | Org manager/admin and portfolio reviewer | Must also have active exact-org manager membership; wrong/pending/revoked deny; assigned reviewer only, no own grading, pending only; stale/foreign update conflict. |
| R08 | Two distinct active V1 personas, inactive fixture, real free + approved grants, privacy/export | Isolation and absence of persistent privilege escalation with redacted correlation references; no sensitive contents in receipts. |

Record observed UTC/EST, candidate/V1 full deployed SHA and image provenance, fixture alias only, route/path (no query), expected vs actual status and policy outcomes, redacted correlation, result, operator attestation. Stop on unexpected access, wrong host, replay success, wrong subject, leak, expiry failure, production mutation. Free SSO may qualify separately but paid gate stays blocked while V1 only emits academy_free. V1 owner must implement and qualify authoritative catalog/payment grant and refund/revocation lifecycle; Matt approves precise offers, refund/grant policy, staff scope, free-only UI copy/feature gate, content distribution and practice vs mastery assessment policy. Synthetic fixture pass is not paid entitlement evidence. Public GitHub source distribution cannot be remedied by runtime bundle filtering alone; no visibility change authorized. FR-CA/accessibility and UX title checks must be explicitly accepted/fixed before full release.

## E. P0-4 — Controlled publication (NOT authorized now)

| Sequence | Required action / evidence (each separate approval for changes) | Stop criteria |
|---|---|---|
| PUB0 | Read C1–C5 and DB1–DB6; verify owner-approved policy and V1 readiness. Confirm main rules/branch protection, environment reviewers, actual ACADEMY_AUTODEPLOY_ENABLED OFF and native Coolify auto-deploy OFF BEFORE merging. Freeze concurrent main/source changes and preserve last verified compatible rollback image/SHA. | Flags unknown or ON, branch/permission ambiguity, missing rollback digest, actual backup/rights/policy gaps. Matt handles protections; no change here. |
| PUB1 | Verify stack #8→#9→#10→#11 and exact heads, bases and CI. Matt explicitly authorizes each merge target/strategy, draft-to-ready or rebase separately (no deletion of base branches). After each change re-read graph/diff/CI; do not assume PR integration SHA equals new main. | Ref drift/conflict/new diff/failure; never merge all on broad GO. |
| PUB2 | Verify exact final main SHA, actual successful Academy CI event=push on same full SHA. No [skip ci] on the release commit. Read workflow definition at actual main; GitHub workflow_run uses default branch. | PR-only/dispatch-only CI not release proof; exact current main push CI absent today. |
| PUB3 | Review target live schema and ordered 001–007 core; 008 org and 009 labs independent optional flags; separately authorize needed migrations, verify backwards compatibility. Confirm necessary secrets present only, domain & resource/build context, Docker ARG SOURCE_COMMIT (runtime env cannot override .next/BUILD_ID). | Unapproved/destructive migration or mismatch. Do not blindly replay. |
| PUB4 | Explicit approved staging then production deployment on verified existing resource. Approved deploy path .github/workflows/deploy-coolify.yml requires successful main CI, variable gate, environment, rechecks main and posts webhook, polls deployment UUID/status/commit and ready. No enabling flag or dispatch unless independently authorized. If event was skipped while auto-deploy off, choose exact reviewed authorized deployment path; ensure no concurrent main pushes. | Wrong target/SHA, inability to validate immutable provenance, hidden native auto-deploy, failures. Workflow can detect but not eliminate ref race; release freeze required. |
| PUB5 | Attest actual GitHub full release SHA, main push CI, Coolify deployment UUID/status/commit, running image digest & build ID. External HTTPS health AND ready 200, commit==approved main SHA, Cache-Control:no-store (repeat 3 probes with timestamps); guest matrix 44/44 and separately authorized S/R fixture matrix on target. | Missing/unequal SHA, any unexpected auth/privacy failure or 5xx; 35/44 current quality != candidate acceptance. |
| PUB6 | Review actual signed evidence including C/DB/S-R/PUB receipts and rollback compatibility; explicit Matt final acceptance. | NO-GO until all gates actually PASS. Approval to merge is not deploy or rollback approval. |

Read-only probe sample after exact approved SHA known:
```sh
curl --fail --silent --show-error --max-time 15 -D "$HEADERS" -H 'Cache-Control: no-cache' "https://academy.takatak.ca/api/ready" |
 jq -e --arg sha "$APPROVED_MAIN_SHA" '.service=="takatak-academy" and .ready==true and .commit==$sha and .identityBridge=="configured" and .learningStorage=="ready"'
curl --fail --silent --show-error --max-time 15 -D "$HEADERS" -H 'Cache-Control: no-cache' "https://academy.takatak.ca/api/health" |
 jq -e --arg sha "$APPROVED_MAIN_SHA" '.service=="takatak-academy" and .status=="running" and .commit==$sha and .takatakAuthBridge=="configured" and .learningDatabase=="configured"'
```
Verify TLS (never -k), headers no-store and record key fields only. These endpoints prove identity/config shape and storage readiness, not actual auth, billing, restore or semantic ACL. Deployment failure: stop further releases; preserve sanitized evidence, do not auto-redeploy. Only separately approved rollback to preverified exact immutable image/SHA with compatible schema; repeat both external SHA checks and authorized access/integrity checks. Never restore production backup or delete production data in this protocol. No DNS changes.

## F. Handoff receipt register / closure rule

See [P0_EVIDENCE_REGISTER_2026-12-16.json](P0_EVIDENCE_REGISTER_2026-12-16.json). Null means unknown/unapproved; do not fill with inferred SHA/IDs. Records are evidence *templates* for owner/operator; actual sensitive receipts stay in an authorized restricted location, with sanitized outcome/attestation and reference in journal. Require each P0 receipt timestamp UTC/EST, operator role, exact scope and approval reference for any write, artifact identifier (private), expected/actual, pass/fail, missing evidence, stop/recovery action. Keep current source qualification separate from public availability, quality and live certification. Current P0: 0/4; no operational access/authorization, no production change.
