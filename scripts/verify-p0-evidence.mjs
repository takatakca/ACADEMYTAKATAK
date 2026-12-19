// Offline structural evidence checker. Never contacts GitHub, Coolify, V1 or PostgreSQL.
// It does not verify external receipts, identities, signatures or authorize changes.
import { openSync, fstatSync, readSync, closeSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const gitSha = v => typeof v === 'string' && /^[a-f0-9]{40}$/.test(v) && !/^0+$/.test(v);
const digest = v => typeof v === 'string' && /^sha256:[a-f0-9]{64}$/.test(v) && !/^sha256:0+$/.test(v);
const ref = v => typeof v === 'string' && /^EVID-[A-Z0-9][A-Z0-9_-]{2,95}$/.test(v);
const positive = v => Number.isSafeInteger(v) && v > 0;
const nonnegative = v => Number.isSafeInteger(v) && v >= 0;
const utc = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(v) &&
  Number.isFinite(Date.parse(v)) && new Date(v).toISOString() === v;
const yes = v => v === true;
const before = (a,b) => utc(a) && utc(b) && Date.parse(a) <= Date.parse(b);
const minutes = (a,b) => Math.ceil((Date.parse(b)-Date.parse(a))/60000);
const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);

export function verifyEvidence(input) {
  const gates = Object.fromEntries(['P0-1','P0-2','P0-3','P0-4'].map(k => [k, {missing:[]}]));
  const check = (gate, condition, code) => { if (!condition) gates[gate].missing.push(code); };
  const g = input?.receipts ?? {}, source = input?.source ?? {}, a = g.coolify ?? {}, b = g.postgres ?? {},
    c = g.v1 ?? {}, d = g.publication ?? {};
  const all = Object.keys(gates);
  for (const id of all) {
    check(id, object(input) && input.schema_version === 2, 'schema_version_2');
    check(id, input?.project === 'TAKATAK Academy', 'exact_project');
  }
  function receipt(id, r) {
    check(id, ref(r.attestation_ref), 'operator_attestation_ref');
    check(id, ref(r.evidence_ref), 'restricted_evidence_ref');
    check(id, utc(r.observed_at), 'observed_at_utc');
  }
  receipt('P0-1',a);
  check('P0-1', yes(a.existing_resource_unique), 'unique_existing_resource');
  check('P0-1', a.domain === 'academy.takatak.ca' && a.repository === 'takatakca/ACADEMYTAKATAK', 'domain_repository_match');
  check('P0-1', ref(a.resource_ref) && ref(a.deployment_ref) && ref(a.container_ref), 'resource_deployment_container_refs');
  check('P0-1', gitSha(a.running_git_sha) && digest(a.running_image_digest), 'running_sha_and_digest');
  check('P0-1', yes(a.running_image_provenance_verified), 'running_image_provenance');
  check('P0-1', yes(a.proxy_mapping_verified), 'proxy_mapping');
  check('P0-1', gitSha(a.rollback_git_sha) && digest(a.rollback_image_digest) &&
    a.running_git_sha !== a.rollback_git_sha && a.running_image_digest !== a.rollback_image_digest &&
    ref(a.rollback_test_ref) && yes(a.rollback_image_available) && yes(a.rollback_schema_compatible), 'rollback_identity_compatibility');

  receipt('P0-2',b);
  check('P0-2', ref(b.approval_ref), 'restore_approval');
  check('P0-2', b.evidence_type === 'production_backup_isolated_restore', 'actual_production_backup_not_synthetic');
  check('P0-2', ref(b.source_db_ref) && ref(b.target_db_ref) && b.source_db_ref !== b.target_db_ref && yes(b.target_isolated_empty_preflight) && yes(b.application_binding_verified), 'distinct_isolated_target');
  check('P0-2', ref(b.backup_artifact_ref) && digest(b.backup_digest) && b.backup_digest === b.retrieved_digest, 'backup_checksum_match');
  check('P0-2', yes(b.encrypted) && yes(b.retention_verified) && yes(b.trusted_archive) && yes(b.independent_copy_verified), 'backup_security_retention');
  check('P0-2', utc(b.backup_completed_at) && before(b.backup_completed_at,b.restore_started_at) &&
    before(b.restore_started_at,b.restore_completed_at) && before(b.restore_completed_at,b.observed_at), 'backup_restore_chronology');
  check('P0-2', positive(b.rpo_target_minutes) && nonnegative(b.rpo_actual_minutes) && b.rpo_actual_minutes <= b.rpo_target_minutes &&
    before(b.recoverable_at,b.backup_completed_at) && before(b.recoverable_at,b.loss_reference_at) &&
    before(b.loss_reference_at,b.observed_at) && b.rpo_actual_minutes === minutes(b.recoverable_at,b.loss_reference_at), 'rpo_within_approved_target');
  check('P0-2', positive(b.rto_target_minutes) && nonnegative(b.rto_actual_minutes) && b.rto_actual_minutes <= b.rto_target_minutes &&
    before(b.backup_completed_at,b.retrieval_started_at) && before(b.retrieval_started_at,b.restore_started_at) &&
    before(b.restore_completed_at,b.validation_completed_at) && before(b.validation_completed_at,b.observed_at) &&
    b.rto_actual_minutes >= minutes(b.retrieval_started_at,b.validation_completed_at), 'rto_within_approved_target');
  check('P0-2', yes(b.same_snapshot_integrity_verified) && yes(b.schema_constraints_indexes_verified) &&
    yes(b.acl_ownership_verified) && yes(b.application_smoke_verified), 'integrity_schema_acl_smoke');
  check('P0-2', yes(b.no_production_mutation_or_external_egress), 'isolated_no_prod_mutation');

  receipt('P0-3',c);
  check('P0-3', ref(c.approval_ref) && ref(c.product_policy_ref) && ref(c.staff_scope_policy_ref) &&
    ref(c.content_policy_ref) && ref(c.mastery_policy_ref) && ref(c.revocation_policy_ref), 'owner_policy_and_test_approval');
  check('P0-3', c.evidence_type === 'authorized_real_v1_sso_and_paid_rights' && yes(c.real_provider_verified), 'real_provider_not_synthetic');
  check('P0-3', ref(c.v1_source_review_ref) && yes(c.v1_issuance_code_verified), 'exact_v1_issuer_source_review');
  check('P0-3', gitSha(c.v1_deployed_sha) && gitSha(c.academy_deployed_sha) &&
    digest(c.v1_image_digest) && digest(c.academy_image_digest), 'both_provider_and_academy_provenance');
  check('P0-3', yes(c.free_sso_pass) && yes(c.isolation_negative_pass) && yes(c.replay_expiry_pass), 'free_sso_isolation_replay');
  check('P0-3', yes(c.paid_grant_authoritative) && yes(c.paid_positive_negative_pass) &&
    yes(c.refund_revocation_pass) && yes(c.staff_org_scope_pass), 'paid_lifecycle_and_staff_scoping');
  check('P0-3', yes(c.no_live_purchase_or_unapproved_mutation), 'no_live_payment_or_mutation');

  receipt('P0-4',d);
  check('P0-4', ref(d.merge_approval_ref) && ref(d.deploy_approval_ref) && d.merge_approval_ref !== d.deploy_approval_ref &&
    ref(d.final_acceptance_ref), 'separate_merge_deploy_and_acceptance_approvals');
  check('P0-4', yes(d.pre_merge_github_autodeploy_off) && yes(d.pre_merge_coolify_autodeploy_off) &&
    yes(d.branch_protection_and_reviewers_verified) && yes(d.release_freeze_verified), 'premerge_safety_controls');
  check('P0-4', gitSha(source.main_sha) && d.release_main_sha === source.main_sha && d.ci_head_sha === source.main_sha &&
    d.ci_event === 'push' && d.ci_branch === 'main' && d.ci_conclusion === 'success' &&
    source.main_ci?.head_sha === source.main_sha && source.main_ci?.event === 'push' &&
    source.main_ci?.branch === 'main' && source.main_ci?.conclusion === 'success' &&
    positive(d.ci_run_id) && d.ci_run_id === source.main_ci?.run_id, 'successful_exact_main_push_ci');
  check('P0-4', gitSha(source.approved_candidate_sha) && d.approved_candidate_sha === source.approved_candidate_sha &&
    gitSha(source.main_tree_sha) && d.release_tree_sha === source.main_tree_sha &&
    yes(source.candidate_included_verified) && ref(d.release_integration_review_ref), 'approved_candidate_in_release_tree');
  check('P0-4', yes(d.migrations_reviewed_compatible) && yes(d.rollback_plan_verified), 'schema_rollback_review');
  check('P0-4', d.resource_ref === a.resource_ref && ref(d.deployment_ref) &&
    d.deployment_status === 'finished' && d.deployed_git_sha === d.release_main_sha &&
    gitSha(d.deployed_git_sha) && digest(d.running_image_digest), 'exact_deployment_resource_commit_image');
  check('P0-4', c.academy_deployed_sha === d.release_main_sha && c.academy_image_digest === d.running_image_digest &&
    gitSha(c.academy_deployed_sha) && digest(c.academy_image_digest), 'real_sso_exact_release_image');
  check('P0-4', d.health_status === 200 && d.ready_status === 200 && yes(d.health_running) && yes(d.ready_true) &&
    d.health_sha === d.release_main_sha && d.ready_sha === d.release_main_sha && gitSha(d.health_sha) &&
    yes(d.tls_verified) && yes(d.no_store_verified) && positive(d.repeated_matching_probes) &&
    d.repeated_matching_probes >= 3, 'external_health_ready_exact_sha');
  check('P0-4', utc(d.deployment_finished_at) && before(d.deployment_finished_at,d.public_observed_at) &&
    before(d.public_observed_at,d.observed_at) && before(d.deployment_finished_at,c.observed_at) &&
    before(c.observed_at,d.observed_at) && before(b.observed_at,d.deployment_finished_at) &&
    before(a.observed_at,d.deployment_finished_at), 'chronological_receipts');
  check('P0-4', d.guest_quality_passed === 44 && d.guest_quality_total === 44 &&
    yes(d.authenticated_acceptance_pass), 'full_public_and_authenticated_acceptance');
  for (const id of all.slice(0,3)) check('P0-4', gates[id].missing.length === 0, 'prerequisite_'+id);
  for (const id of all) gates[id].status = gates[id].missing.length ? 'BLOCKED' : 'STRUCTURALLY_COMPLETE';
  const complete = all.filter(id => gates[id].status === 'STRUCTURALLY_COMPLETE').length;
  return {schema_version:2, structurally_complete:complete, total:4,
    verdict:complete === 4 ? 'STRUCTURE_COMPLETE_REVIEW_REQUIRED' : 'NO_GO',
    actual_live_certified:false, gates};
}

