import test from "node:test";
import assert from "node:assert/strict";
import {withoutPortfolioLinks} from "../scripts/portfolio-recovery-list.mjs";

const rows=[
 "; header",
 "225; 1259 16836 TABLE public academy_lab_revision owner",
 "226; 1259 16852 TABLE public academy_lab_share owner",
 "3824; 0 0 ACL public TABLE academy_lab_share owner",
 "3811; 0 16836 TABLE DATA public academy_lab_revision owner",
 "3812; 0 16852 TABLE DATA public academy_lab_share owner",
 "3657; 2606 16861 FK CONSTRAINT public academy_lab_share fk owner",
 "3813; 0 16855 TABLE DATA public academy_lab_share_history owner",
 ""];
const raw=rows.join("\n");
test("only comment out the exact share data line and preserve schema, grants, reviews and similarly named tables",()=>{
 const filtered=withoutPortfolioLinks(raw);
 assert.equal(filtered,raw.replace(rows[5],";"+rows[5]));
 assert.throws(()=>withoutPortfolioLinks(filtered));
});
for (const [label,changed] of [
 ["missing revision data",raw.replace(rows[4],"")],
 ["no share table",raw.replace(rows[2],"")],
 ["ambiguous second schema",raw+rows[5].replace("public","archive")],
 ["duplicate entry",raw+rows[5]],
 ["mismatched OID",raw.replace("0 16852","0 16853")],
 ["shared dump ID",raw.replace("3812;","3811;")],
 ["unsupported quoting",raw.replaceAll("academy_lab_share",'"academy_lab_share"')],
 ["invalid bytes",raw+"\0"]
])test("reject "+label,()=>assert.throws(()=>withoutPortfolioLinks(changed)));
