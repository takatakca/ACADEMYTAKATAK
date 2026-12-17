# Academy release trigger guard / post-squash reconciliation — 2026-12-17 EST

Verdict source candidate: targeted local tests PASS; previous stacked candidate #11 CI PASS; main exact push CI FAIL (infrastructure before checkout). Production NO-GO, P0 0/4; no permission to merge, deploy, run bootstrap, reset, delete, email, buy, or modify credentials, repository settings or production.

## Read-only evidence
| Ref | Full SHA | Evidence |
|---|---|---|
| main | ec3bf67e610e2247ca976d14d721c26050f980d8 | PR #8 squash merged by another actor 2026-12-16 15:57:35 EST; main protected=false |
| #8 closed/merged | a8bbc2a85c77406494657d88144dca604cc709a9 | CI 48999708881 success; 61 tests historically verified |
| #9 draft | e0d2568e0598c90a190faec84858e1e95624a298 | CI 49469607739 success, 79 tests |
| #10 draft | 8bf99dbdf8111dba54c6419318df8fceac1f185e | CI 49470088853 success, 92 tests |
| #11 draft | 48eaa2f145942b49ced03f27ffb1092956302fe6 | CI 49720650895 success, 112 tests, 4 synthetic restore profiles |
| P0 evidence branch | d3b9fb133281b1a04bdb731ffd63ee9ab10255c5 | protocol and register unchanged; historical main SHA superseded by this observation |

GitHub recursive tree inventories were not truncated. main and #8 have the same 149 blobs by path, SHA and mode: zero actual differences. Squash merge creates divergent ancestry (3 ahead/1 behind for #8; #9 18/1, #10 20/1, #11 25/1); raw compare from common ancestor includes already-delivered #8 files. Actual tree comparison vs main: #9 39 changed paths (24 modified,15 added), #10 55 (37 modified,18 added), #11 78 (56 modified,22 added), P0 evidence branch 80 (56 modified,24 added), none deleted. #9 still targets #8's retained branch; #10 targets #9, #11 targets #10. All open drafts mergeable against their own current bases; not a direct main merge test. Preserve ancestry, do not rebase/rewrite/retarget/merge without review and explicit authorization.

## New main CI blocker
[49903099498 / 153795371283](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903099498/job/153795371283) exact main push: Set up job success; Initialize containers failure before checkout; docker pull postgres:16-alpine failed on three attempts, daemon authentication required - incorrect username or password. Tests, typecheck, lint, build and HTTP verification skipped. No source regression proved and no exact main green run. GitHub Actions/registry owner must diagnose runner image/registry authentication configuration (no credentials in notes/chat), verify approved source for official PostgreSQL service, and coordinate retry only with Matt after both automatic deployment flags explicitly confirmed OFF. Do not circumvent registry authentication or rerun main now. [49903185925](https://github.com/takatakca/ACADEMYTAKATAK/actions/runs/49903185925) deploy job skipped; not evidence of flag OFF or of other channels.

## Candidate guard (code-only commit 4b1d3171067c580fe2d22261168528572064f092)
Actual main and #11 deployment workflow contents identical. Existing job checks success, head_branch main and opt-in but not source event. A manual workflow_dispatch CI for main could satisfy it if opt-in true and head still current. The candidate strictly checks action completed, CI event push, completed job status, successful conclusion, branch main, current repository and opt-in. Preflight additionally validates the GitHub event envelope, exact canonical 40-hex SHA, same repository and workflow name before configuration checks and any Coolify contact. Existing latest-main SHA check, protected production environment and actual deployment/readiness checks unchanged. No new credential/registry setting, provisioning, deploy call, or runtime parameter.

Local Node 24.24.0 / jq 1.7 tests executed actual extracted initial Bash preflight against synthetic event inputs (no network, fake repo/sha only). 23/23 tests passed: job expression and ordering, positive push, manual/PR/schedule/null event, incomplete/failing/cancelled/skipped, wrong branch/repo/workflow, missing/mismatched/noncanonical SHA, wrong action/event envelope and missing payload. Test harness initially used /dev/stdin, unsupported by local process pipe; corrected to jq stdin '-' and positive test passed. YAML parsed, all three Bash blocks bash -n PASS, git diff --check PASS. Real GitHub event payload and full CI not executed; no claim of production guard active. Remaining flag and release-freeze requirements still apply. CI itself should run before any authorized integration, with production opt-in off. Source commit is separate from documentation to reduce overlap; review small diff independently without touching existing draft stack.

## Public availability / operator blockers
| URL | 01:47:06 EST | 01:49:22 EST |
|---|---|---|
| https://academy.takatak.ca/ | 503, TLS verify=0, no title/SHA | 503; upstream connection timeout, no title/SHA |
| https://academy.takatak.ca/api/health | 503, TLS verify=0, no SHA | 503; upstream connection timeout, no SHA |
| https://academy.takatak.ca/api/ready | 503, TLS verify=0, no SHA | 503; upstream connection timeout, no SHA |
| https://coolify.takatak.ca/ | curl 28 HTTP 000 (01:47:02), connection timeout | curl 28 HTTP 000 (01:49:31), no bytes |

No authenticated inventory, no login, no redirect, no production writes. Client GETs show upstream response error, not root cause for container/proxy/DB. Historical Dec 16 07:40–07:42 EST 3/3 HTTP200, 35/44 quality and SHA absent; today's guest matrix not run due core 503 (0 measured, not 0/44 failed).

| P0 | Owner | Next precise action |
|---|---|---|
| Coolify identity and availability | Authorized Coolify/host operator | Read existing Academy project/app resource matching domain and repo; inspect exact running deployment/image/health, proxy route and timestamps, sanitized logs. Identify failure and compare immutable SHA; no duplicate or restart. |
| Real DB backup restore | DBA, Matt authorizing | Establish existing protected artifact/time/digest/retention and RPO/RTO; approve isolated restore, validate snapshot integrity/ACL separately from synthetic CI. |
| V1 SSO/claim authority | V1 owner and Matt | Verify deployed V1 bridge, approved synthetic accounts, authoritative grants/revocation and scopes; previous V1 code free-only. No real purchase or account creation. |
| Controlled publication | Matt + GitHub Actions owner + operator | Verify flag OFF for native and GitHub; correct registry/runner access, review exact guard and stack targets, authorized exact-main CI and deployment only separately after all gates. |

No current P0 receipt was filled from inferred metadata. Review the existing Dec16 register/closure protocol at d3b9fb133281b1a04bdb731ffd63ee9ab10255c5. No secrets, live DB rows, payments, external sending or changes to other branches.
