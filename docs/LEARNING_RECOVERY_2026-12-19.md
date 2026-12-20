# Workbook erasure and review history after restore

19 December 2026 • Review candidate only • Public service reachable • Production certification NO-GO

## Live observations

From 20:34:57 to 20:35:05 EST the apex and www Academy homepages, health and readiness returned HTTP 200. Health and readiness showed no commit. The [diagnostic run](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156025986710) passed 35 of 44 guest checks. The program directory and all eight program details duplicated the brand suffix in their titles. All nine pages returned HTTP 200. A Chrome guest filtered to Platform & Operations, opened Dashboard Essentials, advanced through both free lessons, encountered the Plus gate on step 3, returned to the curriculum and reached the assessment sign-in gate.

An existing authorized operations session showed the current running image tag 5d68ebadf68ffbf94716a357c565a7424669b810 on the main source branch. It is nine commits behind main ec3bf67e610e2247ca976d14d721c26050f980d8. Both production domains are assigned to that resource. The other Academy application was exited. The panel showed no distinct rollback image and server image retention disabled. Health and readiness in the running source omit a commit field. Its title templates also account for the duplicate suffix. This is consistent with the observed release but does not attest the public binary or its digest. No deployment or infrastructure change was made.

## Reproduction in disposable PostgreSQL 16.16

A learner saved a response, another learner saved a different answer, and an assigned instructor requested a revision. The first approved lesson edition and these records were backed up. The learner removed one response, later removed two through the account control, then saved a new answer on another lesson. The instructor accepted the new project revision and independently published lesson edition two. The original review remained in history.

Two independent empty databases restored the older archive. With normal access, all three locally built readers exposed the erased response in the lesson and account export and served the superseded lesson. The two portfolio-capable builds again showed the revision request as the latest decision. The earlier source tag lacks the portfolio. Readiness succeeded throughout these stale reads. No customer event is inferred.

The disposable lab then built a third copy using the original archive and a separately captured, complete current snapshot of the three changed tables. Share permissions were excluded. All 11 table row sets matched the current synthetic source, including unchanged data for the second learner. The number of workbook rows was identical before and after the changes. Counts alone miss this failure. Stale reviews, an old publication request and an outdated submission were refused. The original reference stayed intact.

This rehearsal assumes a trusted, complete later source. An old backup alone cannot supply erasures or later decisions. Do not generalize the three-table selection to a real database. Freeze writes, establish independent coverage for the entire gap, reconcile dependencies and inspect all relevant tables, permissions and sequences. If authoritative history is missing, keep access closed.

## Recovery candidate

Set ACADEMY_LEARNING_RECOVERY_HOLD=true before starting an isolated candidate with a restored database. The variable is server-side. An unset value or the exact string false permits normal operation. Every other supplied value holds. During the hold, GET and HEAD health remain available, readiness returns 503 with learningRecovery held, and the application proxy rejects other requests with a private, non-cacheable 503. It also blocks administrative writes. Any [award reconciliation](AWARD_RECOVERY_2026-12-19.md) requiring administrative routes must be done separately inside operator isolation. Review [portfolio consent](PORTFOLIO_RECOVERY_2026-12-19.md) before opening any reader.

Keep the network boundary closed and restrict database access for every older reader and worker. Older versions ignore the setting. A proxy response cannot remove data already cached by a client. Verify each process and both routing paths before allowing traffic. Readiness, release identity and data currency are separate checks.

The controls now explain backup persistence. If workbook data fails to load, the page withholds the empty editor to avoid accidental overwrites. The local integration script exercises the hold with an existing session against a disposable schema. It checks availability, read and write denials, and unchanged content. The private exercise additionally tests 22 held requests including server component navigation and both erasure methods.

## Release blockers

Get a distinct compatible fallback digest and confirm recovery availability. Verify application-to-database binding and investigate the missing 14 December UTC execution. The displayed schedule is local only. Require independent recoverable backup evidence, numerical recovery targets, explicit isolated-restore approval, full V1 rights tests and the 44 guest checks against the approved release. Keep the existing recovery candidates separate until reviewed. No real archive was opened.

TAKTAK_DONE • Taktak / Academy • 2026-12-19 EST • Isolated qualification only
