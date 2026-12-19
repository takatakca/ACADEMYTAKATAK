import test from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {activeGeneration, configuredGeneration} from "../src/lib/share-generation";

const id = randomUUID();
const enabled = {ACADEMY_LABS_ENABLED:"true", ACADEMY_LAB_SHARING_ENABLED:"true", ACADEMY_LAB_SHARE_GENERATION:id};
test("sharing requires both explicit flags and a deployment generation",()=>{
  assert.equal(activeGeneration(enabled),id);
  for (const name of Object.keys(enabled)) {
    for (const x of [undefined, "", "false", "1", "True"]) assert.equal(activeGeneration({...enabled,[name]:x}),null);
  }
});
test("reject malformed, unsupported and ambiguous generation identifiers",()=>{
  for (const x of [null, {}, [id], id+"\n", " "+id, "00000000-0000-0000-0000-000000000000",
    "A0000000-0000-4000-8000-000000000000","00000000-0000-4000-7000-000000000000",id.slice(0,14)+"5"+id.slice(15)])
    assert.equal(configuredGeneration(x),null);
});
