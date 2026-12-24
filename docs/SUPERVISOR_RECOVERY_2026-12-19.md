# Academy • Supervisor loss and cold recovery • 19 December 2026 EST

**PASS within the synthetic drill. Production recovery and reopening remain NO-GO.** This isolated branch extends 98670a885c5d106ac5559df1732277b637e3db44 with a lab evidence verifier, focused tests and notes. It changes no runtime, migration, release workflow or live setting.

## Production readback

At 21:50:49–54 and 22:00:08–14 EST, GET /, /api/health and /api/ready on https://academy.takatak.ca and https://www.academy.takatak.ca all returned 200, twelve successful requests. Title “TAKATAK Academy | Learn. Build. Grow.” Health reported running. Readiness returned true, identity bridge configured and learning storage ready. Neither endpoint identified a release SHA. The [independent diagnostic](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156047317323) at 21:51 EST passed 35/44 guest checks. The program index and all eight detail pages returned HTTP 200 with duplicate brand titles.

A guest opened Business Phone & Customer Experience, read “Design office hours and routing,” used Next lesson to reach the Plus restriction on “Recording, consent and privacy,” returned to the course and reached the final assessment sign-in gate. No live authentication or submission. Anonymous Coolify requests redirected to login (302). The existing signed-in VPS1 panel showed one running tag, 5d68ebadf68ffbf94716a357c565a7424669b810, built 16 November 08:44:06 UTC. No application healthcheck. Server image retention disabled. No distinct rollback digest or deployed-to-public SHA match. [Main CI](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498) still failed on ec3bf67e610e2247ca976d14d721c26050f980d8.

## Observed failure boundaries

The lab used synthetic accounts and the locally compiled Academy application fb4d8839bd0fe0233a490932586dc2a36679f8b2. Before dispatch, a separate custodian retained an Ed25519-signed requirement for the next erasure, outside the four PostgreSQL 16.16 directories and outside the backup set. The signed requirement bound the run, position and expected ordered receipt digest. A pending reservation alone could never confirm success. The independent observer validated the previous journal against the transactional outbox and then read the new committed event and the absence of the targeted row. It preserved the ordered receipts, signed cutoff, dump hash and fingerprint of 11 product tables plus sequence state.

| Interruption or loss | Observed result |
| --- | --- |
| Supervisor awaiting DELETE /api/workbook | A loopback fault injector saw one successful erasure and outbox position 25, withheld all response bytes and killed the sending process. A fresh process blocked with UNRESOLVED_REQUEST. The observer used database evidence without the HTTP response. |
| Before publication | SIGKILL before the durable publication link left a signed proposal only. A new process returned NOT_PUBLISHED. |
| After publication | SIGKILL after file and directory synchronization left the local authority at 24 while the independent requirement was 25. Audit blocked with CUTOFF_STALE. Fresh recovery added one collector effect, one witness receipt and one acknowledgement and confirmation. Retry added zero of each. |
| Authority rollback and loss | An actual restore of the position-24 authority and a separate empty authority both blocked against current databases. A genuine obsolete proof, absent pin or key, lost publication or observation, missing receipts and truncated receipts also blocked. |
| All four local stores unavailable | The original application, issuer, supervisor and all four disposable clusters stopped. A new shell with a restricted environment initialized four new cluster directories and new credentials. The application started with zero product tables. Effect, witness and cutoff counts were zero. |
| Missing evidence during cold restore | Five restore attempts failed before loading tables, covering unavailable trust, missing publication, receipts or proof, and damaged dump. The validated position-24 backup still contained the subsequently erased response. Recovery stayed held. An empty local authority and a missing independent requirement also blocked. |
| Recovery from separate evidence | Recovery replayed only the confirmed outstanding erasure in a transaction. It verified the entire product fingerprint, reconstructed 25 effects and 25 witness receipts, and acknowledged and confirmed position 25. A duplicate retry added zero. A new inspection matched. Withholding the external pin then blocked again even though every local store agreed. |

## Evidence and limits

The 27 fresh-process results used distinct process IDs and no decision payload, prior HTTP cookie, supervisor memory, private signing key or original fixture directory in their inputs. They included six synthetic matches and 21 refusals. Each refusal was checked on a separate explicitly held Next.js reader with health 200, ready 503, and 126/126 protected requests denied with 503, no-store and no new cookie. The previous 32 blocked checks contributed another 192 denials. All 79 recorded results kept hold true and reopen false. The first trial skipped the additional HTTP checks due to an exit-code comparison in the harness. The final recorded run corrected the condition and asserted both block counts.

Final counts in each recovered stream were 25 distinct positions, 25 applications, no silent omissions or duplicate effects observed. Rebuilding an empty sink and restoring a prior application are separate operations. The recovered isolated control used four fresh simulated logins and checked 19 responses. The erased workbook was empty, the other learner retained their answer, the award remained revoked, v2 was published, v1 retired and an over-limit attempt returned 429. Earlier controls included 177 response checks, 17 React submissions in jsdom and 11 synthetic TLS exchanges. The previously documented acceptance of an unsubmitted v1 ticket after v2 publication remains a policy question.

Local repository suite 264/264, zero skips, including 36 new tests. ESLint and TypeScript passed. Run node --test tests/supervisor-recovery.test.mjs with dependencies installed. The private replay kit includes the isolated fault injector, observer, cold startup, verifier, scripts, logs and per-result CSV. The normalized functional log SHA-256 is 7f31c633d47644becebc785caaa401249ec22da502a3fbc6ba1a4e3ad95de6e9.

All directories shared one host and OS user. The trust input was separate by construction. Off-host custody, hardware failure, simultaneous rollback of every trust source and concurrent writers remain unqualified. The lab restores exactly one known erasure after the backup. It cannot infer a missing event from agreement alone. The held reader was configured explicitly. No verifier released service. A separate isolated positive control read the recovered data. No production data, operational restore, V1 grant issuance or deployment was exercised.

## Next actions

1. Engineering should qualify competing supervisors and late commits. Fence the writer before freezing the cutoff, race a transaction across that boundary, expire the old supervisor lease, reject stale publication and require a fresh independently retained position before comparing. Keep all readers held if the independent source is lost or stale.
2. Operations and DBA should establish off-host custody, exact database binding, separate rollback image digest, backup lineage and the 14 December UTC gap, numeric RPO/RTO and authorization for an isolated real restore.
3. Release and V1 owners should clear main CI, reconcile deployed identity, fix nine guest title checks, and prove current rights, withdrawal, outstanding-ticket policy and signed-in flows before certification.

Signed by Taktak • Academy successor • 19 December 2026 EST

TAKTAK_DONE::20261220T025102Z-ACA-156047317323::taktak::academy-supervisor::https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156047317323::qualifier_gel_concurrent_et_preuve_fraiche_hors_hote
