import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { verifyEvidence, verifyAgainstObservation } from '../scripts/verify-p0-evidence.mjs';

const sha = c => c.repeat(40), digest = c => 'sha256:'+c.repeat(64);
const at = n => '2026-12-17T06:'+String(n).padStart(2,'0')+':00.000Z';
const ref = name => 'EVID-'+name;
function fixture() {
  // Entirely fictitious values. Never use this fixture as an operational receipt.
  const release=sha('a'), v1=sha('b'), old=sha('c'), image=digest('a');
  const base = (name, minute) => ({attestation_ref:ref(name+'-ATT'), evidence_ref:ref(name+'-DOC'), observed_at:at(minute)});
  return {schema_version:2,project:'TAKATAK Academy',
    source:{main_sha:release,main_tree_sha:sha('e'),approved_candidate_sha:sha('f'),candidate_included_verified:true,main_ci:{head_sha:release,run_id:12345,event:'push',branch:'main',conclusion:'success'}},
    receipts:{
      coolify:{...base('COOLIFY',10),existing_resource_unique:true,domain:'academy.takatak.ca',
        repository:'takatakca/ACADEMYTAKATAK',resource_ref:ref('RESOURCE'),deployment_ref:ref('OLD-DEPLOY'),
        container_ref:ref('OLD-CONTAINER'),running_git_sha:old,running_image_digest:digest('c'),
        running_image_provenance_verified:true,proxy_mapping_verified:true,rollback_git_sha:sha('9'),
        rollback_image_available:true,rollback_test_ref:ref('ROLLBACK-DRILL'),
        rollback_image_digest:digest('9'),rollback_schema_compatible:true},
      postgres:{...base('DB',15),approval_ref:ref('DB-APPROVAL'),evidence_type:'production_backup_isolated_restore',
        application_binding_verified:true,independent_copy_verified:true,
        recoverable_at:at(0),loss_reference_at:at(9),retrieval_started_at:at(1),validation_completed_at:at(11),
        source_db_ref:ref('PROD-DB'),target_db_ref:ref('RESTORE-DB'),target_isolated_empty_preflight:true,
        backup_artifact_ref:ref('BACKUP'),backup_digest:digest('d'),retrieved_digest:digest('d'),
        encrypted:true,retention_verified:true,trusted_archive:true,backup_completed_at:at(1),
        restore_started_at:at(2),restore_completed_at:at(7),rpo_target_minutes:60,rpo_actual_minutes:9,
        rto_target_minutes:30,rto_actual_minutes:10,same_snapshot_integrity_verified:true,
        schema_constraints_indexes_verified:true,acl_ownership_verified:true,application_smoke_verified:true,
        no_production_mutation_or_external_egress:true},
      v1:{...base('V1',30),approval_ref:ref('V1-APPROVAL'),product_policy_ref:ref('PRODUCT'),
        staff_scope_policy_ref:ref('STAFF'),content_policy_ref:ref('CONTENT'),mastery_policy_ref:ref('MASTERY'),
        revocation_policy_ref:ref('REVOCATION'),evidence_type:'authorized_real_v1_sso_and_paid_rights',
        real_provider_verified:true,v1_source_review_ref:ref('V1-SOURCE'),v1_issuance_code_verified:true,v1_deployed_sha:v1,academy_deployed_sha:release,
        v1_image_digest:digest('b'),academy_image_digest:image,free_sso_pass:true,isolation_negative_pass:true,
        replay_expiry_pass:true,paid_grant_authoritative:true,paid_positive_negative_pass:true,refund_revocation_pass:true,
        staff_org_scope_pass:true,no_live_purchase_or_unapproved_mutation:true},
      publication:{...base('PUB',35),merge_approval_ref:ref('MERGE'),deploy_approval_ref:ref('DEPLOY'),
        final_acceptance_ref:ref('ACCEPT'),pre_merge_github_autodeploy_off:true,pre_merge_coolify_autodeploy_off:true,
        branch_protection_and_reviewers_verified:true,release_freeze_verified:true,release_main_sha:release,
        approved_candidate_sha:sha('f'),release_tree_sha:sha('e'),release_integration_review_ref:ref('TREE-REVIEW'),ci_head_sha:release,ci_event:'push',ci_branch:'main',ci_conclusion:'success',ci_run_id:12345,
        migrations_reviewed_compatible:true,rollback_plan_verified:true,resource_ref:ref('RESOURCE'),
        deployment_ref:ref('NEW-DEPLOY'),deployment_status:'finished',deployed_git_sha:release,
        running_image_digest:image,health_status:200,ready_status:200,health_running:true,ready_true:true,
        health_sha:release,ready_sha:release,tls_verified:true,no_store_verified:true,repeated_matching_probes:3,
        deployment_finished_at:at(20),public_observed_at:at(23),guest_quality_passed:44,guest_quality_total:44,
        authenticated_acceptance_pass:true}
    }};
}
function deny(name, gate, code, change) {
  test(name,()=>{const f=fixture();change(f);const r=verifyEvidence(f);
    assert.equal(r.verdict,'NO_GO');assert.equal(r.actual_live_certified,false);
    assert.ok(r.gates[gate].missing.includes(code),r.gates[gate].missing.join(', '));});
}
test('complete synthetic shape never certifies LIVE',()=>{const r=verifyEvidence(fixture());assert.equal(r.structurally_complete,4);assert.equal(r.verdict,'STRUCTURE_COMPLETE_REVIEW_REQUIRED');assert.equal(r.actual_live_certified,false);});
test('missing evidence is fail-closed',()=>{const r=verifyEvidence(null);assert.equal(r.structurally_complete,0);assert.equal(r.verdict,'NO_GO');});
deny('wrong project','P0-1','exact_project',f=>f.project='Other');
deny('unknown schema','P0-1','schema_version_2',f=>f.schema_version=1);
deny('ambiguous Coolify resource','P0-1','unique_existing_resource',f=>f.receipts.coolify.existing_resource_unique=false);
deny('unmatched repository','P0-1','domain_repository_match',f=>f.receipts.coolify.repository='other/repo');
deny('short SHA','P0-1','running_sha_and_digest',f=>f.receipts.coolify.running_git_sha='abcdef00');
deny('zero digest','P0-1','running_sha_and_digest',f=>f.receipts.coolify.running_image_digest=digest('0'));
deny('missing rollback','P0-1','rollback_identity_compatibility',f=>f.receipts.coolify.rollback_schema_compatible=null);
deny('invalid UTC timestamp','P0-1','observed_at_utc',f=>f.receipts.coolify.observed_at='2026-02-30T06:10:00.000Z');
deny('synthetic DB does not count','P0-2','actual_production_backup_not_synthetic',f=>f.receipts.postgres.evidence_type='synthetic');
deny('same target DB forbidden','P0-2','distinct_isolated_target',f=>f.receipts.postgres.target_db_ref=f.receipts.postgres.source_db_ref);
deny('checksum mismatch','P0-2','backup_checksum_match',f=>f.receipts.postgres.retrieved_digest=digest('e'));
deny('missing RPO','P0-2','rpo_within_approved_target',f=>f.receipts.postgres.rpo_target_minutes=null);
deny('RTO exceeded','P0-2','rto_within_approved_target',f=>f.receipts.postgres.rto_actual_minutes=31);
deny('RTO contradicts restore duration','P0-2','rto_within_approved_target',f=>f.receipts.postgres.rto_actual_minutes=1);
deny('restore before backup','P0-2','backup_restore_chronology',f=>f.receipts.postgres.backup_completed_at=at(8));
deny('ownership not proven','P0-2','integrity_schema_acl_smoke',f=>f.receipts.postgres.acl_ownership_verified=false);
deny('free-only V1 fails paid gate','P0-3','paid_lifecycle_and_staff_scoping',f=>f.receipts.v1.paid_grant_authoritative=false);
deny('issuer source not reviewed','P0-3','exact_v1_issuer_source_review',f=>f.receipts.v1.v1_issuance_code_verified=false);
deny('synthetic V1 fails','P0-3','real_provider_not_synthetic',f=>f.receipts.v1.evidence_type='synthetic');
deny('content policy missing','P0-3','owner_policy_and_test_approval',f=>f.receipts.v1.content_policy_ref=null);
deny('staff scope denied','P0-3','paid_lifecycle_and_staff_scoping',f=>f.receipts.v1.staff_org_scope_pass=false);
deny('same merge/deploy approval denied','P0-4','separate_merge_deploy_and_acceptance_approvals',f=>f.receipts.publication.deploy_approval_ref=f.receipts.publication.merge_approval_ref);
deny('automatic deployment unknown','P0-4','premerge_safety_controls',f=>f.receipts.publication.pre_merge_github_autodeploy_off=null);
deny('PR CI insufficient','P0-4','successful_exact_main_push_ci',f=>f.receipts.publication.ci_event='pull_request');
deny('source main CI failed','P0-4','successful_exact_main_push_ci',f=>f.source.main_ci.conclusion='failure');
deny('CI different SHA rejected','P0-4','successful_exact_main_push_ci',f=>f.receipts.publication.ci_head_sha=sha('b'));
deny('unrelated CI run rejected','P0-4','successful_exact_main_push_ci',f=>f.receipts.publication.ci_run_id=12346);
deny('approved stack not included','P0-4','approved_candidate_in_release_tree',f=>f.source.candidate_included_verified=false);
deny('wrong approved tree','P0-4','approved_candidate_in_release_tree',f=>f.receipts.publication.release_tree_sha=sha('d'));
deny('wrong deployment target','P0-4','exact_deployment_resource_commit_image',f=>f.receipts.publication.resource_ref=ref('OTHER-RESOURCE'));
deny('SSO on different image','P0-4','real_sso_exact_release_image',f=>f.receipts.v1.academy_image_digest=digest('b'));
deny('HTTP 200 without SHA fails','P0-4','external_health_ready_exact_sha',f=>f.receipts.publication.health_sha=null);
deny('health and ready SHA mismatch','P0-4','external_health_ready_exact_sha',f=>f.receipts.publication.ready_sha=sha('c'));
deny('TLS unverifiable','P0-4','external_health_ready_exact_sha',f=>f.receipts.publication.tls_verified=false);
deny('35/44 guest quality fails','P0-4','full_public_and_authenticated_acceptance',f=>f.receipts.publication.guest_quality_passed=35);
deny('guest-only acceptance fails','P0-4','full_public_and_authenticated_acceptance',f=>f.receipts.publication.authenticated_acceptance_pass=false);
deny('public observation before deploy fails','P0-4','chronological_receipts',f=>f.receipts.publication.public_observed_at=at(19));
deny('DB prerequisite propagates','P0-4','prerequisite_P0-2',f=>f.receipts.postgres.encrypted=false);
deny('unknown operator attestation fails','P0-3','operator_attestation_ref',f=>f.receipts.v1.attestation_ref='');
test('cli rejects bad JSON without echoing data',()=>{const dir=mkdtempSync(join(tmpdir(),'academy-p0-'));try{const p=join(dir,'invalid.json');writeFileSync(p,'DO_NOT_ECHO_PRIVATE_CONTENT{');const r=spawnSync(process.execPath,['scripts/verify-p0-evidence.mjs',p],{encoding:'utf8'});assert.equal(r.status,3);assert.ok(!r.stderr.includes('DO_NOT_ECHO'));}finally{rmSync(dir,{recursive:true,force:true});}});
test('cli returns exit 2 for blocked register',()=>{const dir=mkdtempSync(join(tmpdir(),'academy-p0-'));try{const p=join(dir,'blocked.json');writeFileSync(p,JSON.stringify({schema_version:2,project:'TAKATAK Academy'}));const r=spawnSync(process.execPath,['scripts/verify-p0-evidence.mjs',p],{encoding:'utf8'});assert.equal(r.status,2);assert.equal(JSON.parse(r.stdout).actual_live_certified,false);}finally{rmSync(dir,{recursive:true,force:true});}});


