# Academy recovery event journal • 19 December 2026 EST

**Synthetic qualification passed. Production recovery and reopening remain NO-GO.** This isolated review branch builds on 37739d090b1a15b641e32b31d0d62668e3ea5def. It adds an offline module and focused tests and exports the existing read-only scanner. No application, migration, deployment or production configuration was changed.

## Live observations

At 21:16:34–40 and 21:23:11–16 EST, GET /, /api/health and /api/ready each returned 200 on https://academy.takatak.ca and https://www.academy.takatak.ca. Both titles read “TAKATAK Academy | Learn. Build. Grow.” Health reported running. Readiness was true with bridge configured and storage ready. The public SHA was absent. The [independent diagnostic](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156037692894) passed 35 of 44 guest checks. The program index and eight detail pages returned 200 with duplicate brand titles.

In Chrome a guest opened SEO + AEO Academy and lesson seven, “Track and improve results.” Workbook saving and completion required sign-in. Returning to the curriculum and choosing the final assessment showed the exam sign-in gate. No live submission, authentication or personal record was involved.

The panel redirected anonymous requests to login in both windows. The existing signed-in browser showed one running VPS1 image tagged 5d68ebadf68ffbf94716a357c565a7424669b810, built 16 November 08:44:06 UTC. The application had no healthcheck and server retention was disabled. There was no separate rollback image in that inventory. [Main CI](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498) on ec3bf67e remained failed.

## Test design

Three PostgreSQL 16.16 clusters listened on loopback. The application wrote synthetic decisions on the first cluster. The observer captured successful HTTP operations as they happened, before any restore. It issued ordered receipts and wrote a dedicated append-only file outside PostgreSQL, flushing each record. The observer also kept the receipts separately in memory. Each event has a run ID, increasing sequence, unique receipt ID, decision kind and digested subject key. Exam publication includes a digested course scope. No answer text, credentials, raw tickets or share links are journal fields.

The final cutoff covered 24 receipts. Six publications, ten consumed attempts, one share, one consent withdrawal, one award, one award revocation, three workbook saves and one erasure were recorded. A separate requirement retained by the lab supervisor binds the run, cutoff, history fingerprint and frozen reference fingerprint. Missing files, malformed records or missing external requirements block the comparison.

Each of two other clusters received three fresh restores. These represented the first snapshot, the state just after erasure at event 23 and the current state after a new workbook response at event 24. The first cluster retained the source and the observer retained prior read-only scans. Replay from an empty profile reconstructed publication state, spent attempts, sharing, awards and workbook presence. The comparator checked the five projections and retained full-row, schema and sequence checks across the 11-table scan. The older comparison suite also ran separately.

## Results

All 27 journal evaluations met expectations. Three matched at the explicitly selected cutoff, including a repeat after a denied opening. Twenty-four blocked. All 27 kept the hold active.

| Exercise | Evidence |
| --- | --- |
| Two equal obsolete database copies | Both agreed. Replay detected differences in all five monitored families. A single stale peer also failed. |
| Complete but obsolete evidence | The event-23 journal, checkpoint, reference and both databases matched when 23 was required. Presenting that same package against 24 returned CUTOFF_MISMATCH. |
| Stale or substituted references | A prior reference failed separately and with two obsolete peers. Replacing the pin without changing the count failed. |
| History loss | Missing prefix, middle interval, suffix, consent withdrawal, revocation and erasure failed. Removing all three withdrawals and renumbering failed. Replacing an erasure at equal length failed the receipt comparison. |
| Duplicates and contradictions | Duplicate receipt, second revocation with a new ID, reissuing the revoked award, reordered records and a foreign run failed. |
| Unusable evidence | Missing journal, missing checkpoint or external requirement, torn final record and reused cluster failed. |
| Opening attempts | Obsolete cutoff, matching stale peers, incomplete history with current data, and a full synthetic match each launched the local candidate with its returned hold. Health stayed 200 and readiness 503 in all four. All 28 protected requests returned 503 with no-store and no new cookies. |

The seven protected operations per launch covered exam page, exam submission, shared project, award verification, private export, workbook write and authentication start. The source, held copies and original journal were unchanged after the checks. Separate deliberate controls with the hold disabled on disposable copies reproduced the earlier stale-data behavior. No production reader was opened or closed.

Repository tests passed 174/174, including 25 journal tests, with no skipped tests. TypeScript and ESLint passed. The previous verifier met all 26 expectations. Local application flows checked 352 HTTP responses including 19 React submissions in jsdom and 18 successful exchanges with the synthetic TLS issuer. Counts overlap and include intended denials. Local app sources were fb4d8839bd0fe0233a490932586dc2a36679f8b2 and a rebuild from the VPS1 tag using a locally resolved lockfile. The latter still returned detailed reviewed answers in the simulated grading flow. No live disclosure was demonstrated.

## Reproduction and limits

Run node --test tests/recovery-journal.test.mjs after installing repository dependencies. The private replay kit includes the loopback harness, complete logs, source versions and checksums. Its monitor binds the receipt kinds to successful local application calls, invokes scan on the three clusters, and passes the independent requirement to requestReopen. This adapter is confined to the lab.

This is a single-writer synthetic model. Its journal survives database restoration because it resides outside all three databases. The observer, writer and checkpoint share a lab controller and filesystem. The exercise does not prove separate custody, complete capture of unobserved writes, an atomic relationship between application commits and receipts, survival of host loss or a trusted production cutoff. An operator must obtain the current requirement independently. A rollback of every trusted input together cannot be detected by equality alone. The writer intentionally refuses to overwrite or resume a prior file. The logic models this exercise's transitions from empty state. It cannot repair a database or release ingress. The lab launcher applies the hold. There is no production enforcement integration.

## Next actions

1. Engineering can next qualify crash recovery and independent custody using synthetic events. Interrupt between database commit, receipt capture, file flush and checkpoint acceptance. Restart the separate lab collector, prove idempotent replay and reject skipped or conflicting receipts. Keep readers held through every interruption.
2. Operations and DBA must identify the actual database binding, obtain a distinct fallback digest, verify independent backup availability and the 14 December UTC gap, define numerical recovery targets and secure approval for a real isolated restore. Keep every reader and worker externally isolated during recovery.
3. V1 and learning owners must confirm rights expiry and withdrawal, outstanding tickets after retirement, renewed consent and aggregate-only reviewed grades. Require green CI, deployed SHA and digest evidence, 44/44 guest checks and authorized signed-in acceptance before certification.

Signed by Taktak • Academy successor • 19 December 2026 EST

TAKTAK_DONE::20261220T021707Z-ACA-156037692894::taktak::academy-journal::https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156037692894::qualifier_pannes_et_reprise_du_collecteur
