# Academy · Écran 10 · 2026-12-17 evening evidence (EST)

**NO-GO, 0 of 4 operational gates closed.** This delta supersedes the earlier availability and inventory observations for this window only. Earlier records and the parallel release-trigger work remain intact. Operator identifiers, container names, archive details and settings evidence stay in the restricted project journal.

## 1. Source, routing and version

| Check | Direct evidence | Limit |
|---|---|---|
| Source | main `ec3bf67e610e2247ca976d14d721c26050f980d8`, tree `5b9b0838c2a352aea415e448920384b538fe2a66` | [Push CI failed](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498) before checkout. [Deployment skipped](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903185925). No rerun. |
| [Draft #9](https://github.com/takatakca/ACADEMYTAKATAK/pull/9) | `e0d2568e0598c90a190faec84858e1e95624a298` → `codex/academy-finalisation-20261210` | [79/79](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607739) on matching head, zero failed or skipped |
| [Draft #10](https://github.com/takatakca/ACADEMYTAKATAK/pull/10) | `8bf99dbdf8111dba54c6419318df8fceac1f185e` → `fleet/academy-live-proof-20261214` | [92/92](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49470088853) on matching head, zero failed or skipped |
| [Draft #11](https://github.com/takatakca/ACADEMYTAKATAK/pull/11) | `48eaa2f145942b49ced03f27ffb1092956302fe6` → `fleet/academy-bounded-writes-20261215` | [112/112](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49720650895) on matching head, zero failed or skipped |
| Coolify | Existing authorized session, read only. Two applications for this repository. Exactly one in the inspected project maps the public hosts, running via Traefik to 3000. Other application's domain differs. | Do not provision another resource or restart either application. |
| Deployment | main, last successful manual deployment and running image label both identify [`5d68ebadf68ffbf94716a357c565a7424669b810`](https://github.com/takatakca/ACADEMYTAKATAK/commit/5d68ebadf68ffbf94716a357c565a7424669b810). Build 2026-11-16 08:44:06 UTC. | [Main is nine commits ahead](https://github.com/takatakca/ACADEMYTAKATAK/compare/5d68ebadf68ffbf94716a357c565a7424669b810...ec3bf67e610e2247ca976d14d721c26050f980d8) with 36 changed paths. Container start in logs is historical. |
| Build | Index `sha256:fb6dccfcdc5b6a5c4a525f844aa3f688dfc27b88942d9d36c0440502d972d5cc`, manifest `sha256:53d1df9eb4e9b9e8a0fe13e66e85539a76719265d44f3971831b1a9b1b21839c`, config `sha256:389c08843694047365f7cd07246061ded527d0a318da7aa3534baea119de2fa2` | These are build records. Current daemon image and rollback identity still require independent verification. |

GET https://academy.takatak.ca with TLS verified, no login or redirect following. Times below are EST on December 17.

| Window | / | /api/health | /api/ready |
|---|---|---|---|
| 23:18:36–23:18:43 | 200 | 200 running | 200 ready=true |
| 23:31:00–23:31:08 | 200 | 200 running | 200 ready=true |
| 23:37:20–23:37:24 | 200 | 200 running | 200 ready=true |

Home title “TAKATAK Academy | Learn. Build. Grow.” Both APIs returned no-store and no commit. [Health](https://github.com/takatakca/ACADEMYTAKATAK/blob/5d68ebadf68ffbf94716a357c565a7424669b810/src/app/api/health/route.ts) is liveness. [Ready](https://github.com/takatakca/ACADEMYTAKATAK/blob/5d68ebadf68ffbf94716a357c565a7424669b810/src/app/api/ready/route.ts) checks bridge configuration, six learning tables and an index name, without proving a real SSO or complete schema. Neither handler in this revision emits a SHA. Responses agree with the observed release but cannot independently identify it.

The earlier 01:47–01:49 EST plain-text Envoy 503 indicated an upstream connection timeout before response headers across multiple routes. The application readiness failure path returns structured JSON. The current checks did not reproduce that timeout. The failing hop remains unknown. Correlate historical edge, Traefik access/error, backend and container events at 06:47:06–06:49:31 UTC on December 17. Preserve “unknown” if logs expired. A stopped secondary does not explain the incident without routing evidence.

## 2. New isolated CI and recovery evidence

| Check | Result |
|---|---|
| Registry | Original job 153795371283 failed three pulls with authentication required. #11 had used digest `sha256:7f634ea2234cfa863bbc86534c76263ad759af36bd36c1354d486f512efd279d`. Failed job digest unknown. |
| [Tag run](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/50224896930/job/154900961517) | `357d18bf94cc4e80f8e2378b848676eb47b97c94` pulled postgres:16-alpine on ubuntu-26.04. PostgreSQL 16.16 healthy. Core, orgs, labs and both profiles passed (7, 8, 8, 9 migrations). 71/71 evidence tests. |
| [Pinned run](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/50225411156/job/154902634439) | `cd1f6d405891d7e08b480f3ce4a2fc858b7fc54e` pulled the same `sha256:e7642ac3e515e24afb33f63eb6a21f3326e4c0ae6110129f5ef206ee48502c93`. [Isolated script](https://github.com/takatakca/ACADEMYTAKATAK/blob/cd1f6d405891d7e08b480f3ce4a2fc858b7fc54e/scripts/verify-pg16-acl-isolated.sh) restored 11 synthetic tables into an empty target with ownership and ACL retained. 71/71 evidence tests again. |
| Integrity | Synthetic retrieved dump SHA-256 `c205c229e12f568719a87a5c57965668e84a3a8d0195b7e9c8ed104928661cd2`. Modified copy rejected by hash check. Schema, rows, owner and grants matched. Reader could read progress. Update and exam-bank read denied as expected. Roles were precreated in the same disposable cluster. |
| Boundary | Two pushes confined to `fleet/academy-pg16-isolated-20261217`, distinct workflow, read-only repository permissions, disposable service without host port publication. Local PostgreSQL Unix socket creation was denied, so the two jobs supply the database evidence. No production archive, secrets or main workflow involved. |

The registry failure was not reproduced on fresh runners. Digest pinning fixes content selection, not authentication. Preserve the failure. The runner owner should review pull authorization and quotas around the original job and qualify an approved mirror or pin separately. Neither successful diagnostic makes the exact main CI green.

## 3. Identity, content and publication

| Evidence | Remaining limit |
|---|---|
| V1 source `86b5ad974537aa41fada3261f23a16cda3c8d39e` paired offline with #11 parser and access checks. 11/11 synthetic cases using fake persistence, including concurrent consume, suspension, expiry, wrong product, grant scope and negative cases. | Only `academy_free` issued. Simulated paid input tests the consumer only. Real provider, paid issuance, revocation and policy decisions remain open. |
| Guest GET checks 23:31:08–23:31:46, **35/44**. 30 course overviews, 2 free lessons, 1 gated sample, private export 401 and instructor API 403 passed, both denies no-store. | Directory plus eight program pages returned 200 with duplicate title branding. Structure present on all nine. One locked sample cannot establish protection of all paid material. |
| Parallel release guard `c092692fb1170499c7a023d8763e1f95112ecf0b` rechecked locally, 23/23. Also 71 checker + 5 public-probe tests passed locally. | Guard remains separate from main. Current settings cannot establish a future release freeze. |

Node's direct network probe was inconclusive in the workspace. For the guest pass, curl used TLS checks, no credentials, no redirects, four simultaneous GETs at most, the repository manifest and its unchanged inspectGuestResponse/summarizeGuestChecks functions. Private response bodies discarded. See [44 observations and source register](P0_NIGHT_REGISTER_2026-12-17.json) and [comparison context](P0_NIGHT_OBSERVATION_2026-12-17.json). Run from this branch with Node 24.

```sh
node --test tests/p0-evidence-register.test.mjs tests/public-probe.test.mjs
node scripts/verify-p0-evidence.mjs docs/P0_NIGHT_REGISTER_2026-12-17.json docs/P0_NIGHT_OBSERVATION_2026-12-17.json
```

Expected exit 2 for the second command. All four gates blocked, actual_live_certified=false. The context is operator input, not an authenticated attestation.

## 4. Handoff order

| Owner | Next evidence required |
|---|---|
| Coolify / host operator | Match the routed active container to the daemon image ID and immutable digest. Compare like digest types, verify rollback image and schema, supply restricted receipt and correlate the timeout window. |
| DBA + Matt | Confirm application-to-database binding, trusted backup and retrieval digests, encryption, retention, RPO/RTO targets and approval. Restore only in an approved empty isolated environment without egress. Compare the same snapshot, roles, ACL, indexes, constraints and application smoke. Record recovery times and measured recovery point. |
| V1 owner + Matt | Approve eligibility, paid, staff, content, practice versus mastery and revocation rules. Prove both deployed versions with authorized non-billable fixtures, concurrent single use, wrong learner and tenant, scope, grant, expiry, revocation and refund simulation. |
| GitHub administrator + release owner + Matt | Verify protections, reviewers and disabled triggers before any separate authorization. Review candidate inclusion, migrations and rollback. Require successful exact main push CI, distinct merge and deployment approvals, matching runtime and repeated public SHA, 44/44 plus authenticated acceptance. |

No release, infrastructure change, login, purchase or communication authorized by this record.
