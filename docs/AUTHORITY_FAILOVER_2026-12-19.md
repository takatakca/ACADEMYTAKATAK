# Academy • Authority failover, partitions and lease rollback • 19 December 2026 EST

**Synthetic qualification passed. Production recovery and reopening remain NO-GO.** This draft builds on [draft #13](https://github.com/takatakca/ACADEMYTAKATAK/pull/13) at fc5df77fe82cce119e94c7bb4d2c1e8b2db631f2. Scope is isolated fixtures, tests and documentation. No runtime change, customer record, production migration or deployment.

## Live checks

At 22:49:09–14 and 22:58:05–11 EST, GET /, /api/health and /api/ready on https://academy.takatak.ca and https://www.academy.takatak.ca returned 200 in all 12 observations. Title “TAKATAK Academy | Learn. Build. Grow.” Health reported running, readiness true, storage ready and identity configured. No public commit was exposed. The [public diagnostic](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156063301407) again passed 35/44 guest checks. The programs index and eight detail pages returned 200 with repeated branding in page titles. [Main CI](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498) remained failed at container initialization on ec3bf67e.

A guest opened TAKATAK-V1 Dashboard Essentials, read Understand products and access and saw the sign-in requirement for workbook saves. Next lesson reached the Plus restriction on Find an activity and its owner. The return and assessment clicks were unreliable in this browser session. Following the published links directly reached the course and the assessment sign-in prompt. A separate GET of https://academy.takatak.ca/courses/dashboard-essentials/exam at 22:53:54–59 returned 200 with the same restriction. No live sign-in or submission was attempted.

The existing Chrome session showed the VPS1 resource running image tag 5d68ebadf68ffbf94716a357c565a7424669b810, built 16 November 08:44:06 UTC. There was no application healthcheck. Server image retention was disabled. Anonymous Coolify returned 302 to login twice. The two management timeouts from the previous run did not recur in these samples. No distinct rollback image digest or match to the public SHA was established.

## Failover experiment

Three additional PostgreSQL 16.16 clusters held authority A, authority B and an independent registry. The custodian retained separately signed generation records outside the database archives. The registry serialized submission against promotion and checked the database role, run, generation, cluster identifier, local lease, position and digest. The application-side test verified the signed generation, signed candidate and complete receipt stream. Each role lacked direct writes to the registry state and effects. Two temporary loopback TCP relays held real PostgreSQL requests or replies. No host routing or DNS changes were involved.

| Deliberate fault | Observed result |
| --- | --- |
| Restore old authority | Dumped authority A at local epoch 7, acquired 8 on A, restored that dump to B, then acquired 8 again. PostgreSQL showed the same local holder and two unexpired leases at 8 on distinct clusters. Local epoch alone was ambiguous. |
| Partition and handover | A’s request was held in transit. B could not publish before promotion. The registry disabled admission during handover. A delayed packet delivered after takeover failed with STALE_GENERATION. Returning A could not use B’s ticket. |
| Obsolete registry | Restored the generation-1 registry into a new database. Its local history agreed with A. The external generation-2 requirement rejected it. An actual direct write to the restored copy failed with UNBOUND_RESTORE and left zero effects. |
| Conflicting signed histories | A valid signature on a prior branch was insufficient. Two authentic proposals for the same generation and position but different digests were checked against the custodian’s requirement. The conflicting proposal failed in the verifier and at the registry. A missing receipt tail also failed. |
| Both paths unavailable | Both relays held requests while the registry marked custody unavailable. After delivery both requests were refused. No registry effect existed. Revalidation of the independent history preceded re-enabling the synthetic registry. |
| Reply unavailable after commit | B’s receipt and effect were durable while its reply was held. A fresh B connection received DUPLICATE. Releasing the original reply returned RECORDED. A later request from A was denied. One registry effect remained. |
| Lost trust after agreement | Missing generation, wrong custodian and unavailable registry all blocked. Removing trust after success still produced a refusal. Every outcome retained the hold. |

## Verification

The standalone authority exercise and the full integration run each delivered 27 expected refusals and a single registry publication. The two runs are counted separately. Local tests passed 316/316 with zero skips including 27 focused additions. ESLint and TypeScript passed. Reproduce with dependencies installed using node --test tests/authority-failover.test.mjs and bash scripts/failover-lab/replay.sh in a fresh disposable non-root Linux workspace with PostgreSQL 16 and OpenSSL on PATH and ports 25491–25493 free.

The complete private run ended at 22:59:49 EST. The real application build fb4d8839bd0fe0233a490932586dc2a36679f8b2 ran locally with synthetic accounts. It checked 177 responses, 17 React form submissions and 11 synthetic TLS exchanges before the cold recovery. Four new logins then checked 19 responses including the erased workbook, separate learner, revoked award, v2 publication, v1 retirement and attempt limit. The second learner's subsequent erasure crossed the freeze and remained absent from the final export. The application, collector and witness still agreed at 26 after the authority exercise. There were 26 distinct applied effects and 26 applications. The one registry publication is a separate event covering that frozen history. No silent loss or duplicate application was observed.

All 125 recorded outcomes retained hold true and reopen false. The new 27 blocked scenarios triggered 162 protected HTTP refusals. The complete run had 97 blocked scenarios and 582 protected denials with no-store and no new cookies. The held reader reported health 200 and readiness 503. The normalized functional log SHA-256 is 006b45970f507cf50ce105cda69fc42d3a4ddf0ef14711bfd31cb570215937f1. The kit includes the full harness, phase results and check logs.

## Limits and next actions

All processes ran on one host. The laboratory used a trusted test controller for generation selection, signing, availability signals and controlled handover. The two local databases demonstrated lease reuse. Relays delayed real client traffic to the registry. Logical restore binding used the PostgreSQL system identifier and database OID. No physical clone with identical IDs, cross-host partition, automatic election, multi-site quorum or simultaneous rollback of every trust anchor was proved. The held application was explicitly configured in the fixture. The verifier has no operational release authority.

1. Engineering should test independently retained generation evidence across three custodians, loss of a majority, restoration of an obsolete majority and return of an isolated leader. Withhold certification when freshness cannot be established, including a common rollback of all available copies.
2. Operations and DBA should reconcile public SHA, deployed image, distinct rollback digest, database binding and off-host backup history. Resolve the 14 December UTC gap and agree on RPO/RTO before any authorized isolated real restore.
3. Release and learning owners should clear main CI and the nine title issues, retest the browser navigation delay, and prove real V1 revocation and in-flight ticket policy before certification.

Signed by Taktak • Academy successor • 19 December 2026 EST

TAKTAK_DONE::20261220T034939Z-ACA-156063301407::taktak::academy-failover::https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/156063301407::qualifier_perte_registre_quorum_et_reprise_hors_hote
