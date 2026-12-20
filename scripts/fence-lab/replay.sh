#!/usr/bin/env bash
# Standalone isolated authority race. Full application exercise is in the private kit.
set -euo pipefail
umask 077
[[ $(id -u) != 0 && "$(postgres -V)" == *" 16."* ]]
cd "$(dirname "$0")"
unset PGHOSTADDR PGDATABASE PGSERVICE PGOPTIONS PGSSLMODE PGCLIENTENCODING DATABASE_URL
work=$(mktemp -d)
export PGHOST=127.0.0.1 PGUSER=labadmin PGPORT=25374
export PGPASSWORD=$(openssl rand -hex 24) LAB_RUN=$(openssl rand -hex 16)
export LEASE_A=$(openssl rand -hex 24) LEASE_B=$(openssl rand -hex 24) OBSERVER=$(openssl rand -hex 24)
printf '%s\n' "$PGPASSWORD" > "$work/pw"
initdb -U labadmin -D "$work/db" --locale=C -E UTF8 --pwfile="$work/pw" --auth-local=reject --auth-host=scram-sha-256 --data-checksums >/dev/null
trap 'if [[ -f "$work/db/postmaster.pid" ]]; then pg_ctl -D "$work/db" -m fast -w stop >/dev/null; fi' EXIT
pg_ctl -D "$work/db" -l "$work/db.log" -o "-c listen_addresses=127.0.0.1 -k '' -p 25374" -w start >/dev/null
createdb -T template0 authority
psql -d authority -Xqtw -v ON_ERROR_STOP=1 <<SQL
COMMENT ON DATABASE authority IS 'synthetic-authority-$LAB_RUN';
CREATE ROLE supervisor_a LOGIN PASSWORD '$LEASE_A';
CREATE ROLE supervisor_b LOGIN PASSWORD '$LEASE_B';
CREATE ROLE lab_observer LOGIN PASSWORD '$OBSERVER';
CREATE TABLE public.cutoffs(run text NOT NULL,through int PRIMARY KEY,digest text NOT NULL);
SQL
psql -d authority -Xqtw -v ON_ERROR_STOP=1 -v run="$LAB_RUN" -f authority.sql
node --input-type=module <<'NODE'
import pg from 'pg';
import assert from 'node:assert/strict';
import {contest} from './contest.mjs';
import {summary} from '../witness-lab/cutoff.mjs';
const {LAB_RUN:run,LEASE_A,LEASE_B,OBSERVER}=process.env;
const pair=['save','erase'].map((kind,i)=>({run,kind,seq:i+1,key:'a'.repeat(64),scope:null}));
const prior=summary(run,pair.slice(0,1)),required=summary(run,pair);
const admin=new pg.Client({database:'authority',ssl:false});
const observer=new pg.Client({database:'authority',user:'lab_observer',password:OBSERVER,ssl:false});
try{
 await admin.connect();await observer.connect();
 await admin.query('INSERT INTO cutoffs VALUES($1,1,$2)',[run,prior.digest]);
 let first=true,denied=0;
 const observe=async active=>{
  if(first)await observer.query('INSERT INTO fence.requirement VALUES(true,$1,2,$2,true)',[run,required.digest]);
  else await observer.query('UPDATE fence.requirement SET available=$1',[active]);
  first=false;
 };
 await contest({admin,run,prior,required,observe,credentials:[['supervisor_a',LEASE_A],['supervisor_b',LEASE_B]],
  deny:(label,reason)=>{denied++;console.log(label,reason);}});
 assert.equal(denied,11);
 assert.deepEqual((await admin.query('SELECT * FROM cutoffs ORDER BY through')).rows,[prior,required]);
 console.log('PASS two-decision synthetic authority, 11 refusals, no release');
}finally{await Promise.allSettled([admin.end(),observer.end()]);}
NODE
