// Synthetic Academy PostgreSQL 16 qualification only. No repair or release capability.
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import pg from "pg";

const spec = {
  activity_submission: ["master_identity_id,course_slug,lesson_slug"],
  exam_attempt: ["ticket_nonce,CASE WHEN ticket_nonce IS NULL THEN id END", "CASE WHEN ticket_nonce IS NULL THEN 'legacy' ELSE 'spent' END"],
  exam_version: ["course_slug,version", "status"],
  lab_revision: ["id"],
  lab_share: ["revision_id"],
  lesson_progress: ["master_identity_id,course_slug,lesson_slug"],
  lesson_revision: ["course_slug,lesson_slug,revision"],
  org_membership: ["organization_id,master_identity_id"],
  org_program_seat: ["organization_id,master_identity_id,program_slug"],
  organization: ["organization_id"],
  program_award: ["award_id", "status"],
};
export const tables = Object.freeze(Object.keys(spec));
const digest = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
function requireValid(ok) {
  if (!ok) throw new Error("incomplete synthetic evidence");
}
const hashPattern = /^[a-f0-9]{64}$/;
const states = {
  exam_attempt: ["legacy","spent"],
  exam_version: ["draft","published","retired"],
  program_award: ["revoked","active"],
};
function index(table, records) {
  requireValid(Array.isArray(records));
  const map = new Map();
  for (const row of records) {
    requireValid(typeof row.key === "string" && hashPattern.test(row.key) &&
      typeof row.value === "string" && hashPattern.test(row.value) &&
      (states[table] ?? ["row"]).includes(row.state) && !map.has(row.key));
    map.set(row.key, row);
  }
  return map;
}

// Keys and full rows are hashed by PostgreSQL before leaving the transaction.
// A changed key is a removal plus an addition, even when counts match.
export function differences(expected, actual) {
  for (const data of [expected, actual]) {
    requireValid(Object.keys(data).length === tables.length && tables.every(k => Object.hasOwn(data,k)));
  }
  const reasons = {};
  const add = key => { reasons[key] = (reasons[key] ?? 0) + 1; };
  for (const table of tables) {
    const before = index(table, expected[table]);
    const after = index(table, actual[table]);
    for (const [key, row] of before) {
      const other = after.get(key);
      if (!other) {
        if (table === "exam_attempt" && row.state === "spent") add("consumed_attempt_missing");
        else if (table === "program_award" && row.state === "revoked") add("revocation_missing");
        else add(table + "_missing");
      } else if (row.value !== other.value || row.state !== other.state) {
        if (table === "exam_version" && row.state !== "published" && other.state === "published") add("exam_reactivated");
        else if (table === "program_award" && row.state === "revoked" && other.state === "active") add("award_reactivated");
        else if (table === "lab_share") add("sharing_permission_changed");
        else if (table === "activity_submission") add("workbook_answer_changed");
        else add(table + "_changed");
      }
    }
    for (const [key,row] of after) {
      if (before.has(key)) continue;
      if (table === "lab_share") add("unapproved_sharing_permission");
      else if (table === "activity_submission") add("unexpected_workbook_answer");
      else if (table === "exam_version" && row.state === "published") add("unexpected_published_exam");
      else add(table + "_extra");
    }
  }
  return reasons;
}

