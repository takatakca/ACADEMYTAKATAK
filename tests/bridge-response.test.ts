import assert from "node:assert/strict";
import test from "node:test";
import { createServer } from "node:http";
import { once } from "node:events";
import { MAX_EXCHANGE_BYTES, MAX_SESSION_TOKEN_LENGTH, parseExchangeIdentity, readExchangeIdentity, requestExchangeIdentity } from "../src/lib/bridge-response";

const now = Math.floor(Date.now() / 1000);
const session = { masterIdentityId:"synthetic-learner", displayName:"Élève", entitlements:["academy_free"], productCode:"academy", expiresAt:new Date((now+300)*1000).toISOString() };
const payload = {ok:true,session};
const json = (data: unknown, init?: ResponseInit) => new Response(JSON.stringify(data), {headers:{"content-type":"application/json; charset=utf-8"}, ...init});

test("exchange projects only documented Academy identity fields", () => {
  assert.deepEqual(parseExchangeIdentity({...payload, session:{...session, email:"not-exported@example.invalid"}},now),
    {sub:session.masterIdentityId,name:session.displayName,entitlements:session.entitlements,exp:now+300});
});

test("exchange rejects incompatible, malformed or expired identities", () => {
  for (const change of [
    {productCode:"other"}, {masterIdentityId:""}, {masterIdentityId:"a".repeat(151)},
    {displayName:"x".repeat(151)}, {entitlements:["x".repeat(101)]},
    {entitlements:Array(201).fill("academy_free")}, {entitlements:[5]},
    {expiresAt:"invalid"}, {expiresAt:new Date(now*1000).toISOString()},
    {expiresAt:new Date((now+3601)*1000).toISOString()}
  ]) assert.throws(()=>parseExchangeIdentity({...payload,session:{...session,...change}},now));
  for (const value of [null,[],{}, {ok:false,session}, {ok:true,session:[]}])
    assert.throws(()=>parseExchangeIdentity(value,now));
});

test("exchange rejects identities too large for a session cookie, including multibyte text", () => {
  for (const entitlements of [Array(50).fill("x".repeat(100)),Array(20).fill("é".repeat(100))])
    assert.throws(()=>parseExchangeIdentity({...payload,session:{...session,entitlements}},now));
  const valid=parseExchangeIdentity(payload,now);
  assert.ok(Buffer.from(JSON.stringify(valid)).toString("base64url").length + 44 <= MAX_SESSION_TOKEN_LENGTH);
});

test("exchange requires a successful non-redirected JSON response", async () => {
  assert.equal((await readExchangeIdentity(json(payload))).sub,session.masterIdentityId);
  for (const response of [
    json(payload,{status:302,headers:{location:"https://example.invalid", "content-type":"application/json"}}),
    json(payload,{status:403}),
    new Response(JSON.stringify(payload),{headers:{"content-type":"text/html"}}),
    new Response("{broken",{headers:{"content-type":"application/json"}}),
    new Response(null,{status:204,headers:{"content-type":"application/json"}})
  ]) await assert.rejects(readExchangeIdentity(response));
  const redirected=json(payload);
  Object.defineProperty(redirected,"redirected",{value:true});
  await assert.rejects(readExchangeIdentity(redirected));
});

test("exchange enforces declared and streamed response limits before parsing", async () => {
  await assert.rejects(readExchangeIdentity(json(payload,{headers:{
    "content-type":"application/json","content-length":String(MAX_EXCHANGE_BYTES+1)
  }})));
  const stream=new ReadableStream<Uint8Array>({start(controller){
    controller.enqueue(new Uint8Array(MAX_EXCHANGE_BYTES));
    controller.enqueue(new Uint8Array(1));
    controller.close();
  }});
  await assert.rejects(readExchangeIdentity(new Response(stream,{headers:{"content-type":"application/json"}})));
});

test("exchange transport forbids redirects and caching and carries a bounded timeout", async () => {
  let calls=0;
  const mock: typeof fetch = async (input,init) => {
    calls++;
    assert.equal(String(input),"https://v1.example.invalid/exchange");
    assert.equal(init?.redirect,"error");
    assert.equal(init?.cache,"no-store");
    assert.equal(init?.method,"POST");
    assert.ok(init?.signal instanceof AbortSignal);
    assert.equal(new Headers(init?.headers).get("authorization"),"Bearer synthetic-only");
    assert.deepEqual(JSON.parse(String(init?.body)),{code:"synthetic-code"});
    return json(payload);
  };
  assert.equal((await requestExchangeIdentity(new URL("https://v1.example.invalid/exchange"),"synthetic-only","synthetic-code",mock)).sub,session.masterIdentityId);
  assert.equal(calls,1);
});

test("same-origin 307 exchange redirect never contacts its destination", async () => {
  let destinationCalls=0;
  const server=createServer((request,response)=>{
    request.resume();
    if(request.url==="/exchange"){
      response.writeHead(307,{Location:"/redirected"});
      response.end();
    }else{
      destinationCalls++;
      response.writeHead(200,{"content-type":"application/json"});
      response.end(JSON.stringify(payload));
    }
  });
  try{
    server.listen(0,"127.0.0.1");
    await once(server,"listening");
    const address=server.address();
    if(!address || typeof address==="string") throw new Error("local server address unavailable");
    await assert.rejects(requestExchangeIdentity(new URL("http://127.0.0.1:"+address.port+"/exchange"),"synthetic-only","synthetic-code"));
    assert.equal(destinationCalls,0);
  }finally{
    server.closeAllConnections();
    await new Promise<void>((resolve,reject)=>server.close(err=>err?reject(err):resolve()));
  }
});
