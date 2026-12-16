// Built browser assets only. Static repository source and server image remain separate distribution boundaries.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readdirSync,readFileSync} from "node:fs";
import {join} from "node:path";
const require=createRequire(import.meta.url);
const {courses}=require("../src/lib/catalog.ts");
const {getExamKey}=require("../src/lib/exams.ts");
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);}
const chunks=files(".next/static").filter(p=>/\.(?:js|map)$/.test(p));
assert.ok(chunks.length>0,"build browser assets before scanning");
const bodies=chunks.map(p=>readFileSync(p,"utf8"));
const restricted=courses.flatMap(c=>c.lessons.filter(l=>c.access!=="free"&&l.access!=="free").map(l=>({course:c.slug,id:l.slug,samples:[...l.content,l.activity]})));
const keys=courses.flatMap(c=>(getExamKey(c.slug)||[]).map(q=>({course:c.slug,id:q.id,sample:q.explanation})));
const appears=sample=>bodies.some(body=>[sample,JSON.stringify(sample).slice(1,-1)].some(v=>body.includes(v)));
const leaks=restricted.filter(l=>l.samples.some(appears)).map(({course,id})=>course+"/"+id);
const exposedKeys=keys.filter(k=>appears(k.sample)).map(({course,id})=>course+"/"+id);
assert.ok(restricted.length>0&&keys.length>0);
assert.deepEqual(leaks,[],"restricted lesson literal found in public browser chunk");
assert.deepEqual(exposedKeys,[],"practice explanation literal found in public browser chunk");
console.log("ACADEMY_STATIC_CONTENT_PASS "+JSON.stringify({courses:courses.length,lessons:courses.reduce((n,c)=>n+c.lessons.length,0),restrictedLessons:restricted.length,restrictedSamples:restricted.reduce((n,l)=>n+l.samples.length,0),practiceExplanations:keys.length,staticJsAndMapFiles:chunks.length,leaks:0}));
