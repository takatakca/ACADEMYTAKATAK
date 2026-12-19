# Academy recovery qualification • 19 December 2026

**NO-GO for public certification.** This isolated candidate changes the offline evidence checker and its tests. Production infrastructure, deployment settings, main, historical receipts and all parallel branches remain unchanged by this work.

## Public observations in EST

The [earlier host observation](P0_RUNTIME_2026-12-19.md) at 07:06 identified 5d68ebad. Later public availability could not be confirmed. At 09:52 and 10:01 the testing gateway returned HTTP 503 with upstream connect timeout on /, /api/health and /api/ready for academy.takatak.ca and www.academy.takatak.ca. No Academy HTML title, Ready payload or Git SHA was received. The [independent read-only probe](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/155826483941) resolved DNS at 09:57, then timed out before an Academy response. Its five tests passed. It skipped all 44 guest checks. The panel did not return a usable response. Neither observer establishes a cause inside the host.

The VPS operator should correlate the windows with external reachability, provider events, host ingress, proxy access logs, current routing and container health on the existing service. Compare SNI-preserving local requests with two external probes. Preserve evidence before intervention. No duplicate resource or recovery change is authorized here.

## Source and results

| Source | Result |
| --- | --- |
| main ec3bf67e610e2247ca976d14d721c26050f980d8 | Local 61/61 and build passed. [Push job](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498/job/153795371283) failed pulling the service image before tests. [Deployment](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903185925) skipped. |
| Stacked PRs | #9 into codex/academy-finalisation-20261210 at 09:14:47, #10 into fleet/academy-live-proof-20261214 at 09:15:14, #11 into fleet/academy-bounded-writes-20261215 at 09:15:31. Merge commits 296541db, 14a06b7b and 2f38253e respectively. Each Git tree matches its PR head. Main remains separate. |
| #11 head 48eaa2f145942b49ced03f27ffb1092956302fe6 | Local 112/112, production-mode build, 42 catalog checks, 98 request checks and portfolio suite passed. Guest matrix 44/44 locally. Main and both older revisions each scored 35/44 with duplicate program title suffixes. |
| Prior runtime source 5d68ebadf68ffbf94716a357c565a7424669b810 | Its first parent 2ef80385bceb224254ca00e7d5e902df26204880 has identical src and db. The predecessor tests compatibility only. Identical app code offers no remedy for a shared application defect. No distinct previous image was retrieved or attested. |

## Restore and application exercise

Two new loopback-only PostgreSQL 16.16 clusters with data checksums and synthetic data. The source was quiescent during each dump and comparison. Four custom-format dumps restored transactionally into initially empty databases. The source and retrieved SHA-256 matched in every case and an altered copy was detected. Rows, schema, owners, grants and sequence values matched. SQL invariants, pg_amcheck and one permitted read plus two denied operations passed per profile. Roles were provisioned separately. No customer archive, host data, external login or production restore was used.

| Migrations | Tables | HTTP status assertions | Simulated exchanges with replay refused |
| --- | ---: | ---: | ---: |
| 001–007 | 6 | 120 | 14 |
| 001–008 | 9 | 120 | 14 |
| 001–007 and 009 | 8 | 144 | 17 |
| 001–009 | 11 | 144 | 17 |

Each restored database stayed in place for #11 → main → 5d68ebad → 2ef80385 → 5d68ebad → main → #11. No down migration. Built Next servers on loopback processed launch, callback and TLS exchange with a local simulated issuer. The harness supplied one-time codes, carried cookies, checked the return route, denied replay, opened a free lesson, saved progress twice, checked restricted denial, updated a workbook, verified earlier writes on the next version, compared two learner exports and checked revoked awards. API and HTML coverage does not establish browser cookie delivery, real V1 rights, image provenance or production RPO/RTO.

**Sharing requires an explicit recovery decision.** On both profiles with 009, an unexpired synthetic link returned 200 before fallback, 404 on the predecessor and 404 after forward recovery with sharing off. Turning sharing back on returned 200 for that same link. Explicit revocation then returned 404. Keep sharing off until the owner reconciles revocations and consent after the backup cutoff. Verify old links remain inaccessible where required. Main correctly returned Ready 503 with labs enabled and 009 absent. Verify feature flags against actual schema before testing.

## Evidence checker changes

22 added negative cases exposed gaps before the patch. After the patch 98/98 passed. The dated register and observation still return exit 2, 0/4, actual_live_certified=false. This structural checker cannot verify signatures, production state or approvals by itself.

* For recovery of the current service, supply a distinct rollback Git SHA and immutable image digest, rollback_image_available, rollback_test_ref and schema compatibility. Independent context must confirm rollback_sha and rollback_image_digest. A previous working version kept for a prospective release is a separate decision.
* For PostgreSQL, supply application_binding_verified, independent_copy_verified, and independently observed source_db_ref and backup_digest. Use private opaque evidence references. Record recoverable_at and loss_reference_at for the logical backup, retrieval_started_at and validation_completed_at for the full exercise. Timestamps use UTC with milliseconds. Report RPO as the elapsed minutes rounded up and RTO covering at least retrieval through validation. The four synthetic timings cannot satisfy these fields.
* Require DBA and owner approval, the app-to-database binding, retention and encrypted off-host recovery evidence, reconciliation of December 14, numeric RPO/RTO targets and a trusted same-snapshot baseline before touching a real backup. Restore only on a distinct, empty, approved target with external egress blocked. Compare content, constraints, indexes, sequences and privileges before separately approved smoke testing. Keep raw backup material and operator evidence outside Git.
* Release still requires reviewed integration, protected controls, successful exact main CI, separate authorizations, verified matching public SHAs, 44/44 public checks and approved real-provider tests.

Run from this branch with Node 22 or later.

```sh
node --test tests/p0-evidence-register.test.mjs tests/public-probe.test.mjs
node scripts/verify-p0-evidence.mjs docs/P0_RUNTIME_REGISTER_2026-12-19.json docs/P0_RUNTIME_OBSERVATION_2026-12-19.json
```
