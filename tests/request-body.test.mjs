import assert from "node:assert/strict";
import {test} from "node:test";
import {readdirSync, readFileSync} from "node:fs";
import {BodyTooLargeError, isJsonMediaType, readBoundedUtf8Body} from "../src/lib/request-body.ts";

const encoder = new TextEncoder();
function streaming(chunks, headers = {}, highWaterMark = 0) {
  let index = 0;
  let cancelled = false;
  const body = new ReadableStream({
    pull(controller) {
      if (index === chunks.length) controller.close();
      else controller.enqueue(chunks[index++]);
    },
    cancel() { cancelled = true; },
  }, {highWaterMark});
  const request = new Request("http://localhost/api/test", {
    method:"POST", body, duplex:"half", headers,
  });
  return {request, wasCancelled: () => cancelled, chunksRead: () => index};
}

test("exact JSON media type accepts case and parameters; rejects prefix impostors", () => {
  for (const type of ["application/json", "Application/JSON; charset=UTF-8", " application/json "]) {
    assert.equal(isJsonMediaType(type), true);
  }
  for (const type of [null, "", "application/jsonx", "application/json-patch+json", "text/plain", "application/json, text/html"]) {
    assert.equal(isJsonMediaType(type), false);
  }
});

test("ASCII body at exact byte limit succeeds", async () => {
  const payload = '{"ok":true}';
  const request = new Request("http://localhost", {method:"POST", body:payload});
  assert.equal(await readBoundedUtf8Body(request, encoder.encode(payload).length), payload);
  assert.equal(request.body.locked, false);
});

test("missing Content-Length is safe; cancel stream immediately on oversized chunk", async () => {
  const x = streaming([encoder.encode("ab"), encoder.encode("cd"), encoder.encode("ef")]);
  await assert.rejects(readBoundedUtf8Body(x.request,3), BodyTooLargeError);
  assert.equal(x.wasCancelled(),true);
  assert.equal(x.chunksRead(),2);
  assert.equal(x.request.body.locked,false);
});

test("declared oversize rejects without reading any chunks", async () => {
  const x = streaming([encoder.encode("ab")], {"content-length":"999999"});
  await assert.rejects(readBoundedUtf8Body(x.request,4), BodyTooLargeError);
  assert.equal(x.chunksRead(),0);
  assert.equal(x.wasCancelled(),true);
});

test("dishonest smaller Content-Length does not bypass measured cap", async () => {
  const x = streaming([encoder.encode("abcd"),encoder.encode("x")], {"content-length":"1"});
  await assert.rejects(readBoundedUtf8Body(x.request,4), BodyTooLargeError);
});

test("malformed length is rejected rather than turned into zero", async () => {
  for (const length of ["-1","1e3","1, 2","NaN","1.0"]) {
    const x = streaming([encoder.encode("a")], {"content-length":length});
    await assert.rejects(readBoundedUtf8Body(x.request,4), /invalid_content_length/);
    assert.equal(x.wasCancelled(),true);
  }
});

test("French and emoji survive UTF-8 code points split across chunks", async () => {
  const expected = '{"text":"Québec 🧪"}';
  const bytes = encoder.encode(expected);
  const x = streaming(Array.from(bytes, (v) => Uint8Array.of(v)));
  assert.equal(await readBoundedUtf8Body(x.request,bytes.length), expected);
});

test("Unicode size is bytes, not code units, even without a length header", async () => {
  const x = streaming([encoder.encode("ééé")]);
  await assert.rejects(readBoundedUtf8Body(x.request,5), BodyTooLargeError);
});

test("invalid or incomplete UTF-8 cannot be silently replaced", async () => {
  for (const bytes of [Uint8Array.of(0xff),Uint8Array.of(0xe2,0x82)]) {
    const x = streaming([bytes]);
    await assert.rejects(readBoundedUtf8Body(x.request,8), TypeError);
    assert.equal(x.request.body.locked,false);
  }
});

