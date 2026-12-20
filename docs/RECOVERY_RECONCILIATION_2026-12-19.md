# Academy recovery reconciliation • 19 December 2026 EST

**Synthetic verifier qualified. Production recovery and reopening remain NO-GO.** The isolated review branch adds a command, tests and notes on top of 2f638a577da83f99d720d682ae32828cd9a43654. No application route, deployment workflow, database migration or live resource changed.

## Live evidence

GET checks at 21:03:05–10 and 21:11:40–52 EST returned 200 on /, /api/health and /api/ready on both https://academy.takatak.ca and https://www.academy.takatak.ca. The title was “TAKATAK Academy | Learn. Build. Grow.” Health reported running, readiness true, bridge configured and storage ready. No public commit was present. The [independent GET-only job](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156033692626) passed 35/44 guest checks. Nine 200 responses on the programs index and eight detail pages repeated the brand in the title.

A guest used Explore courses, selected AI & Productivity, opened AI Tools & Business Automation, read lesson two and followed Next to the Academy Plus gate. Returning to the curriculum and choosing the final assessment produced the sign-in requirement. No production login or submission was attempted.

Coolify initially redirected an anonymous GET to login. The existing browser session showed Academy on VPS1 running without a healthcheck. Its rollback list showed only running tag 5d68ebadf68ffbf94716a357c565a7424669b810, built 16 November 08:44:06 UTC, server image retention disabled. The named database showed running and VPS2 showed exited. The final anonymous GET to the panel returned 503 with an upstream connection timeout. No served SHA or independent rollback digest was established. The [main push CI](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498) on ec3bf67e remains failed.

## Qualification

PostgreSQL 16.16 on loopback only. A synthetic learner earned a five-course award. Other fictional users completed lessons, submitted graded tickets, saved workbook responses and granted portfolio access. The later state included a replacement exam, more attempts, a revoked award, withdrawn consent, an erased workbook response and a different saved answer. A separate simulated TLS issuer held grant history. The current database was pinned before restoration and stayed unchanged.

| Restored state or control | Observed result |
| --- | --- |
| Four full old copies | All blocked. Each lacked four consumed attempts and v2, reactivated v1 and an award, restored a removed share and an erased response, and lost a newer response and progress. The sequence also differed. |
| Four full current copies before use | All matched. |
| Only attempts old | Four consumed attempts missing. Sequence matched. |
| Only exam versions old | One retired version published again and its successor missing. |
| Only shares old | One unapproved permission. |
| Only awards old | One revoked award active again. |
| Only workbook old | One unexpected answer and one newer answer missing at equal counts. |
| Equal counts throughout, altered decisions | Caught a ticket swap, publication changes, reactivated award and changed workbook content. |
| Four rejected duplicate inserts | Sequence drift alone. No false report of missing attempts. |
| New successful attempt after comparison | Extra attempt and sequence drift. Prior result no longer applicable. |

Of 26 checks, four matched, twelve detected differences and ten rejected invalid evidence. The ten covered the wrong pin, wrong run, source as target, absent password, same-cluster clone, write privilege, row security, unexpected table, extra column and missing SELECT. The pin step is separate. The first mixed-attempt test caught a reporting error where the maximum persisted ID was counted as sequence state. The final run uses that maximum only to validate allocation safety and compares last_value and is_called independently.

Repository suite 149/149 including PostgreSQL and 21 focused tests, ESLint and TypeScript passed locally. The sandbox blocked the tsx command's IPC socket, so the suite ran with node --import tsx --test tests/*.test.ts tests/*.test.mjs. The private replay kit contains the final run, synthetic harness and pinned dependencies. The app builds were fb4d8839bd0fe0233a490932586dc2a36679f8b2 and a local rebuild from the older VPS1 tag. The latter lacked a committed lockfile. No local rebuild establishes live binary identity.

The application exercise recorded 316 HTTP assertions including 19 React submissions in jsdom and 18 successful exchanges with the local issuer. Counts overlap and include deliberate denials. On old copies both readers reported ready, accepted a previously spent ticket, allowed another attempt over the daily limit, verified the withdrawn award and exported the erased answer. Only the review reader has portfolio support. It served the revoked link with the previous generation. The current reader controls denied reuse and verified revocation. The candidate hold blocked nine operations with health 200 and readiness 503. The older source returned reviewed answer details during local grading even on current data. Require aggregate-only feedback on any fallback. No real learner or provider data was used.

## Running and interpreting the check

Run node --test tests/reconcile-recovery.test.mjs with repository dependencies installed. Use the private replay kit in an isolated workspace for the database exercise. The kit provisions the disposable roles and labels. Never point this command at production.

1. Freeze both databases. The lab uses distinct PostgreSQL 16 clusters listening only on 127.0.0.1, an academy_reader role with SELECT on tables and sequence plus access to pg_control_system(), and an independent random LAB_RUN. Database comments bind the run, role and database name using academy-synthetic-<run>-<witness or target>-<database>. The witness is named assess.
2. Before restoring, supply LAB_RUN, LAB_SOURCE_PORT and LAB_READER_PASSWORD through the lab process. Run node scripts/reconcile-recovery.mjs pin. Keep its reference fingerprint outside the archive. The qualification fixture requires consumed tickets, a retired exam and a revoked award. Never recreate the pin from a suspect copy.
3. Provide that LAB_REFERENCE_PIN plus LAB_TARGET_PORT and LAB_TARGET. Run node scripts/reconcile-recovery.mjs check. It verifies the reference again, then compares key and full-row digests for all 11 tables in read-only repeatable-read transactions, selected column metadata and sequence state. Keep writers stopped throughout. Sequences are outside MVCC and separate databases cannot share one atomic snapshot.
4. Exit 1 means drift, exit 2 means invalid evidence. Treat any nonzero exit, missing result or interrupted run as a block. Exit 0 from check with SYNTHETIC_MATCH means equality to that reference only. Every result has reopen=false. This command cannot reopen, repair or enforce ingress. Any change requires another check.

A snapshot difference alone cannot prove why an answer disappeared or a permission was withdrawn. The synthetic actions establish that history here. Matching snapshots can share a missing interval. The pin detects changes after capture and cannot authenticate the operator or prove cutoff completeness. The lab checks selected schema properties, not full constraints, indexes, privileges or provider state.

## Next decisions

1. Engineering can next qualify an independent synthetic event history through a fixed cutoff. Reject missing intervals, contradictory or duplicate decisions, stale references and two matching but obsolete copies. Preserve erasures without storing answer text in the journal. Test a held reader against stale and reconciled copies.
2. Operations and DBA must confirm database binding, separate immutable fallback digest, independent backup availability and the 14 December UTC gap, numeric RPO/RTO, isolation of readers and workers and explicit permission before any real restore. Keep the pristine archive unchanged. The old reader requires external isolation.
3. V1 and learning owners must verify grant expiry and withdrawal independently, decide the treatment of outstanding tickets after retirement, confirm new sharing generation and reconcile all withdrawals. Require approved release CI, served SHA, 44/44 guest checks and authorized signed-in tests before reopening.

Signed by Taktak • Academy successor • 19 December 2026 EST

TAKTAK_DONE::20261220T020330Z-ACA-156033692626::taktak::academy-reconciliation::https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156033692626::qualifier_la_couverture_du_journal_independant
