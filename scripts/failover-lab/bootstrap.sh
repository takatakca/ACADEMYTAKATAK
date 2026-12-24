#!/usr/bin/env bash
# Source in the isolated runner before creating any application clients.
set -euo pipefail
umask 077
[[ $(id -u) != 0 && "$(postgres -V)" == *" 16."* && "$LAB_RUN" =~ ^[a-f0-9]{32}$ ]]
unset PGHOSTADDR PGSERVICE PGOPTIONS PGDATABASE PGSSLMODE PGPORT
export PGUSER=labadmin PGHOST=127.0.0.1
export LAB_FAIL_DIR=$(mktemp -d "$PWD/replicas.XXXXXXXX")
printf "%s\n" "*" > "$LAB_FAIL_DIR/.gitignore"
export NODE_A=$(openssl rand -hex 24) NODE_B=$(openssl rand -hex 24) LOCAL_HOLDER=$(openssl rand -hex 24)
base="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
printf '%s\n' "$PGPASSWORD" > "$LAB_FAIL_DIR/pass"
stop_replicas(){
 for port in 25491 25492 25493; do
  if [[ -f "$LAB_FAIL_DIR/$port/postmaster.pid" ]];then pg_ctl -D "$LAB_FAIL_DIR/$port" -w -m fast stop >/dev/null;fi
 done
}
rquery(){ psql -XqAtw -v ON_ERROR_STOP=1 -v run="$LAB_RUN" -p "$1" -d "$2" "${@:3}"; }
start_replicas(){
 for port in 25491 25492 25493; do
  local path="$LAB_FAIL_DIR/$port"
  initdb -U labadmin -D "$path" --locale=C -E UTF8 --pwfile="$LAB_FAIL_DIR/pass" --auth-local=reject --auth-host=scram-sha-256 --data-checksums >/dev/null
  pg_ctl -D "$path" -l "$path.log" -o "-c listen_addresses=127.0.0.1 -k '' -p $port" -w start >/dev/null
  [[ $(rquery "$port" postgres -c "SELECT inet_client_addr()='127.0.0.1' AND current_setting('listen_addresses')='127.0.0.1'") == t ]]
 done
 for port in 25491 25492;do
  createdb -T template0 -p "$port" authority
  rquery "$port" authority <<SQL
COMMENT ON DATABASE authority IS 'synthetic-authority-$LAB_RUN';
CREATE ROLE supervisor_a LOGIN PASSWORD '$LOCAL_HOLDER';
CREATE ROLE supervisor_b NOLOGIN;
CREATE ROLE lab_observer NOLOGIN;
SQL
 done
 rquery 25491 authority -c 'CREATE TABLE public.cutoffs(run text NOT NULL,through int PRIMARY KEY,digest text NOT NULL)'
 rquery 25491 authority -f "$base/../fence-lab/authority.sql"
 rquery 25491 authority -c "UPDATE fence.lease SET epoch=7 WHERE epoch=0"
 pg_dump -p 25491 -d authority -Fc -f "$LAB_FAIL_DIR/old.dump"
 createdb -T template0 -p 25493 registry
 rquery 25493 registry <<SQL
COMMENT ON DATABASE registry IS 'synthetic-registry-$LAB_RUN';
CREATE ROLE node_a LOGIN PASSWORD '$NODE_A';
CREATE ROLE node_b LOGIN PASSWORD '$NODE_B';
SQL
 rquery 25493 registry -f "$base/registry.sql"
}
