import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {spawnSync} from "node:child_process";

// Read the actual candidate workflow and execute only its initial fail-closed
// guard against disposable synthetic GitHub event payloads. Never invoke a
// webhook, the full workflow, or any repository/production credential.
const workflow = readFileSync(new URL("../.github/workflows/deploy-coolify.yml", import.meta.url), "utf8");
const jobGate = workflow.match(/^    if: (.+)$/m)?.[1];
const preflight = workflow.match(/          # Fail closed before checking configuration or contacting Coolify\.\n([\s\S]*?^          fi$)/m)?.[1];
const sha = "a".repeat(40);
const repo = "example/academy";
const valid = {
  action:"completed",
  workflow_run: {name:"Academy CI", event:"push", status:"completed", conclusion:"success",
    head_branch:"main", head_repository:{full_name:repo}, head_sha:sha}
};

function verify(event=valid, override={}) {
  assert.ok(preflight, "actual preflight guard must exist");
  const result = spawnSync("bash", ["-eu", "-c", preflight], {
    input: JSON.stringify(event),
    encoding: "utf8",
    env: {
      PATH:process.env.PATH,
      GITHUB_EVENT_NAME:"workflow_run",
      GITHUB_REPOSITORY:repo,
      VERIFIED_SHA:sha,
      GITHUB_EVENT_PATH:"-",
      ...override,
    }
  });
  assert.equal(result.error,undefined);
  return result;
}
function eventWith(fields) {
  return {...valid, workflow_run:{...valid.workflow_run,...fields}};
}
function reject(event=valid,override={}) {
  const result=verify(event,override);
  assert.notEqual(result.status,0);
  assert.match(result.stdout,/Rejected Academy deployment trigger/);
}
test("job gate requires completed successful same-repository main push and opt-in",()=>{
  assert.ok(jobGate);
  assert.deepEqual(jobGate.replace(/^\$\{\{\s*|\s*\}\}$/g,"").split(" && "), [
    "github.event.action == 'completed'",
    "github.event.workflow_run.event == 'push'",
    "github.event.workflow_run.status == 'completed'",
    "github.event.workflow_run.conclusion == 'success'",
    "github.event.workflow_run.head_branch == 'main'",
    "github.event.workflow_run.head_repository.full_name == github.repository",
    "vars.ACADEMY_AUTODEPLOY_ENABLED == 'true'"
  ]);
  assert.match(workflow,/workflow_run:\n    workflows: \["Academy CI"\]\n    types: \[completed\]\n    branches: \[main\]/);
});
test("guard precedes configuration checks, GitHub API calls and actual deploy",()=>{
  const index=workflow.indexOf(preflight);
  assert.ok(index>0);
  assert.ok(index<workflow.indexOf('if [[ -z "${COOLIFY_WEBHOOK}"'));
  assert.ok(index<workflow.indexOf("curl -fsS"));
  assert.ok(index<workflow.indexOf("-X POST"));
});
test("exact valid push event passes the event guard only",()=>{
  const result=verify(); assert.equal(result.status,0,result.stdout+"\n"+result.stderr);
});
for (const [name, mutate] of [
  ["workflow_dispatch", {event:"workflow_dispatch"}],
  ["pull_request", {event:"pull_request"}],
  ["schedule", {event:"schedule"}],
  ["missing event", {event:null}],
  ["in progress", {status:"in_progress"}],
  ["missing status", {status:null}],
  ["failed", {conclusion:"failure"}],
  ["cancelled", {conclusion:"cancelled"}],
  ["skipped", {conclusion:"skipped"}],
  ["wrong branch", {head_branch:"candidate"}],
  ["missing repository", {head_repository:null}],
  ["fork repository", {head_repository:{full_name:"fork/academy"}}],
  ["wrong workflow", {name:"Other CI"}],
  ["missing SHA", {head_sha:null}],
  ["mismatching valid SHA", {head_sha:"b".repeat(40)}],
]) test("reject: "+name,()=>reject(eventWith(mutate)));
test("reject: wrong action",()=>reject({...valid,action:"requested"}));
test("reject: wrong event envelope",()=>reject(valid,{GITHUB_EVENT_NAME:"workflow_dispatch"}));
test("reject: noncanonical SHA even if both values match",()=>{
  const bad="a".repeat(7);
  reject(eventWith({head_sha:bad}),{VERIFIED_SHA:bad});
});
test("reject: null workflow run",()=>reject({action:"completed",workflow_run:null}));
test("reject: empty object",()=>reject({}));
