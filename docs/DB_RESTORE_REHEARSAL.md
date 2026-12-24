# Academy — synthetic logical recovery rehearsal (2026-12-15)

This mandatory candidate CI step uses only the isolated `postgres:16-alpine` service container already started by the Academy CI job, via its Unix socket. It refuses non-Actions runs or invalid container IDs, unexpected service images, database/user/server versions or network sessions. It does not consume DATABASE_URL, secrets, a production archive, nor contact Coolify or V1. Source and restore destination are distinct freshly created databases with random names. Collisions fail rather than reuse. The custom archives and comparisons are restricted temporary files, never uploaded, and cleaned with the databases; the runner destroys the disposable service on completion.

| Profile | Migrations | Expected tables | Why |
|---|---|---:|---|
| core | 001–007 | 6 | Required learning storage |
| orgs | 001–008 | 9 | Isolate optional organization feature |
| labs | 001–007, 009 | 8 | Verify 009 independent of 008 |
| both | 001–009 | 11 | Check coexistence of optional schemas |

Each profile seeds fictional progress, Unicode workbook, practice/private exam attempts, published bank and lesson revisions and revoked award, plus optional organization and expired lab-share data. It performs a custom pg_dump, validates a nonempty archive/TOC, then pg_restore with exit-on-error and single transaction into a fresh empty database. It compares the schema-only dumps (excluding only per-invocation psql restrict keys), and deterministic full rows/counts per table before any mutation assertions. It checks identity sequence, unique ticket nonce, one published exam/lesson invariant, workbook uniqueness, optional migration absence, organization seat grant and membership FK, restored expired lab-share state and parent-delete cascade. Verification writes occur in the synthetic destination inside a rolled-back transaction. Only summary profile, migration count, elapsed dump/restore seconds and synthetic archive byte size are logged.

**Report interpretation:** require four RESTORE_PROFILE_PASS records and RESTORE_DRILL_PASS synthetic_profiles=4 production_restore_verified=false, plus successful complete Academy CI on exact PR head. Node TAP count is separate; this step is not a substitute for DB integration or HTTP tests.

## Production gates (NOT exercised by this script)
- Authorized operator must identify the existing Academy app and dedicated private DB, deployment/source SHA, version, approved migration inventory and feature flags; never create a duplicate.
- Obtain backup job ID, last successful encrypted backup time, retained backup policy and approved RPO/RTO. Review separate roles/grants, extensions, DB ownership, network boundaries, backup access and recoverability. This logical rehearsal deliberately does not preserve ownership or ACLs.
- Restore the authorized production backup only to a segregated instance with no outbound V1/payment/webhook/email effects, no public endpoint, access restricted to authorized operators, and no shared volumes with production. Verify counts/checksums without exporting learner records to logs; compare schema/indexes/constraints and privileges to the expected profile.
- Rehearse application read/write with expressly authorized synthetic identities, readiness, restore duration, failure/rollback and recovery point; record redacted evidence and dispose of the restored data per approved retention. Never overwrite live data or apply migrations automatically.
- A passed CI drill does not demonstrate production backup existence, confidentiality, latest recovery point, live SSO, or any actual release. Keep deployment NO-GO until separate evidence and approvals.
