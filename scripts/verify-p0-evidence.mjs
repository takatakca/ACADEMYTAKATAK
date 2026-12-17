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
  check('P0-1', gitSha(a.rollback_git_sha) && digest(a.rollback_image_digest) && yes(a.rollback_schema_compatible), 'rollback_identity_compatibility');

  receipt('P0-2',b);
  check('P0-2', ref(b.approval_ref), 'restore_approval');
  check('P0-2', b.evidence_type === 'production_backup_isolated_restore', 'actual_production_backup_not_synthetic');
  check('P0-2', ref(b.source_db_ref) && ref(b.target_db_ref) && b.source_db_ref !== b.target_db_ref && yes(b.target_isolated_empty_preflight), 'distinct_isolated_target');
  check('P0-2', ref(b.backup_artifact_ref) && digest(b.backup_digest) && b.backup_digest === b.retrieved_digest, 'backup_checksum_match');
  check('P0-2', yes(b.encrypted) && yes(b.retention_verified) && yes(b.trusted_archive), 'backup_security_retention');
  check('P0-2', utc(b.backup_completed_at) && before(b.backup_completed_at,b.restore_started_at) &&
    before(b.restore_started_at,b.restore_completed_at) && before(b.restore_completed_at,b.observed_at), 'backup_restore_chronology');
  check('P0-2', positive(b.rpo_target_minutes) && nonnegative(b.rpo_actual_minutes) && b.rpo_actual_minutes <= b.rpo_target_minutes, 'rpo_within_approved_target');
  check('P0-2', positive(b.rto_target_minutes) && nonnegative(b.rto_actual_minutes) && b.rto_actual_minutes <= b.rto_target_minutes &&
    utc(b.restore_started_at) && utc(b.restore_completed_at) && b.rto_actual_minutes >= Math.ceil((Date.parse(b.restore_completed_at)-Date.parse(b.restore_started_at))/60000), 'rto_within_approved_target');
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

function cli() {
  try {
    if (process.argv.length !== 3) throw new Error('usage');
    const fd = openSync(process.argv[2], 'r');
    let raw;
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
      raw=buffer.subarray(0,total);
    } finally { closeSync(fd); }
    const result = verifyEvidence(JSON.parse(raw.toString('utf8')));
    console.log(JSON.stringify(result,null,2));
    process.exitCode = result.verdict === 'NO_GO' ? 2 : 0;
  } catch {
    // Do not echo raw input, file path, credential-like fields or exceptions.
    console.error('INVALID_EVIDENCE_INPUT (expected one bounded JSON file)');
    process.exitCode = 3;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) cli();