test("stream failure propagates and releases its reader", async () => {
  const request = new Request("http://localhost", {method:"POST",duplex:"half",
    body:new ReadableStream({pull(controller) { controller.error(new Error("disconnect")); }})});
  await assert.rejects(readBoundedUtf8Body(request,8), /disconnect/);
  assert.equal(request.body.locked,false);
});

test("empty body remains empty for existing JSON parse rejection", async () => {
  const request = new Request("http://localhost", {method:"POST"});
  assert.equal(await readBoundedUtf8Body(request,8),"");
});

test("invalid internal limits fail closed", async () => {
  for (const cap of [0,-1,NaN,Infinity,2.5]) {
    const request = new Request("http://localhost", {method:"POST"});
    await assert.rejects(readBoundedUtf8Body(request,cap),/invalid_body_limit/);
  }
});

test("all 14 JSON write handlers use bounded streaming; no raw request.text/json in Academy API", () => {
  const root = new URL("../src/app/api/",import.meta.url);
  const files = readdirSync(root,{recursive:true}).filter(x => x.endsWith("route.ts"));
  let count=0;
  for (const file of files) {
    const source=readFileSync(new URL(file,root),"utf8");
    assert.doesNotMatch(source,/request\.(?:text|json|arrayBuffer)\s*\(/,file);
    const calls=[...source.matchAll(/readBoundedUtf8Body\(request,(\d+)\)/g)];
    const media=source.match(/isJsonMediaType\(request\.headers\.get\("content-type"\)\)/g) || [];
    assert.equal(calls.length,media.length,file);
    count += calls.length;
    for (const [,cap] of calls) assert.ok(Number(cap)>0 && Number(cap)<=110000,file);
  }
  assert.equal(count,14);
});


// Exact per-route caps protect against accidentally increasing a route's limit.
const expectedCaps = {
  "account/workbooks":[200], "awards":[1024], "exams":[4096],
  "instructor/awards/revoke":[1500], "instructor/exams":[110000],
  "instructor/exams/publish":[1024], "instructor/lessons":[35000],
  "instructor/lessons/publish":[1024], "portfolio":[26000],
  "portfolio/review":[14000], "portfolio/share":[1024], "progress":[1024],
  "workbook":[6000,512]
};
for (const [route,caps] of Object.entries(expectedCaps)) {
  test(route+" preserves per-handler byte limits and error mapping", () => {
    const source = readFileSync(new URL("../src/app/api/"+route+"/route.ts",import.meta.url),"utf8");
    const actual = [...source.matchAll(/readBoundedUtf8Body\(request,\s*(\d+)\)/g)].map(m=>Number(m[1]));
    assert.deepEqual(actual,caps);
    assert.equal((source.match(/instanceof BodyTooLargeError/g)||[]).length,caps.length);
    assert.doesNotMatch(source,/request\.formData\s*\(/);
    assert.doesNotMatch(source,/catch\s*\(error\)\s*\{[^}]*return error\(/,
      "catch variable must not shadow a callable error-response helper");
  });
}

test("oversize stream rejection does not await remote cancellation", async () => {
  const request = new Request("http://localhost",{method:"POST",duplex:"half",
    body:new ReadableStream({pull(c){c.enqueue(encoder.encode("too much"));},cancel(){return new Promise(()=>{});}},{highWaterMark:0})});
  await assert.rejects(readBoundedUtf8Body(request,1),BodyTooLargeError);
  assert.equal(request.body.locked,false);
});

test("huge declared length rejects before pulling a body", async () => {
  const x=streaming([encoder.encode("a")],{"content-length":"9".repeat(100)});
  await assert.rejects(readBoundedUtf8Body(x.request,4),BodyTooLargeError);
  assert.equal(x.chunksRead(),0);
  assert.equal(x.wasCancelled(),true);
});
