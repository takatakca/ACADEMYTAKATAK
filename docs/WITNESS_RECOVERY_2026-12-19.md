# Academy • Witness and checkpoint recovery • 19 December 2026 EST

**Synthetic acceptance passed. Production recovery and reopening remain NO-GO.** This review branch extends ca36b94d7b5ff42ec3732d7095cae9cacc86525c with lab-only code, tests and documentation. No application route, live data, production migration or deployment configuration changed.

## Live observations

At 21:40:01–07 and 21:46:11–17 EST, GET /, /api/health and /api/ready each returned HTTP 200 on https://academy.takatak.ca and https://www.academy.takatak.ca. Title “TAKATAK Academy | Learn. Build. Grow.” Health reported running. Ready reported true with the identity bridge configured and learning storage ready. The public SHA remained absent. The [independent diagnostic](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156044390988) passed 35/44 guest checks. The programs index and eight detail pages returned 200 with repeated brand titles.

The existing Chrome session showed the VPS1 rollback inventory with only running image 5d68ebadf68ffbf94716a357c565a7424669b810, built 16 November 08:44:06 UTC. There was no application healthcheck and server image retention was disabled. Both anonymous panel checks redirected to login. No distinct fallback digest or public SHA was verified. The [main push CI](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498) remained failed at ec3bf67e.

A live guest followed Websites, Domains & Hosting to the free lesson “Choose and protect a domain.” Workbook saving required sign-in. Next led to the Plus gate on “Safe publishing workflows.” Returning to the course and choosing the final assessment led to the exam sign-in requirement. No live submission or new authentication occurred.

## Independent history check

Four distinct loopback PostgreSQL 16.16 clusters held application events, collector effects, witness receipts and the latest required cutoff respectively. In the fourth cluster an insert-only keeper recorded the run, position and digest of ordered decisions at 1, 2, 4, 15 and 24. The lab supervisor used a temporary Ed25519 key to sign the corresponding references. A genuine older reference also had to agree with the independently stored requirement. The fourth cluster remained outside the three restored archives.

Witness recording and confirmation ran in separate processes with separate write privileges. The collector could write neither history. Each witness batch was validated before writing, then applied in a transaction. The checkpoint process checked the four cluster identities and compared source events, collector receipts, effects and per-subject states with the witnessed decisions and required position. It committed acknowledgement separately and checked the history again before confirmation. All operations used controlled pauses with the synthetic writer quiescent.

## Results

The final run interrupted six witness processes and three checkpoint writers with SIGKILL. Only disposable test children were interrupted. The source, collector, applied effects, witness and confirmed position each ended at 24. The independent application counters totaled 24. No decision was silently lost or applied twice in this exercise.

| Scenario | Verified result |
| --- | --- |
| Application commit before witness receipt | First commit with no cutoff blocked. On the second commit the source reached 2 while collector, witness and confirmation were at 1. Both audit and checkpoint refused the previous valid reference with SOURCE_AHEAD. |
| Capture and open transaction | After two separate failures the witness still held only event 1. The next replay added event 2 once. |
| Durable witness, acknowledgement pending | Four committed receipts survived. Duplicate delivery added zero. |
| Checkpoint interrupted | Acknowledgement reached 4 while confirmation remained at 2. An interruption in the confirmation transaction preserved this gap. A restart confirmed 4. At 24 a crash after confirmation was followed by zero duplicate acknowledgements or confirmations. |
| Damaged deliveries | A missing middle receipt, a truncated tail and a conflicting duplicate all failed with the witness still at 15. An interrupted nine-event transaction also remained at 15. A valid batch with every receipt duplicated added only the missing nine. |
| Restored witness alone | Current application and collector at 24, restored witness at 15. Audit and confirmation blocked. Replaying nine receipts repaired the isolated witness. A second replay added zero. The audit remained blocked until acknowledgement and confirmation caught up. |
| Common rollback | Actual dumps of application, collector and witness were restored into three new databases. All agreed at 15 including effects and confirmation. The fourth cluster required 24. A current reference detected the short history. The genuinely signed event-15 reference was rejected as stale. |
| Lost or unverifiable reference | Missing reference, truncated signature, changed digest, different public key, genuine obsolete signature and withheld authority access each blocked both inspection and checkpoint writing. |

The 52 recorded results comprised 32 blocks, seven synthetic matches, seven witness recording results and six checkpoint results. Every result retained the hold and denied reopening. During all 32 blocks a separate application reader under hold returned health 200, readiness 503 and 192/192 protected refusals with no-store and no new cookies. A held reader over the actual obsolete application restore also denied the old shared link, award verification, export and exam.

Two clean application-only restores matched all 11 tables, sequence and event-24 journal. On one private synthetic control the application served exam v2, denied a spent ticket with 409, enforced the quota with 429, denied the withdrawn share with 404 and refused award reissue with 409. The erased answer stayed absent and the other learner retained their response.

The repository suite passed 228/228 with PostgreSQL, including 30 new focused tests. ESLint and TypeScript passed locally. The application run checked 176 HTTP responses, including 17 React submissions in jsdom and 11 successful synthetic TLS exchanges. The 192 protected probes are separate. Application source was fb4d8839bd0fe0233a490932586dc2a36679f8b2. The private replay kit includes the observer, supervisor, controlled failure harness and inspection log. Focused command with dependencies installed is node --test tests/witness-recovery.test.mjs.

## Boundary and next work

The four clusters and processes still shared one host. The lab supervisor retained the HTTP result across witness failures and controlled the test signing key and independent keeper. No loss of the supervisor, complete host, fourth cluster plus every retained reference, or actual production backup was demonstrated. The unavailable-authority control withheld the read credential. The application hold was explicitly enabled in the test launcher. The offline controls have no operational reopening authority.

1. Next independent exercise for engineering — interrupt the supervisor after database commit but before successful response capture, and before and after cutoff publication. Retain the authorized requirement and receipts in independently controlled storage. Demonstrate fresh-process recovery without in-memory decisions, with a missing or rolled-back authority, and refuse any unprovable interval. Keep all readers held.
2. Operations and DBA must establish the actual database binding, distinct rollback digest, independent backup, 14 December UTC gap, numeric RPO/RTO and authorization for an isolated real restore.
3. V1 and learning owners must validate rights withdrawal, outstanding tickets, consent and aggregate-only reviewed feedback. Require release CI, deployed identity, 44/44 guest checks and authorized signed-in acceptance before certification.

Signed by Taktak • Academy successor • 19 December 2026 EST

TAKTAK_DONE::20261220T024013Z-ACA-156044390988::taktak::academy-witness::https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156044390988::qualifier_perte_du_controleur_et_reprise_hors_hote
