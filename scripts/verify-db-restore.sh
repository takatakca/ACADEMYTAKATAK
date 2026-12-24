#!/usr/bin/env bash
# Only for the ephemeral PostgreSQL service of Academy CI. Never a production backup command.
set -euo pipefail
umask 077
if [[ "${GITHUB_ACTIONS:-}" != true || ! "${RESTORE_CI_CONTAINER_ID:-}" =~ ^[0-9a-f]{64}$ ]]; then
  echo "Refusing: requires the ephemeral Academy CI PostgreSQL service container ID." >&2
  exit 2
fi
cid="$RESTORE_CI_CONTAINER_ID"
if [[ "$(docker inspect --format '{{.Config.Image}}' "$cid")" != postgres:16-alpine ]]; then
  echo "Refusing: unexpected PostgreSQL service image." >&2
  exit 2
fi
# Use only the container's local Unix socket; no DATABASE_URL or remote target.
psql_ci() { docker exec -i "$cid" psql -X -w -U academy_ci -v ON_ERROR_STOP=1 "$@"; }
if [[ "$(psql_ci -d academy_test -Atc "SELECT current_user || '|' || current_database() || '|' || (inet_server_addr() IS NULL)::text || '|' || (current_setting('server_version_num')::int / 10000)::text")" != 'academy_ci|academy_test|true|16' ]]; then
  echo "Refusing: expected the disposable Academy PostgreSQL 16 service." >&2
  exit 2
fi
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
tmp="$(mktemp -d)"
token="$(basename "$tmp" | tr -cd 'a-zA-Z0-9' | tr '[:upper:]' '[:lower:]')"
[[ -n "$token" ]] || exit 2
created=()
cleanup() {
  local status=$?
  for database in "${created[@]}"; do
    if ! docker exec "$cid" dropdb -w -U academy_ci --if-exists "$database"; then
      echo "Disposable database cleanup failed; CI service will be destroyed." >&2
      status=1
    fi
  done
  rm -rf -- "$tmp"
  exit "$status"
}
trap cleanup EXIT
# pg_dump may emit a fresh random psql restrict key. Strip only those two
# protective meta-command lines for comparison, not actual SQL or constraints.
schema_dump() {
  docker exec "$cid" pg_dump -w -U academy_ci --schema-only --no-owner --no-privileges -d "$1" |
    sed -e '/^\\restrict /d' -e '/^\\unrestrict /d'
}
base_migrations=(001_academy 002_exam_attempt 003_lesson_workbook 004_private_exam_bank 005_program_awards 006_exam_ticket_once 007_lesson_revisions)
profiles=0
for profile in core orgs labs both; do
  orgs=false; labs=false
  [[ "$profile" != orgs && "$profile" != both ]] || orgs=true
  [[ "$profile" != labs && "$profile" != both ]] || labs=true
  src="academy_restore_src_${token}_${profile}"
  dst="academy_restore_dst_${token}_${profile}"
  for database in "$src" "$dst"; do
    # No IF NOT EXISTS or reuse. A collision fails and pre-existing data stays untouched.
    docker exec "$cid" createdb -w -U academy_ci --template=template0 "$database"
    created+=("$database")
  done
  migrations=("${base_migrations[@]}")
  if [[ "$orgs" == true ]]; then migrations+=(008_organizations); fi
  if [[ "$labs" == true ]]; then migrations+=(009_lab_portfolio); fi
  for migration in "${migrations[@]}"; do
    psql_ci -d "$src" -q < "$root/db/$migration.sql"
  done
  psql_ci -d "$src" -q -v orgs="$orgs" -v labs="$labs" < "$root/tests/fixtures/restore-seed.sql"
  # Custom logical archive, private runner-local file, never uploaded.
  started=$SECONDS
  docker exec "$cid" pg_dump -w -U academy_ci --format=custom -d "$src" > "$tmp/$profile.dump"
  [[ -s "$tmp/$profile.dump" ]]
  docker exec -i "$cid" pg_restore --list < "$tmp/$profile.dump" > "$tmp/$profile.toc"
  [[ -s "$tmp/$profile.toc" ]]
  docker exec -i "$cid" pg_restore -w -U academy_ci --exit-on-error --single-transaction --no-owner --no-privileges -d "$dst" < "$tmp/$profile.dump"
  elapsed=$((SECONDS-started))
  schema_dump "$src" > "$tmp/source.schema"
  schema_dump "$dst" > "$tmp/restored.schema"
  cmp -s "$tmp/source.schema" "$tmp/restored.schema" || { echo "Schema mismatch ($profile)" >&2; exit 1; }
  for database in "$src" "$dst"; do
    psql_ci -d "$database" -Atq < "$root/tests/fixtures/restore-snapshot.sql" > "$tmp/$database.rows"
  done
  cmp -s "$tmp/$src.rows" "$tmp/$dst.rows" || { echo "Row mismatch ($profile)" >&2; exit 1; }
  psql_ci -d "$dst" -q -v orgs="$orgs" -v labs="$labs" < "$root/tests/fixtures/restore-verify.sql"
  printf 'RESTORE_PROFILE_PASS profile=%s migrations=%s dump_restore_seconds=%s archive_bytes=%s\n' "$profile" "${#migrations[@]}" "$elapsed" "$(wc -c < "$tmp/$profile.dump" | tr -d ' ')"
  profiles=$((profiles+1))
done
[[ "$profiles" == 4 ]]
echo 'RESTORE_DRILL_PASS synthetic_profiles=4 production_restore_verified=false'
