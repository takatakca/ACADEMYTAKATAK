#!/usr/bin/env bash
set -euo pipefail
base="$(cd "$(dirname "$0")" && pwd)"
export LAB_RUN=$(openssl rand -hex 16)
export PGPASSWORD=$(openssl rand -hex 24)
source "$base/bootstrap.sh"
trap stop_replicas EXIT
start_replicas
cd "$base"
node --input-type=module <<'NODE'
import {drill} from './drill.mjs';
import assert from 'node:assert/strict';
const rows=['save','erase'].map((kind,n)=>({run:process.env.LAB_RUN,kind,seq:n+1,key:'a'.repeat(64),scope:null}));
await drill(rows,async r=>assert.deepEqual([r.status,r.hold,r.reopen],['BLOCKED',true,false]));
NODE
