# Academy • Collector crash recovery • 19 December 2026 EST

**Synthetic acceptance passed. Real recovery and reopening remain NO-GO.** The isolated branch builds on a397ac7b21b3a0ef2cbf389675eea1f9cd4020d1. Its scripts and SQL are disposable lab fixtures outside the migration directory. No application routes, production settings or workflows changed.

## Live checks before and during qualification

GETs at 21:27:21–32 and 21:34:38–47 EST each returned 200 for /, /api/health and /api/ready on https://academy.takatak.ca and https://www.academy.takatak.ca. Both titles read “TAKATAK Academy | Learn. Build. Grow.” Health reported running, readiness true, identity bridge configured and learning storage ready. No public commit appeared. The [independent diagnostic](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156040861825) passed 35/44 guest checks. The programs index and eight program pages returned 200 with duplicate branding.

In Chrome a guest opened Business Analytics & Growth Hub and the free lesson “Validate data sources.” Saving to the workbook required authentication. Next led to the Plus restriction on “Read trends responsibly.” Returning to the curriculum and selecting the final assessment showed the sign-in gate. No real account operation or submission occurred.

The panel at https://coolify.takatak.ca returned 503 with an upstream timeout in both windows. The runner also timed out and Chrome did not load the inventory. The 21:16–23 observation of the single VPS1 tag 5d68ebad is historical. The current image, digest and rollback inventory could not be reconfirmed. [Main CI](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498) on ec3bf67e remained failed.

## Method and independent checks

The loopback lab used three PostgreSQL 16.16 clusters with distinct system identifiers, separate database roles and a separate Node process for each collector run and inspection. The tested application build was fb4d8839bd0fe0233a490932586dc2a36679f8b2. A trigger on each of five Academy decision families added a minimal outbox entry in the transaction that changed the application data. A rolled-back save left the outbox empty and the counter at zero.

The collector had read access to the outbox and limited access to the second cluster. Its identity was the run plus the transactional offset. It compared the complete bounded delivery with committed history before applying a suffix. Each receipt and its effect committed together. The effect table deliberately allowed repeat inserts so a duplicate application would increment the counts even when its final state was unchanged. The collector received no witness credentials.

On the third cluster, an observer recorded successful synthetic application decisions independently of the outbox, with acknowledgements and checkpoint confirmations tracked separately. A read-only inspector compared the source, expected decisions, receipts, effects, resulting states, per-subject application counts, acknowledgements and confirmations at controlled pauses. No answer text, raw grant, ticket or share URL went into receipt records.

## Final run

The observer saw 24 decisions. These comprised six publications, ten consumed attempts, one share, one sharing withdrawal, one award, one award revocation, three workbook saves and one erasure. The final counts were 24 source events, 24 expected decisions, 24 receipts, 24 applied effects and 24 projected applications. Acknowledged and confirmed offsets were both 24. No missing or duplicate application was observed.

| Interruption or delivery test | Observed evidence |
| --- | --- |
| After commit, before collector receipt | One source action, zero applied. The replacement worker applied one. |
| Captured in memory and before commit | Two separate kills at offset 2 left one durable decision each time. The replacement applied one. |
| After commit, before acknowledgement | Three durable effects with acknowledgement 2. Replay acknowledged 3 and applied zero new effects. |
| After acknowledgement, before confirmation | Four acknowledged, three confirmed. A further kill during restart preserved the gap. The next retry confirmed 4 with zero new effects. |
| Mid-replay | Killed at 9 of 15. A retry containing a duplicate applied only the remaining six. |
| Missing, truncated and contradictory delivery | Each batch was refused before writing. Destination stayed at 15 of 24. |
| After durable erasure | Killed at 23 of 24. A duplicate-bearing retry applied just event 24. The erased answer stayed absent. |
| Concurrent full replay | Two concurrent workers replayed the completed stream. Each added zero effects. |
| Missing audit context | Independent inspection blocked when the read credential was withheld. |

Eight controlled SIGKILL interruptions targeted only fresh synthetic collector processes. Of 19 independent inspections, seven matched their then-current cutoffs and twelve blocked. Every result kept reopening false. A separate candidate reader already under hold was probed during all twelve blocks. Health returned 200, readiness 503 and 72/72 protected requests returned 503 with no-store and no new cookies. These covered export, exam page, submission, sharing, workbook write and authentication start. The harness did not enable production enforcement.

Two fresh application-only restores excluded the five synthetic triggers and matched the frozen source over 11 tables and sequence state. Journal replay through event 24 matched both. A functional check on one disposable restore confirmed exam version 2, ticket reuse 409, daily limit 429, withdrawn link 404, revoked award reissue 409 and continued workbook erasure. The other copy and source remained unchanged.

Local tests passed 198/198 including 24 new focused cases, with no skips. ESLint and TypeScript passed. There were 171 application HTTP assertions including 17 React submissions in jsdom and 11 exchanges with a synthetic TLS issuer. Held-reader probes were counted separately. An early test rerouted the health probe through a React fetch stub. Another included the already existing public schema in a restore list. Both harness issues were fixed and the complete qualification passed on fresh databases.

## Replay and remaining boundaries

Run node --test tests/collector-recovery.test.mjs with repository dependencies installed. The private replay kit contains the supervisor, observer, harness, SQL, exact source versions, checksums and inspection log. Never install these lab fixtures on an operational database.

The collector and inspector are separate processes and the witness uses an independent database. All three clusters still share a host, and the observer and checkpoint writer share a test supervisor. Process deaths cannot demonstrate host-loss survival, independent offsite custody, supervisor crash recovery or behavior under sustained concurrent publishing. The collector serializes a bounded full replay. Its evidence applies to the tested synthetic decisions and cannot establish universal exactly-once delivery or real V1 entitlement history.

1. Next independent test for engineering: interrupt the synthetic witness and checkpoint writer separately, including after application commit but before the observer records success. Restore an older witness against current application and collector state. Require a separately retained cutoff to catch common rollback. Test recovery from independent copies with all readers held.
2. Operations and DBA must verify the actual database binding, distinct fallback digest, independent backup, 14 December UTC gap, numeric RPO/RTO and authorization for a real isolated restore.
3. Validate V1 withdrawal and expiry, outstanding assessment policy and aggregate-only reviewed grades. Require green release CI, matching served SHA and digest, 44/44 guest checks and approved authenticated journeys.

Signed by Taktak • Academy successor • 19 December 2026 EST

TAKTAK_DONE::20261220T022732Z-ACA-156040861825::taktak::academy-collector::https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156040861825::qualifier_reprise_du_temoin_et_perte_de_site