// Additional independent context reconciliation; no second gate engine.
function independentFixture(){
  const f=fixture();
  f.source.candidate_sha=sha('f');
  f.source.candidate_tree_sha=sha('e');
  f.source.v1_main_sha=sha('b');
  const c={schema_version:1,project:'TAKATAK Academy',mode:'synthetic',as_of_utc:at(45),
    main_sha:f.source.main_sha,main_tree_sha:f.source.main_tree_sha,candidate_sha:f.source.candidate_sha,
    candidate_tree_sha:f.source.candidate_tree_sha,v1_main_sha:f.source.v1_main_sha,
    main_push_ci:{...f.source.main_ci,workflow:'Academy CI',completed_at_utc:at(18)},
    rollback_sha:f.receipts.coolify.rollback_git_sha,rollback_image_digest:f.receipts.coolify.rollback_image_digest,
    source_db_ref:f.receipts.postgres.source_db_ref,backup_digest:f.receipts.postgres.backup_digest,
    running_v1_sha:f.receipts.v1.v1_deployed_sha,running_academy_sha:f.receipts.publication.deployed_git_sha,
    running_image_digest:f.receipts.publication.running_image_digest,v1_paid_issuer_qualified:true,
    public_probe:{origin_confirmed:true,tls_verified:true,health_http:200,ready_http:200,
      health_running:true,ready:true,health_sha:f.source.main_sha,ready_sha:f.source.main_sha,
      observed_at_utc:at(25),quality_passed:44,quality_total:44},
    github_autodeploy_disabled_before_release:true,coolify_autodeploy_disabled_before_release:true};
  return [f,c];
}
test('independent complete synthetic context still never LIVE certifies',()=>{
  const r=verifyAgainstObservation(...independentFixture());
  assert.equal(r.structurally_complete,4);assert.equal(r.verdict,'STRUCTURE_COMPLETE_REVIEW_REQUIRED');
  assert.equal(r.actual_live_certified,false);assert.equal(r.independent_context,'SYNTHETIC');
});
function denyContext(name,gate,code,change){
  test(name,()=>{const [f,c]=independentFixture();change(f,c);const r=verifyAgainstObservation(f,c);
    assert.equal(r.verdict,'NO_GO');assert.ok(r.gates[gate].missing.includes(code),r.gates[gate].missing.join(', '));
    assert.equal(r.actual_live_certified,false);});
}
denyContext('context not authorized by shape','P0-1','independent_context_schema',(f,c)=>c.mode='certified');
denyContext('stale main despite internally coherent PASS receipt','P0-1','independent_main_sha_drift',(f,c)=>c.main_sha=sha('0'));
denyContext('stale main file tree','P0-2','independent_main_tree_drift',(f,c)=>c.main_tree_sha=sha('d'));
denyContext('stale candidate ref','P0-3','independent_candidate_sha_drift',(f,c)=>c.candidate_sha=sha('d'));
denyContext('stale candidate tree','P0-3','independent_candidate_tree_drift',(f,c)=>c.candidate_tree_sha=sha('d'));
denyContext('stale V1 main','P0-3','independent_v1_main_sha_drift',(f,c)=>c.v1_main_sha=sha('d'));
denyContext('future receipt relative to supplied observation','P0-2','receipt_future_or_invalid_time',(f,c)=>f.receipts.postgres.observed_at=at(49));
denyContext('CI name mismatch','P0-4','independent_exact_academy_ci',(f,c)=>c.main_push_ci.workflow='Other CI');
denyContext('independently failed exact main CI','P0-4','independent_exact_academy_ci',(f,c)=>c.main_push_ci.conclusion='failure');
denyContext('dispatch substituted in independent context','P0-4','independent_exact_academy_ci',(f,c)=>c.main_push_ci.event='workflow_dispatch');
denyContext('independent CI run mismatch','P0-4','independent_exact_academy_ci',(f,c)=>c.main_push_ci.run_id=12346);
denyContext('independent future CI','P0-4','independent_exact_academy_ci',(f,c)=>c.main_push_ci.completed_at_utc=at(49));
denyContext('current V1 issuer free-only','P0-3','independent_paid_issuer_unqualified',(f,c)=>c.v1_paid_issuer_qualified=false);
denyContext('current V1 runtime unknown','P0-3','independent_v1_runtime_sha',(f,c)=>c.running_v1_sha=null);
denyContext('current Academy runtime drift','P0-4','independent_academy_runtime_sha',(f,c)=>c.running_academy_sha=sha('d'));
denyContext('current running image differs','P0-4','independent_academy_image_digest',(f,c)=>c.running_image_digest=digest('c'));
denyContext('public gateway not confirmed origin','P0-4','independent_public_origin_and_sha',(f,c)=>c.public_probe.origin_confirmed=false);
denyContext('independent gateway 503','P0-4','independent_public_origin_and_sha',(f,c)=>c.public_probe.ready_http=503);
denyContext('independent public SHA missing','P0-4','independent_public_origin_and_sha',(f,c)=>c.public_probe.ready_sha=null);
denyContext('independent public probe predates CI','P0-4','independent_public_probe_freshness',(f,c)=>c.public_probe.observed_at_utc=at(17));
denyContext('independent public probe predates deployment','P0-4','independent_public_probe_freshness',(f,c)=>c.public_probe.observed_at_utc=at(19));
denyContext('independent probe over 24 hours old','P0-4','independent_public_probe_freshness',(f,c)=>c.as_of_utc='2026-12-18T07:00:00.000Z');
denyContext('independent quality 35/44','P0-4','independent_guest_quality',(f,c)=>c.public_probe.quality_passed=35);
denyContext('independent premerge flag unknown','P0-4','independent_autodeploy_controls',(f,c)=>c.coolify_autodeploy_disabled_before_release=null);
denyContext('context-only gate failure propagates','P0-4','prerequisite_P0-3',(f,c)=>c.v1_paid_issuer_qualified=false);
test('actual supplied v2 context refuses earlier V1 reference and all gates',()=>{
  const r=spawnSync(process.execPath,['scripts/verify-p0-evidence.mjs','docs/P0_EVIDENCE_REGISTER_2026-12-17.json','docs/P0_INDEPENDENT_OBSERVATION_2026-12-17.json'],{encoding:'utf8'});
  assert.equal(r.status,2);const out=JSON.parse(r.stdout);assert.equal(out.structurally_complete,0);
  assert.ok(out.gates['P0-3'].missing.includes('independent_v1_main_sha_drift'));assert.equal(out.actual_live_certified,false);
});
test('malformed independent context CLI fails without leaking input',()=>{
  const dir=mkdtempSync(join(tmpdir(),'academy-p0-context-'));
  try {
    const p=join(dir,'bad.json');writeFileSync(p,'PRIVATE_CONTEXT_CONTENT{');
    const r=spawnSync(process.execPath,['scripts/verify-p0-evidence.mjs','docs/P0_EVIDENCE_REGISTER_2026-12-17.json',p],{encoding:'utf8'});
    assert.equal(r.status,3);assert.ok(!r.stderr.includes('PRIVATE_CONTEXT_CONTENT'));
  } finally {rmSync(dir,{recursive:true,force:true});}
});
deny('same running SHA cannot rescue the active service','P0-1','rollback_identity_compatibility',f=>f.receipts.coolify.rollback_git_sha=sha('c'));
deny('same digest with a different tag','P0-1','rollback_identity_compatibility',f=>f.receipts.coolify.rollback_image_digest=digest('c'));
deny('missing tested rollback reference','P0-1','rollback_identity_compatibility',f=>delete f.receipts.coolify.rollback_test_ref);
deny('unverified local image availability','P0-1','rollback_identity_compatibility',f=>f.receipts.coolify.rollback_image_available=false);
deny('unknown recovery point','P0-2','rpo_within_approved_target',f=>delete f.receipts.postgres.recoverable_at);
deny('earlier data than declared RPO','P0-2','rpo_within_approved_target',f=>f.receipts.postgres.rpo_actual_minutes=0);
deny('future data point','P0-2','rpo_within_approved_target',f=>f.receipts.postgres.recoverable_at=at(3));
deny('RPO rounds up a partial minute','P0-2','rpo_within_approved_target',f=>f.receipts.postgres.loss_reference_at=at(9).replace('00.000Z','00.001Z'));
deny('omitted retrieval time','P0-2','rto_within_approved_target',f=>delete f.receipts.postgres.retrieval_started_at);
deny('retrieval after restore began','P0-2','rto_within_approved_target',f=>f.receipts.postgres.retrieval_started_at=at(4));
deny('missing smoke completion','P0-2','rto_within_approved_target',f=>delete f.receipts.postgres.validation_completed_at);
deny('validation before restore','P0-2','rto_within_approved_target',f=>f.receipts.postgres.validation_completed_at=at(6));
deny('RTO excludes final verification','P0-2','rto_within_approved_target',f=>f.receipts.postgres.rto_actual_minutes=6);
deny('archive storage not independent','P0-2','backup_security_retention',f=>f.receipts.postgres.independent_copy_verified=false);
deny('no binding to Academy','P0-2','distinct_isolated_target',f=>f.receipts.postgres.application_binding_verified=false);
denyContext('independent rollback SHA absent','P0-1','independent_rollback_identity',(f,c)=>delete c.rollback_sha);
denyContext('independent rollback digest drift','P0-1','independent_rollback_identity',(f,c)=>c.rollback_image_digest=digest('d'));
denyContext('rollback same as observed deployed release','P0-1','independent_rollback_identity',(f,c)=>c.running_academy_sha=c.rollback_sha);
denyContext('rollback same image as deployed release','P0-1','independent_rollback_identity',(f,c)=>c.running_image_digest=c.rollback_image_digest);
denyContext('rollback missing invalidates publication','P0-4','prerequisite_P0-1',(f,c)=>delete c.rollback_sha);
denyContext('different source DB observed','P0-2','independent_backup_identity',(f,c)=>c.source_db_ref=ref('OTHER'));
denyContext('observed artifact digest changed','P0-2','independent_backup_identity',(f,c)=>c.backup_digest=digest('b'));
