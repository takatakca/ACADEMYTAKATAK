# Academy completion records after an isolated restore

19 December 2026 · Review only · Production certification remains NO-GO

Parent 5e83e91faad4b6a10c29761b16682a8301a7d5d1. This change is independent of the operational evidence checker on the separate recovery branch. No migration or production operation. The older build here is the parent candidate. The operator still needs to identify the deployed build and an independent rollback image by digest.

## What an older snapshot can change

An isolated learner completed Digital Business Foundation, passed five independently published exams and received a single 400/500 record. A synthetic administrator revoked it after the snapshot. Both empty-target PostgreSQL 16 restores contained the older active row. In the isolated reference, a normal reader verified it and exported it as active. Good readiness alone did not establish that revocations were current.

A second independent failure involved contradictory grade fields accepted by the database. A reviewed row could confer mastery with zero correct answers. Score summaries and the best score returned after submission now require five questions, 20 points per correct answer and a pass flag consistent with four or more correct. Invalid attempts remain in history, export and retry limits. Revisit the rule if the rubric changes. Investigate issued records separately. These checks neither retroactively revoke awards nor establish the provenance of arithmetically consistent scores.

## Conditions for a recovery rehearsal

1. Keep ingress and external integrations closed. Restore only with separate approval to empty isolated targets. Preserve an untouched reference. Reconcile later withdrawals from an authoritative, independently retained history. If that history is incomplete, stop. Also follow [portfolio recovery](PORTFOLIO_RECOVERY_2026-12-19.md) for consent and review any other rights or deletions.
2. Isolate older readers and workers. The previous build ignores ACADEMY_AWARD_RECOVERY_HOLD. A dedicated restricted role with no award table rights denied verification, export and issuance on both builds in the lab. Check effective rights, including inherited grants, on every reader. Do not repurpose the live application role.
3. On the working copy only, set ACADEMY_AWARD_RECOVERY_HOLD=true on all candidate processes before starting. A missing value or the exact string false allows normal access. Other supplied values hold. Verify readiness HTTP 503 with awardRecovery held, health HTTP 200, no issuance button or export link and no public confirmation. The verification page returns HTTP 200 with an unavailable message. Check the content. Authenticated list, eligible claim and export return 503. The hold alone does not isolate unrelated operations.
4. The authorized administrator can still revoke under hold. Retain the original decision evidence independently. Replaying a decision through the UI records the current operator and replay time. It cannot reconstruct the original audit trail. Verify every discrepancy, including any records issued after the backup. Never treat an absent record as proof of reconciliation.
5. Keep the reference separate. Only after reconciliation and approval, rehearse lifting the hold with ingress still closed. Verify public status, account, program, export, duplicate claim refusal and another learner's isolation. Test every approved rollback reader separately. If any mismatch remains, keep traffic closed.

## Evidence and remaining limits

The local exercise used the actual Next application, real PostgreSQL and a simulated TLS identity service. It performed 215 HTTP status checks including 34 React submissions in a simulated DOM. A score of 60 prevented issuance before the final 80. Authorship separation, replay rejection, cross-learner isolation, duplicate claims, administrator permission and reason validation were exercised. The two restored copies matched across 11 tables before reconciliation. Both readers refused reissue after reconciliation. The database suite and other local tests passed 126/126.

The diagnostic [runner](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/155846248710) resolved DNS but obtained no HTTP response. Its 44 guest checks were skipped. Production identity, live routes, backup integrity, real restore, rollback image, browser behavior and approved release remain outstanding. No production incident involving learner records is inferred from synthetic outcomes.