/**
 * Optional cross-check against separately collected, current observations.
 * This still trusts locally supplied data; only human review authenticates it.
 * The base receipt validator remains unchanged for historical reproducibility.
 */
export function verifyAgainstObservation(input, context) {
  const result = verifyEvidence(input);
  const all = Object.keys(result.gates);
  const source = input?.source ?? {}, receipt = input?.receipts ?? {};
  const c = object(context) ? context : {};
  const check = (id, ok, code) => { if (!ok) result.gates[id].missing.push(code); };
  const global = (ok, code) => { for (const id of all) check(id,ok,code); };
  const matches = (a,b) => gitSha(a) && gitSha(b) && a === b;
  const fresh = t => utc(c.as_of_utc) && utc(t) && before(t,c.as_of_utc);
  global(c.schema_version === 1 && c.project === 'TAKATAK Academy' &&
    ['observed','synthetic'].includes(c.mode) && utc(c.as_of_utc), 'independent_context_schema');
  global(matches(source.main_sha,c.main_sha), 'independent_main_sha_drift');
  global(matches(source.main_tree_sha,c.main_tree_sha), 'independent_main_tree_drift');
  global(matches(source.candidate_sha,c.candidate_sha), 'independent_candidate_sha_drift');
  global(matches(source.candidate_tree_sha,c.candidate_tree_sha), 'independent_candidate_tree_drift');
  global(matches(source.v1_main_sha,c.v1_main_sha), 'independent_v1_main_sha_drift');
  const keys = ['coolify','postgres','v1','publication'];
  for (let i=0;i<all.length;i++) check(all[i],fresh(receipt[keys[i]]?.observed_at),'receipt_future_or_invalid_time');
  // A pre-release receipt may precede deployment. Compare the fallback with both observations.
  const rollback = receipt.coolify ?? {}, database = receipt.postgres ?? {};
  check('P0-1', matches(rollback.rollback_git_sha,c.rollback_sha) &&
    digest(c.rollback_image_digest) && rollback.rollback_image_digest === c.rollback_image_digest &&
    gitSha(c.running_academy_sha) && c.running_academy_sha !== c.rollback_sha &&
    digest(c.running_image_digest) && c.running_image_digest !== c.rollback_image_digest,
    'independent_rollback_identity');
  check('P0-2', ref(c.source_db_ref) && c.source_db_ref === database.source_db_ref &&
    digest(c.backup_digest) && c.backup_digest === database.backup_digest, 'independent_backup_identity');
  const ci = c.main_push_ci ?? {}, recorded = source.main_ci ?? {};
  check('P0-4', ci.workflow === 'Academy CI' && ci.event === 'push' && ci.branch === 'main' &&
    matches(ci.head_sha,c.main_sha) && matches(ci.head_sha,recorded.head_sha) &&
    ci.conclusion === 'success' && recorded.conclusion === 'success' && positive(ci.run_id) &&
    ci.run_id === recorded.run_id && fresh(ci.completed_at_utc), 'independent_exact_academy_ci');
  check('P0-3',c.v1_paid_issuer_qualified === true,'independent_paid_issuer_unqualified');
  check('P0-3',matches(receipt.v1?.v1_deployed_sha,c.running_v1_sha),'independent_v1_runtime_sha');
  check('P0-4',matches(receipt.publication?.deployed_git_sha,c.running_academy_sha),'independent_academy_runtime_sha');
  check('P0-4',digest(c.running_image_digest) && receipt.publication?.running_image_digest === c.running_image_digest,'independent_academy_image_digest');
  const probe = c.public_probe ?? {};
  check('P0-4',probe.origin_confirmed === true && probe.tls_verified === true &&
    probe.health_http === 200 && probe.ready_http === 200 && probe.health_running === true &&
    probe.ready === true && matches(probe.health_sha,c.main_sha) &&
    matches(probe.ready_sha,c.main_sha), 'independent_public_origin_and_sha');
  // Proposed conservative audit freshness policy; caller provides observation anchor.
  check('P0-4',fresh(probe.observed_at_utc) &&
    Date.parse(c.as_of_utc)-Date.parse(probe.observed_at_utc)<=24*60*60*1000 &&
    before(ci.completed_at_utc,probe.observed_at_utc) &&
    before(receipt.publication?.deployment_finished_at,probe.observed_at_utc), 'independent_public_probe_freshness');
  check('P0-4',probe.quality_passed===44 && probe.quality_total===44,'independent_guest_quality');
  check('P0-4',c.github_autodeploy_disabled_before_release===true &&
    c.coolify_autodeploy_disabled_before_release===true,'independent_autodeploy_controls');
  for (const id of all.slice(0,3)) {
    // Context checks can invalidate a prerequisite which was complete in the base pass.
    if(result.gates[id].missing.length && !result.gates['P0-4'].missing.includes('prerequisite_'+id))
      result.gates['P0-4'].missing.push('prerequisite_'+id);
  }
  for (const id of all) result.gates[id].status = result.gates[id].missing.length ? 'BLOCKED' : 'STRUCTURALLY_COMPLETE';
  result.structurally_complete = all.filter(id=>result.gates[id].status==='STRUCTURALLY_COMPLETE').length;
  result.verdict = result.structurally_complete===4 ? 'STRUCTURE_COMPLETE_REVIEW_REQUIRED' : 'NO_GO';
  result.independent_context = c.mode === 'synthetic' ? 'SYNTHETIC' : 'SUPPLIED_NOT_AUTHENTICATED';
  return result;
}

function readBoundedJSON(path) {
  const fd = openSync(path, 'r');
  try {
    const stat = fstatSync(fd), limit = 1024*1024;
    if (!stat.isFile() || stat.size > limit) throw new Error('size');
    const buffer = Buffer.alloc(limit+1);
    let total=0;
    while (total < buffer.length) {
      const n=readSync(fd,buffer,total,buffer.length-total,null);
      if (!n) break;
      total+=n;
    }
    if (total > limit) throw new Error('size');
    return JSON.parse(buffer.subarray(0,total).toString('utf8'));
  } finally { closeSync(fd); }
}
function cli() {
  try {
    if (![3,4].includes(process.argv.length)) throw new Error('usage');
    const input = readBoundedJSON(process.argv[2]);
    const result = process.argv.length===4
      ? verifyAgainstObservation(input,readBoundedJSON(process.argv[3]))
      : verifyEvidence(input);
    console.log(JSON.stringify(result,null,2));
    process.exitCode = result.verdict === 'NO_GO' ? 2 : 0;
  } catch {
    // Do not echo raw input, file path, credential-like fields or exceptions.
    console.error('INVALID_EVIDENCE_INPUT (expected one or two bounded JSON files)');
    process.exitCode = 3;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) cli();
