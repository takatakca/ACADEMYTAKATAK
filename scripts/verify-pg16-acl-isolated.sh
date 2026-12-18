#!/usr/bin/env bash
# Disposable service on the isolated diagnostic branch only. No remote DB or external archive.
set -euo pipefail
umask 077
[[ "$GITHUB_ACTIONS" == true && "$GITHUB_REPOSITORY" == takatakca/ACADEMYTAKATAK && "$GITHUB_REF" == refs/heads/fleet/academy-pg16-isolated-20261217 && "$GITHUB_EVENT_NAME" == push ]]
[[ "$CID" =~ ^[a-f0-9]{64}$ ]]
[[ $(docker inspect --format '{{.Config.Image}}' "$CID") == 'postgres:16-alpine@sha256:e7642ac3e515e24afb33f63eb6a21f3326e4c0ae6110129f5ef206ee48502c93' ]]
dir=$(mktemp -d)
service(){ docker exec -i "$CID" "$@"; }
sql(){ service psql -w -U academy_ci -XqAt -v ON_ERROR_STOP=1 -v orgs=true -v labs=true "$@"; }
[[ $(sql -d postgres -c 'SELECT inet_client_addr() IS NULL') == t ]]
sql -d postgres <<'SQL'
CREATE ROLE academy_reader NOLOGIN;
CREATE ROLE academy_owner NOLOGIN;
CREATE DATABASE fixture TEMPLATE template0 OWNER academy_owner;
CREATE DATABASE recovered TEMPLATE template0 OWNER academy_owner;
SQL
for f in db/00[1-9]_*.sql tests/fixtures/restore-seed.sql; do
 sql -d fixture -c 'SET ROLE academy_owner' -f - < "$f" >/dev/null
done
sql -d fixture -c 'SET ROLE academy_owner; GRANT SELECT ON academy_lesson_progress TO academy_reader'
[[ $(sql -d recovered -c "SELECT count(*) FROM pg_tables WHERE schemaname='public'") == 0 ]]
cd_from=$PWD
service pg_dump -w -U academy_ci -Fc -d fixture > "$dir/source.dump"
cd "$dir"
sha256sum source.dump | cut -d' ' -f1 > original.hash
cp source.dump retrieved.dump
[[ $(sha256sum retrieved.dump | cut -d' ' -f1) == $(cat original.hash) ]]
cp source.dump tampered.dump
printf x >>tampered.dump
[[ $(sha256sum tampered.dump | cut -d' ' -f1) != $(cat original.hash) ]]
service pg_restore -l < retrieved.dump > toc
grep -q ' ACL .*TABLE academy_lesson_progress ' toc
service pg_restore -w -U academy_ci --exit-on-error --single-transaction -d recovered < retrieved.dump
for db in fixture recovered; do
 sql -d "$db" -f - < "$cd_from/tests/fixtures/restore-snapshot.sql" > "$db.rows"
 service pg_dump -w -U academy_ci -s -d "$db" | sed -E '/^\\(un)?restrict /d' > "$db.schema"
 sql -d "$db" -c "SELECT relname,relkind,pg_get_userbyid(relowner),relacl FROM pg_class WHERE relnamespace='public'::regnamespace ORDER BY relname" > "$db.acl"
done
for item in rows schema acl; do cmp "fixture.$item" "recovered.$item"; done
[[ $(sql -d recovered -c 'SET ROLE academy_reader; SELECT count(*) FROM academy_lesson_progress') == 2 ]]
for query in 'UPDATE academy_lesson_progress SET course_slug=course_slug WHERE false' 'SELECT 1 FROM academy_exam_version LIMIT 0'; do
 if sql -d recovered -c "SET ROLE academy_reader; $query" 2>denied; then exit 1; fi
 grep -q 'permission denied for table' denied
done
sql -d recovered -f - < "$cd_from/tests/fixtures/restore-verify.sql"
service postgres --version
echo "synthetic=true production=false tables=$(sql -d recovered -c "SELECT count(*) FROM pg_tables WHERE schemaname='public'") acl=matched owner=matched rows=matched schema=matched tampered=rejected permitted=1 denied=2"
sha256sum retrieved.dump recovered.{rows,schema,acl}
