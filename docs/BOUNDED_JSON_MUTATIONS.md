# Academy JSON mutation limits — candidate qualification (2026-12-15)

Scope: public GitHub source only; no production requests or credentials used. Independent review from PR #9 head e0d2568e0598c90a190faec84858e1e95624a298. A second successor was concurrently implementing an isolated recovery drill; this work does not overwrite its branch. 

| Operation | Existing byte ceiling |
|---|---:|
| Progress POST | 1024 |
| Exams POST | 4096 |
| Workbook POST | 6000 |
| Workbook DELETE | 512 |
| Bulk workbook DELETE | 200 |
| Awards POST | 1024 |
| Awards revoke POST | 1500 |
| Instructor exam draft POST | 110000 |
| Instructor exam publish POST | 1024 |
| Instructor lesson draft POST | 35000 |
| Instructor lesson publish POST | 1024 |
| Portfolio revision POST | 26000 |
| Portfolio review POST | 14000 |
| Portfolio share POST | 1024 |

The bytes actually read, including chunked input and non-ASCII text, are authoritative. The existing declared-length early guards remain; malformed declared lengths fail closed and the final UTF-8 decoder rejects malformed sequences. Oversize streamed requests use the route's existing 413 error response. Existing JSON parsing/business validation remains after the bounded reader. Exact application/json media type with optional parameters is accepted; prefix lookalikes are rejected.

Qualification: 13 focused tests passed with Node 24 (including all 16 API route files in this checkout); syntax checking after type stripping passed 17 files, and git diff --check passed. This is not full framework typechecking, authenticated HTTP staging, or load testing. The byte ceilings were already used on declared Content-Length; previously undeclared bodies could be evaluated differently by UTF-16 character counts. Review maximum-sized legitimate bilingual editorial submissions in staging; do not increase caps without an explicit bounded payload contract. Proxy idle/body timeouts, total concurrent request memory and rate limiting remain separate deployment controls. A stream can deliver a large chunk before application code checks it; validate reverse-proxy and runtime limits before commercial activation.

Acceptance: exact-head full CI; representative valid authenticated synthetic writes, error codes 400/413/415 and no persistence on rejection; guest and cross-origin denials unchanged; test body caps in both UTF-8 and streamed transport. No production traffic beyond read-only diagnostics by existing workflow. No merges, deployment, migration, payment, external message or secret handling.
