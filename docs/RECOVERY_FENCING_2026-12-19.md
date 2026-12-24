# Academy • Concurrent supervisors and recovery fencing • 19 December 2026 EST

**Synthetic qualification passed after a correction. Production recovery and reopening remain NO-GO.** This draft extends [draft #12](https://github.com/takatakca/ACADEMYTAKATAK/pull/12) at a8a558ee063be4fbab08cc7cdf54ba47dd16d264. The first draft isolates the five earlier recovery commits against the assessment evidence branch. This second layer is lab code, tests and notes only. Neither draft targets main. Neither changes operational settings.

## Functional result

The original exercise and cold restore were rerun using four disposable PostgreSQL 16.16 clusters followed by four empty replacements. The application was the pinned local build fb4d8839bd0fe0233a490932586dc2a36679f8b2. After reconstruction at position 25, four fresh simulated sessions confirmed the earlier workbook erasure, the second learner’s intact workbook, a revoked award, published v2, retired v1 and an attempt cap of 429. The second learner then requested their own erasure through the real local HTTP route.

| Boundary | Observed evidence |
| --- | --- |
| A commit crossed the freeze request | The signed position-25 reference still matched visible history while the erasure was paused inside the transaction. PostgreSQL showed writer 2856 waiting on injector 2870 and freezer 2871 waiting on the writer. The open gate blocked qualification. After the writer committed with HTTP 200, a fresh statement saw 26 and the freeze completed. The old reference failed with SOURCE_AHEAD. |
| Write after freeze | A later workbook save returned 503 on the isolated control. The row stayed absent and the outbox stayed at 26. A fresh export confirmed the deletion. |
| Two concurrent contenders | Five rounds with both backend lock waits observed before each release. Exactly one lease per round. B, B, A, A, B won in the final run. Both restricted roles lacked direct authority table updates and cutoff insert rights. |
| Lease expired | The database refused expiry while waiting for the lease row, during the publication writes and after staging before COMMIT. Each attempt left the published count at zero and cutoff unchanged. |
| Stale or conflicting authority | Borrowed epoch, previous owner's return, old ticket, obsolete cutoff, conflicting digest, missing requirement and unavailable evidence all blocked. Concurrent publication by returning B and current A committed only A at epoch 8. Repeating the same proposal returned DUPLICATE. |
| Converging stores | The collector, witness and checkpoint were individually insufficient until caught up. Two collectors added [0,1] effects in sorted order. Two witnesses receiving duplicated receipts added [0,1] rows. Concurrent acknowledgements and confirmations each added [0,1]. |
| Final result | 26 source entries, receipts, witness entries and distinct effects. Application counts totaled 26. Acknowledgement and confirmation reached 26. No silently lost decision or duplicate effect observed. Removing independent evidence after agreement returned AUTHORITY_UNAVAILABLE. |

## Defect and correction

An early harness run lost a reused HTTP socket. Held checks now use a fresh connection. A separate controlled experiment reproduced a substantive expiry defect in the first lab implementation. A lock delayed the second insert past expiry and the publisher returned PUBLISHED. A deferred PostgreSQL constraint trigger now checks the holder, epoch and database wall clock before commit. The controlled replay and full rerun both returned EXPIRED and rolled back both inserts. A second test delayed COMMIT after staging and verified the same rollback. The private kit preserves the initial failed assertion and corrected logs.

The source uses a transactional admission lock for the synthetic decision stream. The freeze waits for existing decisions to drain and a new READ COMMITTED statement reads the final position. The observer matched the expected erasure against the frozen stream and supplied the independent requirement. The publication transaction serializes on the authority lease and validates the database principal, generation, current time, position and digest. The comparison separately rechecks the signed requirement. A receipt or publication cannot release a reader.

## Scope of evidence

Local suite 289/289, zero skips, including 25 new tests. ESLint and TypeScript passed. The standalone two-decision authority replay also passed with 11 refusals. With dependencies installed, run node --test tests/recovery-fence.test.mjs. In an isolated Linux workspace as a non-root user with PostgreSQL 16 on PATH and port 25374 free, run bash scripts/fence-lab/replay.sh. This script creates and stops its own lab cluster.

The full private rerun ended at 22:17:28 EST. All 97 recorded decisions kept hold true and reopen false. The new 17 blocks triggered 102 protected HTTP denials. Across all 70 blocked scenarios the explicitly held reader refused 420/420 protected requests, health 200 and readiness 503. Normalized functional log SHA-256 b8395bac132cd2e1749301adb157d5e1e46948c3f26a9061a89e9faa713a4655.

The exercise used one physical host, an independent test reference on that host and a single active authority database. The controlled clients used deferred constraints and the observer explicitly signaled availability. The synthetic outbox covers the tracked decisions only. The application hold was configured explicitly. No production freeze, off-host failover, real V1 credentials, real backup or authorization to reopen was tested.

## Production readback

GET /, /api/health and /api/ready on https://academy.takatak.ca and https://www.academy.takatak.ca returned 200 at 22:07:33–38 and 22:16:18–27 EST. Title “TAKATAK Academy | Learn. Build. Grow.” Health running, ready true, identity configured and learning storage ready. Neither endpoint exposed a SHA. The [diagnostic](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156051888934) recorded 35/44 guest checks, with the programs index and eight detail pages repeating the brand in titles. [Main CI](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498) remained failed at ec3bf67e.

A guest entered Reports, Dashboards & Client Insights and read Select reliable metrics. Saving required sign-in. Next lesson reached the Plus restriction for Explain performance. Returning to the curriculum and opening the final assessment required sign-in. No live authentication or submission.

VPS1 inventory in the existing session showed running tag 5d68ebadf68ffbf94716a357c565a7424669b810 built 16 November 08:44:06 UTC, no application healthcheck and disabled server image retention. No fallback digest established. Anonymous Coolify returned 302 to login at 22:07, then 503 upstream timeouts at 22:16:27 and 22:16:44. These are separate measurements from the Academy application. At 22:18:43 the anonymous endpoint again returned 302. The later browser inventory refresh was unconfirmed.

## Next actions

1. Engineering should isolate two simulated authority histories, partition the current leader, restore a stale authority that would reuse a lease epoch and then return the old leader. Require an independently retained generation and reject both histories if current custody cannot be proved. Test with all readers held.
2. Operations should correlate the two management timeouts with VPS1 proxy and deployment logs, verify database binding, running SHA and rollback digest, establish off-host backup custody, explain the 14 December UTC gap, agree on RPO/RTO and obtain authorization before a real isolated restore.
3. Release, V1 and learning owners should resolve main CI, nine title failures, real entitlement withdrawal and in-flight assessment policy before certification.

Signed by Taktak • Academy successor • 19 December 2026 EST

TAKTAK_DONE::20261220T030822Z-ACA-156051888934::taktak::academy-fencing::https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156051888934::qualifier_bascule_autorite_et_epochs_hors_hote