export async function scan(role, port, database, run, password) {
  requireValid(Number.isInteger(port) && port >= 1024 && port <= 65535 &&
    typeof database === "string" && /^[a-z][a-z_0-9]{0,50}$/.test(database) && /^[0-9a-f]{32}$/.test(run) && password);
  const db = new pg.Client({
    host:"127.0.0.1", port, database, user:"academy_reader", password,
    ssl:false, connectionTimeoutMillis:4000, statement_timeout:10000,
    options:"-c default_transaction_read_only=on -c search_path=pg_catalog",
  });
  try {
    await db.connect();
    const rows = async sql => (await db.query(sql)).rows;
    await db.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
    await db.query("SET LOCAL TIME ZONE 'UTC'");
    await db.query("SET LOCAL DateStyle TO 'ISO, YMD'");
    await db.query("SET LOCAL row_security = off");
    const [meta] = await rows(`SELECT system_identifier::text AS cluster,
      shobj_description(d.oid,'pg_database') AS label, current_user AS actor,
      current_setting('transaction_read_only') AS ro, current_setting('server_version_num')::int AS version,
      inet_server_addr() = '127.0.0.1' AND current_setting('listen_addresses')='127.0.0.1' AS local_only
      FROM pg_control_system(), pg_database d WHERE datname=current_database()`);
    requireValid(meta.local_only && meta.version >= 160000 && meta.version < 170000 &&
      meta.ro === "on" && meta.actor === "academy_reader" &&
      meta.label === "academy-synthetic-"+run+"-"+role+"-"+database);
    const privileges = await rows(`SELECT 1 FROM pg_class c
      WHERE c.relnamespace='public'::regnamespace AND c.relkind='r'
      AND has_table_privilege(c.oid, 'INSERT,UPDATE,DELETE,TRUNCATE')`);
    requireValid(privileges.length === 0);
    const inventory = await rows(`SELECT c.relname FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
      WHERE n.nspname='public' AND c.relkind IN ('r','p','f','m','v','S')`);
    const seq = "academy_exam_attempt_id_seq";
    const expected = [seq,...tables.map(t=>"academy_"+t)].sort();
    requireValid(JSON.stringify(inventory.map(r=>r.relname).sort()) === JSON.stringify(expected));
    const schema = await rows(`SELECT c.relname, c.relkind, a.attname, a.atttypid::regtype::text AS type,
      a.attnotnull,a.attidentity FROM pg_attribute a JOIN pg_class c ON a.attrelid=c.oid
      WHERE c.relnamespace='public'::regnamespace AND c.relkind='r' AND NOT c.relrowsecurity
        AND a.attnum>0 AND NOT a.attisdropped ORDER BY c.relname COLLATE "C",a.attnum`);
    requireValid(new Set(schema.map(r=>r.relname)).size === tables.length);
    const data = {};
    for (const [table,[fields,state="'row'::text"]] of Object.entries(spec)) {
      data[table] = await rows(`SELECT
        encode(sha256(convert_to(jsonb_build_array(${fields})::text,'UTF8')),'hex') COLLATE "C" AS key,
        encode(sha256(convert_to(to_jsonb(t)::text,'UTF8')),'hex') AS value, ${state} AS state
        FROM public.academy_${table} t ORDER BY key`);
      index(table,data[table]);
    }
    const [sequence] = await rows(`SELECT last_value::text AS last,is_called,
      (SELECT max(id)::text FROM public.academy_exam_attempt) AS highest
      FROM public.academy_exam_attempt_id_seq`);
    const [params] = await rows(`SELECT seqincrement::text AS step,seqcycle,seqmax::text AS maximum,seqcache::text AS cache
      FROM pg_sequence WHERE seqrelid='public.academy_exam_attempt_id_seq'::regclass`);
    requireValid(params.step==="1" && !params.seqcycle && params.cache==="1");
    const next = BigInt(sequence.last) + BigInt(sequence.is_called);
    requireValid(next > BigInt(sequence.highest ?? "0") && next <= BigInt(params.maximum));
    await db.query("COMMIT");
    return {run, database, cluster:meta.cluster, schema:digest([schema,params]), data, sequence:{last:sequence.last,called:sequence.is_called}};
  } finally {
    await db.end();
  }
}

export async function qualify(mode, env) {
  const run = env.LAB_RUN, password = env.LAB_READER_PASSWORD;
  requireValid(mode === "pin" || mode === "check");
  const witness = await scan("witness",Number(env.LAB_SOURCE_PORT),"assess",run,password);
  requireValid(witness.data.exam_attempt.some(r=>r.state==="spent") &&
    witness.data.exam_version.some(r=>r.state==="retired") &&
    witness.data.program_award.some(r=>r.state==="revoked"));
  const pin = digest(witness);
  if (mode === "pin") return {status:"REFERENCE_ONLY",pin,reopen:false};
  requireValid(pin === env.LAB_REFERENCE_PIN);
  const target = await scan("target",Number(env.LAB_TARGET_PORT),env.LAB_TARGET,run,password);
  requireValid(target.cluster !== witness.cluster && target.schema === witness.schema);
  const reasons = differences(witness.data,target.data);
  if (digest(witness.sequence) !== digest(target.sequence)) reasons.sequence_drift = 1;
  return {status:Object.keys(reasons).length ? "BLOCKED" : "SYNTHETIC_MATCH",
    tables:tables.length, reasons, reopen:false};
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    requireValid(process.argv.length === 3);
    const result = await qualify(process.argv[2],process.env);
    console.log(JSON.stringify(result));
    if (result.status === "BLOCKED") process.exitCode = 1;
  } catch {
    console.log(JSON.stringify({status:"INVALID_EVIDENCE",reopen:false}));
    process.exitCode = 2;
  }
}
