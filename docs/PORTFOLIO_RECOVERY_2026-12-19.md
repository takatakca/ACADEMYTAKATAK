# Portfolio sharing after recovery • 19 December 2026

**Candidate for review only. Production remains unverified.** Based on 2f38253ef940d1ae0372445d32d3402c11989ef6, the feature-branch merge of #11, tree 5e0327d91b898a4559e54154720b8ad3f9304c8c. Main remained ec3bf67e. The [earlier recovery proof](https://github.com/takatakca/ACADEMYTAKATAK/blob/99672df5dc0fd1d17f3c6523c9e09a7f66759040/docs/RECOVERY_QUALIFICATION_2026-12-19.md) stays on its own branch.

## Operational evidence

At 10:35 EST both Academy hostnames timed out for /, /api/health and /api/ready. The [read-only runner](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49469607809/job/155838840110) resolved Academy DNS at 10:36, received no HTTP response, passed five diagnostic tests and skipped all 44 guest checks. At 10:43 EST all six GETs returned gateway 503 with upstream timeout. The panel returned gateway 504. No current title, origin status, SHA, authenticated journey or new host evidence. Correlate the two network paths with host, provider and proxy logs before any change.

## Decision and scope

A backup may predate withdrawal of consent. A complete fidelity restore is required for verification, but it is unsuitable for serving public links without reconciliation. The local exercise used two independent PostgreSQL 16.16 clusters with synthetic identities. The baseline and updated application both returned 200 for a previously revoked link after a full restore with the old configuration. This is an observed lab result. Production feature use remains unknown.

This candidate leaves migration 009 and the seven-day limit unchanged. It intentionally invalidates legacy links on adoption. Obtain product approval and inform affected learners through approved channels before a release. No messages or deployment were performed here.

1. Sharing requires both enabled flags and a fresh, lowercase UUIDv4 in ACADEMY_LAB_SHARE_GENERATION. This public identifier lives outside the database. Keep it consistent across replicas during normal operation. Rotate it after every recovery, before enabling sharing, and never reuse an earlier value. A same-generation full restore can revive old links. A flag toggle alone is temporary.
2. The server binds new links to that identifier and rejects stale consent submissions with HTTP 409. After reload the learner must consent again. Old hashes have no fallback. With sharing requested but the generation invalid, Ready is 503 and sharing endpoints return 404. Keep sharing explicitly disabled until configuration is consistent.
3. With labs available and sharing paused, approved versions retain the bilingual revoke action. A learner can remove their own permission without authorizing another share. A successful revoke does not disclose whether another learner has a link.
4. Rolling back to code that predates these settings bypasses the new policy for legacy rows. Keep public sharing disabled across every old and new replica. A separate filtered recovery copy removes that dependency for historical data.

## DBA procedure for review

No production recovery is authorized by this note. Require the previous backup, provenance, encryption, isolation, retention, approval and recovery objective gates. Keep all archives, lists and receipts private. Do not run the local harness on customer backups.

* Verify the full archive and restore it without modification in an empty isolated validation database. Compare the same-snapshot reference, every table, constraints, sequences, owners and permissions. Leave this reference offline.
* For a separate approved serving candidate using the standard PG16 public schema with 009, generate a complete plain pg_restore list from that exact trusted archive. The offline filter below takes a list on stdin. It only comments the data entry for public.academy_lab_share. It preserves the table definition, indexes, grants, reviews and other rows. Never feed it a partial list. It does not authenticate an archive or prove list completeness.
* Require success and a private diff showing exactly that one change. Refuse unsupported layouts or role names. The DBA must verify the original list against the actual schema and reject alternate or partitioned share tables. Never use this for a physical restore or an archive without 009.
* Use the approved list only on the second empty isolated target. Verify zero share rows, unchanged DDL and permissions, and matching content of all remaining tables. Record the intentional exception separately from fidelity evidence. Reconcile other data after the backup cutoff, including withdrawn rights and erasures. Do not use this exercise to attest a production RPO or RTO.
* Check old and new application readers before any traffic. Confirm 404 for old links, reviewer privacy, stale consent 409, fresh consent 201, limited anonymous output, revocation 200 and subsequent anonymous 404. Require explicit approval for any restore, cutover or rollback.

```sh
node scripts/portfolio-recovery-list.mjs < full.list > candidate.list
```

## Local acceptance

Two backup snapshots each produced a full reference restore and an independently empty filtered clone. Ten other tables and the schema including grants matched on each pair, while share rows were absent on both clones. Both readers returned 404 on those clones even with unchanged sharing configuration. The private submission, decision and review remained available to the owner.

The local run exercised eight React form submissions in a simulated DOM using real local HTTP handlers, 110 separate direct HTTP status checks and 14 callback exchanges with a simulated TLS provider and replay refusal. It used no real V1 accounts. Unit and integration suite 123/123. Re-run on the approved integration SHA and repeat with authorized identities and browser sessions before release.

```sh
node --import tsx --test tests/*.test.ts tests/*.test.mjs
node scripts/verify-portfolio.mjs
```

Use a disposable PostgreSQL test instance and a built application with a full source SHA for those commands. Signed local sessions and simulated provider results do not attest live access.
