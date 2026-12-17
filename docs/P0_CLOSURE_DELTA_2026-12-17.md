# Academy P0 closure delta — 2026-12-17 (EST)

### Parallel handoff reconciliation — after initial evidence commit

Google Drive revision guard detected a concurrent append without overwriting. Read [the parallel release-trigger report](https://github.com/takatakca/ACADEMYTAKATAK/blob/c092692fb1170499c7a023d8763e1f95112ecf0b/docs/RELEASE_TRIGGER_RECONCILIATION_2026-12-17.md) and actual [candidate workflow](https://github.com/takatakca/ACADEMYTAKATAK/blob/c092692fb1170499c7a023d8763e1f95112ecf0b/.github/workflows/deploy-coolify.yml). Branch `fleet/academy-release-trigger-20261217` code SHA `4b1d3171067c580fe2d22261168528572064f092`, docs/head `c092692fb1170499c7a023d8763e1f95112ecf0b`: candidate requires same-repository, successful completed `push` CI on main, exact SHA and existing opt-in before deployment. It is **not on main**; 23 local tests reported by parallel pass, not independently rerun here, no full CI/deployment proof. Independent exact tree comparison is consistent (#8 equals main; #9+/branches remain divergent). Do not duplicate, merge or retarget this work; release owner reviews guard alongside stack before approved integration. Parallel public probes reported core 503 at 01:47:06/01:49:22 EST, panel curl 28/HTTP000 at 01:47:02/01:49:31 EST, consistent with our later probes. The public evidence and registered gates remain NO-GO. Main retry remains prohibited absent verified deployment flags and exact authorization.


**Release decision: NO-GO.** This is a delta to [C1–C5, DB1–DB6, S/R and PUB0–PUB6](P0_CLOSURE_EVIDENCE_2026-12-16.md). The previous protocol remains valid except where the observed baseline changed below. Nothing in this record authorizes a production operation, merge, deployment, credential entry, visibility change, purchase, reset, logout or notification. Do not duplicate the existing Coolify resource.

## 1. Reconciliation of parallel work

| Item | 16 December checkpoint | 17 December observation |
|---|---|---|
| main | a1c6193ff83abfd19449bcb65f7c310af73b3d5d | ec3bf67e610e2247ca976d14d721c26050f980d8 |
| PR #8 | Open, a8bbc2a85c77406494657d88144dca604cc709a9 | Closed/merged 2026-12-16 15:57:35 EST by another intervention; exact new main commit |
| PR #8 tree / main tree | Not yet merged | **Identical tree** 5b9b0838c2a352aea415e448920384b538fe2a66 (read both Git commit objects, not inferred from messages) |
| PR #9 | e0d2568e0598c90a190faec84858e1e95624a298, CI 49469607739 | Unchanged, draft, 79/79; base still codex/academy-finalisation-20261210 |
| PR #10 | 8bf99dbdf8111dba54c6419318df8fceac1f185e, CI 49470088853 | Unchanged, draft, 92/92; base #9 branch |
| PR #11 | 48eaa2f145942b49ced03f27ffb1092956302fe6, CI 49720650895 | Unchanged, draft, 112/112; base #10 branch |
| Main push CI | No exact run | **Failure** 49903099498 job 153795371283 (Initialize containers), exact new main |
| Deploy workflow | Last older job skipped | 49903185925 job 153795693500 skipped, not deployment proof |
| Branch rules | protected=false, rulesets=[] | Same |
| V1 | 0521077a5609643780cc02f507a2da94230adfab | 1be31a64e8446fc1b06c5fd576c9b59aea17565e; issuer blob identical eb097c317c027fab2540abb1ce5960901e6f6bfe, academy_free only |

#8 was squash-merged (single parent old main), so the graph is divergent even though its file tree is identical. Do not repeat #8 merge or delete its branch while #9 depends on it. The full #11 tree is 5e0327d91b898a4559e54154720b8ad3f9304c8c; it is NOT the main tree. Existing green CI logs were re-read, with 0 failed/skipped on #9/#10/#11 and four synthetic restores per job. #11 run checked integration SHA 4537c1a5a1527baaed9eaa2ceb711e03e9411b57, not eventual release main. Main has not incorporated the remaining stacks or qualified their code. An approved future retarget must be evaluated against actual main, compare the incremental diff with previous #9-vs-#8 diff, then check each stack base and run new CI after any changed integration ref. Do not retarget, mark ready, rebase, merge or deploy here.

## 2. Main CI incident (new P0 prerequisite)

[Run 49903099498](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498/job/153795371283) at 15:57 EST: Docker service initialization, image postgres:16-alpine, three pull attempts. All fail “authentication required - incorrect username or password”; zero test steps executed. This is observed container registry/auth failure, not an observed Academy test failure; the exact root credential/network/runner cause is not established. [Deploy 49903185925](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903185925) skipped.

| Owner | Next action | Stop |
|---|---|---|
| GitHub Actions/runner administrator | Verify service image and registry authorization on a disposable runner with no deployment authority; inspect runner/registry configuration through authorized console, redact credentials. Confirm whether isolated pull of postgres:16-alpine succeeds; resolve credential/mirror failure, not inferred code bug. | No credential access, no secret publication, no insecure bypass or unapproved config change. |
| Release owner | Verify native Coolify push auto-deploy is OFF and GitHub ACADEMY_AUTODEPLOY_ENABLED is OFF; protect production environment and review rules. | Don't rerun failed main jobs or dispatch workflows before explicit authorization; a successful main CI may invoke deployment. |
| Release owner + reviewer | After controls and separate approval, qualify exact main push CI. If candidate stack is approved, verify actual release SHA/CI again after integration. | PR CI, workflow_dispatch-only, skipped job or outdated SHA is not exact-main push proof. |
| Coolify operator | Existing resource inventory first, not bootstrap plan/apply. | Bootstrap PLAN gate still fails because exact main push run is not successful. |

## 3. Public and Coolify evidence

| EST window | Route | Observation |
|---|---|---|
| 00:44:42–48 | /, /api/health, /api/ready | 3/3 HTTP200, TLS verify=0; home title correct; service running, ready:true, bridges configured; **commit absent** in Health and Ready, no-store |
| 01:47:46 onward | https://coolify.takatak.ca/ | Public GET timed out after 12.002s, curl exit28, HTTP000, zero body bytes; TLS verify result 0 on this attempt. Browser extension connected, no existing matching tab; history lookup timed out; known panel direct navigation timed out (10s); no matching tab returned. No authenticated operator inventory, no login attempted. |
| 01:48:12–17 | /, /api/health, /api/ready, /programs | 4/4 HTTP503 via current network path |
| 01:48:28–41 | /api/health, /api/ready separately | 2/2 HTTP503; server envoy; response upstream connect error or disconnect/reset before headers, connection timeout. No SHA. |

Distinguish successful earlier observation from latest 503; network intermediary or actual origin failure is not resolved. This is not a proof of nationwide/persistent outage, nor a LIVE certificate. Do not extrapolate yesterday's 35/44 guest result into today: full guest matrix not rerun on this pass; later public subset failed. Operator should verify route/proxy/health/container and compare independent network probe; if reachable prove existing control-plane resource. No duplicate, repair or reroute authorized.

## 4. Autonomous work: offline gate checker and v2 receipt register

The [v2 register](P0_EVIDENCE_REGISTER_2026-12-17.json) preserves observed source/CI/public state separately from unfilled operator receipts. It replaces no historical v1 register. Null means missing/unapproved, not a negative result for a test never run. Evidence references use opaque **EVID-...** IDs linked privately; no credentials, production DB records, identities, tokens, private infrastructure UUIDs or live payment details in this public repository. Dates are UTC ISO 8601 with millisecond precision; preserve supporting EST notes in the private journal. SHA/digest fields must be exact.

Commands (Node built-ins only; offline, no dependencies/credentials/network; run from repository root):
```sh
node --test tests/p0-evidence-register.test.mjs
node scripts/verify-p0-evidence.mjs docs/P0_EVIDENCE_REGISTER_2026-12-17.json
```

| Exit | Meaning |
|---:|---|
| 0 | STRUCTURE_COMPLETE_REVIEW_REQUIRED; actual_live_certified remains false. Independent operator must authenticate artifact references, chronology, scope, freshness and attest actual proof. |
| 2 | NO_GO: at least one required check missing or invalid. |
| 3 | Invalid/missing/oversized JSON input; no raw input echoed. |

Local execution Node 24.24.0: 43/43 unit and CLI tests passed, zero failures/skips. Current register returns exit 2, NO_GO, 0/4 structurally complete, actual_live_certified=false. Tests include wrong project/schema, short SHA, zero digest, ambiguous Coolify target, missing rollback, same restore source/target, synthetic DB, checksum mismatch, RPO/RTO and duration contradictions, ACL failure, synthetic/free-only V1, missing source/policies, staff scope, same approval, unsafe auto-deploy, PR CI, fail/mismatched main push, wrong approved candidate tree, wrong target, mismatched SSO image, HTTP200 without SHA, TLS, quality, auth and chronology. This is a new offline operator tool on the separate evidence branch, not application code and not included in existing PR CI. The script cannot authenticate operator attestations or externally verify receipts; even a fully populated fictitious fixture never yields a LIVE certificate.

## 5. Handoff / owner order

| Priority | Owner | Evidence to obtain next |
|---|---|---|
| P0-1 | Coolify operator | Open existing authorized session when available, identify exact domain/repo resource and running image; investigate 503 path with read-only resource/container/proxy evidence. No duplicate. |
| P0-2 | DBA + owner | Actual approved backup artifact, encrypted retention, digest repeat, separate isolated target and restored integrity/ACL, approved RPO/RTO. Four synthetic profiles are not production. |
| P0-3 | V1 owner + product owner | Real SSO, two approved synthetic identities, authoritative paid grants/refunds/revocation and scope policies. Code still free-only; no real purchase. |
| P0-4a | CI runner admin + release owner | Pull/auth incident, premerge guards, exact approved main CI without accidental deployment, note PR8 already merged, #9/#10/#11 still draft. |
| P0-4b | Release owner + Coolify operator | After all actual receipts, specific release approvals, actual SHA/image, repeat Health+Ready exact SHA and full guest/auth verification. |

This pass did not modify main, PR source heads/bases/draft flags, production, V1, infrastructure or CI definitions; no workflow runs triggered. No email, purchase/payment, reset, logout, account addition, credential/code input, production data deletion, merge or deployment. Previous evidence branch is advanced by expected-head fast-forward only. No live certification.
