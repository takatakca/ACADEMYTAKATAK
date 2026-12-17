# Academy P0 — independent observation reconciliation (17 Dec 2026 EST)

## Coordination

At the first read the documentary branch was at d3b9fb133281b1a04bdb731ffd63ee9ab10255c5.
A concurrent pass advanced it to 30974a22bad417e9d5d73fbd93e167a0e9038aba, including a v2 evidence register,
43 unit/CLI tests and release-trigger reconciliation. This pass preserves that work,
does not create a competing P0 validator, and extends the existing checker with
an **optional second separately collected observation file**. No runtime code,
PR source head/base/status, workflow definition, production resource, or main is
modified. Never initiate main CI, deployment or infrastructure operations from this tool.

## Independent evidence

| Observation | Result |
|---|---|
| Academy main read | ec3bf67e610e2247ca976d14d721c26050f980d8, tree 5b9b0838c2a352aea415e448920384b538fe2a66, same complete 149-blob tree as the externally merged #8 |
| #9 / #10 / #11 | Same draft heads e0d2568e0598c90a190faec84858e1e95624a298 / 8bf99dbdf8111dba54c6419318df8fceac1f185e / 48eaa2f145942b49ced03f27ffb1092956302fe6; prior 79 / 92 / 112 green tests; candidate #11 tree not main |
| Exact main push | Run 49903099498 failure before checkout, PostgreSQL pull auth error; deploy 49903185925 skipped, no rerun |
| V1 | At 01:49 EST actual main advanced to 86b5ad974537aa41fada3261f23a16cda3c8d39e after parallel register's 1be31a64e8446fc1b06c5fd576c9b59aea17565e; stable Academy issuer blob eb097c317c027fab2540abb1ce5960901e6f6bfe, academy_free only. Preserve earlier v2 observation as historical. |
| Public probe | At 01:48:46–58 EST gateway /api/health timeout; /api/ready 503 Envoy upstream connection timeout. Earlier independent 503 observations and earlier 00:44 200/200 in parallel record remain distinct. Current origin status/served SHA not established. |
| Coolify | Existing browser session found no matching open tabs. Direct panel navigation timed out after 10 seconds, blank tab; CLI panel timeout. Authorized resource identity still unavailable. No login or creation. |

## Executable delta

Before changing anything, the existing 43/43 tests were independently re-executed
using Node v24.24.0. The optional context cross-check addresses limitations of
a single internally coherent but stale receipt register:

- current exact main/ref/tree, candidate/ref/tree, and V1 source ref cross-check;
- exact named Academy CI workflow, push event, main branch, successful run ID,
  exact head and completed timestamp from separately supplied context;
- actual running V1 and Academy SHA, Academy digest, paid issuer qualification;
- separately observed TLS, confirmed origin, health/ready status and exact SHA,
  full guest matrix, probe/CI/deploy chronology and proposed 24-hour freshness;
- independently supplied pre-release auto-deployment controls, invalid/future
  receipt timestamps relative to the observation anchor and propagated P0 dependencies.

Both original CLI and optional context mode are supported. Context files are
bounded by the same 1 MiB parser, and errors never echo arbitrary input.
The snapshot is not a trusted live feed and remains unauthenticated; a human
must validate source evidence, observation freshness, receipt authenticity and
authorization. The 24-hour threshold is a proposed conservative audit rule,
not Matt's approved release SLA. Context mode does not replace the original
pre-/post-deployment chronology or separate approvals, nor certify a release.

```sh
node --test tests/p0-evidence-register.test.mjs
node scripts/verify-p0-evidence.mjs docs/P0_EVIDENCE_REGISTER_2026-12-17.json docs/P0_INDEPENDENT_OBSERVATION_2026-12-17.json
```

**71/71 passed** (43 existing + 28 new, zero fail/skip). The second command
returns exit 2, NO_GO, 0/4 structurally complete, actual_live_certified=false.
The earlier v2 register's V1 SHA drift is detected explicitly. No test
against production data, auth fixtures, backup, payment or deployment occurred.
Tests with fabricated fixtures only evaluate structure and do not close P0s.

## Owner-only action and stop order

1. Coolify operator: existing authorized inventory by domain and repository,
   current image, immutable release/rollback identity, proxy and both deploy
   flags. No duplicate, login with new credentials, or unapproved recovery.
2. GitHub runner/registry operator: isolate the PostgreSQL service image
   authentication failure. No rerun of main while deployment flags unknown;
   separately reviewed non-deploy validation and explicit approval required.
3. DBA / Matt: real production backup and isolated recovery, ACL, integrity,
   numeric approved RPO/RTO, private evidence; not synthetic CI.
4. V1 / Matt: real SSO qualified source, authoritative paid lifecycle and
   product/staff/content policies without purchase; do not issue paid claims.
5. Release owner: exact successful main CI and actual candidate reconciliation,
   review all gate receipts, actual external SHA, 44/44 guest quality and
   authorized authenticated acceptance; no merge/deploy authorization here.

Decision: NO-GO for 100% LIVE certification, no change to production.
