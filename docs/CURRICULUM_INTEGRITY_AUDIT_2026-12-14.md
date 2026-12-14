# Academy integrity and production checkpoint — 2026-12-14 08:58 EST

Repository: [takatakca/ACADEMYTAKATAK](https://github.com/takatakca/ACADEMYTAKATAK)  
Candidate branch: `fleet/academy-live-proof-20261214`  
Candidate SHA at this checkpoint: `64d3402b8a756398cee16ccc0c1acd9b63fa77db`  
Production main: `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` (unchanged)

## Automated curriculum integrity

The source-backed public route manifest is checked against the TypeScript catalog and program definitions in CI.

- 30 unique course slugs.
- 8 unique program slugs.
- 151 lesson records.
- Every program's referenced courses resolve; no course reference is missing.
- Every course has a title, description, learning outcome, positive estimated hours and at least four lessons.
- Every lesson has a unique per-course slug, title, duration between 5 and 180 minutes, valid access classification, nonempty learning content and a practical activity.
- The automated check rejects common unfinished-content placeholders.
- Existing exam tests separately verify five-question graded exams and ensure answer keys/explanations are not returned in public exam responses.
- Existing program tests validate the structured learning paths and mapped TAKATAK-V1 dashboard routes.

This is a structural/content-presence audit, not a human editorial review. It does not establish factual accuracy, source citations, copyright/usage rights, French/English translation quality, accessibility conformance, legal review, or suitability for regulated professional training.

## Candidate CI

[Academy CI run 49302968904](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49302968904) completed SUCCESS on candidate SHA `64d3402b8a756398cee16ccc0c1acd9b63fa77db`.

- 72 tests passed, 0 failed, 0 skipped.
- PostgreSQL 16-backed tests.
- TypeScript, lint, Next.js build and isolated HTTP portfolio tests passed.
- Five local metadata HTTP checks verified exactly one Academy brand suffix.
- Portfolio HTTP checks passed for private revisions, concurrent saves, assigned review, export, consent, rotation, revocation, expiry and build identity.

This validates the candidate in CI, not the production deployment.

## Current public production evidence

Read-only GitHub runner evidence at **2026-12-14 08:57:48 EST**:

- `academy.takatak.ca` A record: `31.220.96.134`; AAAA: `ENODATA`.
- `/`: HTTP 503, title `Site not available`.
- `/api/health`: HTTP 503, response was not the expected JSON.
- `/api/ready`: HTTP 503, response was not the expected JSON.
- Independent curl GET: HTTP 503, remote IP `31.220.96.134`, TLS verification result `0`, curl exit `0`.
- Current diagnostic verdict: `PUBLIC_ENDPOINTS_UNVERIFIED`; served SHA and candidate match unavailable.
- The 44-route guest matrix was deliberately skipped because all three core endpoints failed the HTTP 200 gate. It was not counted as a successful route scan.

The earlier 06:53 EST runner pass had recorded 3/3 core HTTP 200 and 6/6 guest checks. The later 08:57 EST result supersedes it for current availability. The service must be treated as currently unavailable until a fresh successful public check.

## Coolify control-plane evidence and limitation

Read-only GET of `https://coolify.takatak.ca/`, without cookies, credentials, redirect following or sign-in:

- A record: `209.145.49.63`; AAAA: `ENODATA`.
- HTTPS returned HTTP 302 (redirect present), TLS verification result `0`.
- No login was attempted and no redirect was followed.
- No authenticated application/database inventory, UUID, deployment status or deployed commit was available. This public redirect is not resource-inventory evidence.

The repository's manual bootstrap workflow requires protected production configuration, the actual project/server/destination identifiers and a successful CI push for the exact current main SHA before PLAN. Current main has **zero** matching push CI runs. The workflow's last recorded Coolify production job [43804406776](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/43804406776) is SKIPPED (2026-11-16). No PLAN/APPLY, merge, deployment, migration, secret access or resource creation was performed.

## Remaining work

1. Authorized operator diagnoses the Academy 503 at the existing host and reconciles the existing Academy Coolify application/database UUIDs, resource ownership, deployment record and commit. Do not create duplicate resources.
2. Re-establish HTTP 200 homepage, health and readiness; require a full 40-character served commit matching the approved source SHA.
3. Complete real TAKATAK-V1 SSO checks with authorized identities, including invalid/expired/replayed state and tenant isolation.
4. Obtain production PostgreSQL backup and restore proof, verify actual migration state, then follow the documented migration approval process.
5. After the service is healthy, rerun the 44-route public matrix (8 programs, 30 courses, free lesson sample, locked lesson sample and private API denials).
6. Complete human editorial, source, rights, bilingual, accessibility and legal review before claiming the curriculum is fully finalized.

## GitHub state and safety

- [PR #8](https://github.com/takatakca/ACADEMYTAKATAK/pull/8) remains open.
- [PR #9](https://github.com/takatakca/ACADEMYTAKATAK/pull/9) remains draft and mergeable; this checkpoint is a candidate only.
- Main remains `a1c6193ff83abfd19449bcb65f7c310af73b3d5d`; no successful push CI for that exact SHA.
- No merge, deployment, purchase, payment, email, external send, reset, logout, secret read, migration or unrelated project change was performed.

**Decision: NO-GO for 100% production certification.** Candidate quality gates are green; the currently observed public service is HTTP 503 and its exact deployed revision is unknown.
