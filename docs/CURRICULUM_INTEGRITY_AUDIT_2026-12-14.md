# Academy integrity and production checkpoint — 2026-12-14 09:03 EST

Repository: [takatakca/ACADEMYTAKATAK](https://github.com/takatakca/ACADEMYTAKATAK)  
Candidate source SHA verified by CI: `e7b212d6e5f21debc84ce92c85e811af752b9718`  
Candidate branch: `fleet/academy-live-proof-20261214`  
Production main: `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` (unchanged)

## Automated curriculum integrity

The public route manifest is checked against the TypeScript course and program source definitions.

- 30 unique courses.
- 8 unique programs.
- 151 lesson records.
- Manifest exactly matches the source course/program slug lists.
- Every program reference resolves to a real course.
- Every course has title, description, learning outcome, positive estimated hours and at least four lessons.
- Every lesson has a unique per-course identifier, title, duration between 5 and 180 minutes, valid access classification, nonempty learning content and a practical activity.
- Common unfinished-content placeholders are rejected.
- Existing exam tests separately validate the five-question graded assessment format and public answer-key isolation.

This is an automated structural/content-presence audit, not a human editorial review. Factual accuracy, sources/citations, copyright and usage rights, bilingual translation quality, accessibility, legal review and regulated-professional suitability still require human review.

## Candidate CI and full local route smoke

[Academy CI run 49303855443](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49303855443) completed SUCCESS on candidate source SHA `e7b212d6e5f21debc84ce92c85e811af752b9718`.

- 72 tests passed, 0 failed, 0 skipped.
- PostgreSQL 16-backed tests, TypeScript, lint and Next.js build passed.
- Candidate-local HTTP smoke checked **42 public routes**: three static pages, the programs directory, all eight program details and all 30 course pages. Every route returned HTTP 200, had exactly one `TAKATAK Academy` title suffix, and had the expected program/course structure.
- Portfolio HTTP checks passed for private revisions, concurrent saves, assigned review, export, consent, share rotation, revocation, expiry and build identity.

The local route smoke validates the candidate build only; it does not deploy it.

## Latest public production evidence

[Read-only public diagnostic run 49303855470, job 151702953033](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49303855470) observed **2026-12-14 09:02:16 EST**.

Core endpoints:
- DNS A `academy.takatak.ca`: `31.220.96.134`; AAAA: `ENODATA`.
- Homepage: HTTP 200, title `TAKATAK Academy | Learn. Build. Grow.`.
- `/api/health`: HTTP 200, `service=takatak-academy`, `status=running`, `commit=null`.
- `/api/ready`: HTTP 200, `ready=true`, `identityBridge=configured`, `learningStorage=ready`, `commit=null`.
- HTTPS curl: HTTP 200, remote IP `31.220.96.134`, TLS verification result `0`.

Guest route matrix:
- **35/44 quality checks passed.**
- All 30 course pages passed: HTTP 200, unique Academy title suffix and course outline present.
- All eight program detail pages and the `/programs` directory returned HTTP 200 and contained their expected roadmap/cards, but failed the title-quality assertion because each title contains `TAKATAK Academy` twice.
- Two free lesson pages passed.
- Sampled premium lesson remained locked; protected lesson copy was absent.
- Unauthenticated account export returned 401 with `no-store`.
- Unauthenticated instructor exam API returned 403 with `no-store`.
- The nine failed checks are the program directory and eight program-detail title suffixes, not HTTP availability failures.

The 08:57–08:58 EST runner checks had temporarily returned HTTP 503 / `Site not available`; by 09:00 and 09:02 EST the service returned HTTP 200 again. Treat this as observed intermittent availability, not a permanently resolved incident.

Both health endpoints still report a null served commit. Therefore the live site cannot yet be tied to the candidate or any exact Git SHA. The actual production source revision remains unverified.

## Coolify control-plane evidence and limitation

Read-only GET of `https://coolify.takatak.ca/`, without cookies, credentials, redirect following or sign-in:

- DNS A: `209.145.49.63`; AAAA: `ENODATA`.
- HTTPS returned HTTP 302, TLS verification result `0`.
- Redirect was not followed; no login was attempted.
- No authenticated resource inventory, Academy application/database UUID, deployment record or deployed commit was retrieved.

The bootstrap runbook requires protected production configuration and a successful CI push for the exact current main SHA before PLAN. Current main `a1c6193ff83abfd19449bcb65f7c310af73b3d5d` has zero matching push CI runs. The last recorded Coolify deployment workflow [43804406776](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/43804406776) is SKIPPED (2026-11-16). No PLAN/APPLY, merge, deployment, migration, secret access or resource creation was performed.

## Remaining work

1. Authorized operator reconciles the existing Academy Coolify application and database UUIDs, project/server/destination, deployment record and actual deployed commit. Do not create duplicate resources.
2. Restore and stabilize the observed intermittent public availability; then require the public 40-character SHA to match the approved source and deployment.
3. Review the nine duplicate program-title defects on production by deploying the already-tested candidate only after the required owner approvals.
4. Verify real TAKATAK-V1 SSO with authorized identities, including invalid, expired and replayed state and tenant isolation.
5. Obtain PostgreSQL backup and restore proof; verify actual production migration state and follow the documented approval process.
6. Complete human editorial, source, rights, bilingual, accessibility and legal review.

## GitHub state and safety

- [PR #8](https://github.com/takatakca/ACADEMYTAKATAK/pull/8) remains open against main.
- [PR #9](https://github.com/takatakca/ACADEMYTAKATAK/pull/9) remains draft and mergeable; no merge performed.
- Main remains `a1c6193ff83abfd19449bcb65f7c310af73b3d5d`; no successful push CI exists for that exact SHA.
- No merge, deployment, purchase, payment, email, external send, reset, logout, secret read, migration or unrelated project change was performed.

**Decision: NO-GO for 100% production certification.** Public Academy is reachable and candidate quality gates are green, but the exact production SHA, authenticated SSO, database restoration and Coolify resource inventory remain unverified.
