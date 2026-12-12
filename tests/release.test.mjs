import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
test('starter release is deterministic and manifest is valid',()=>{execFileSync(process.execPath,['scripts/build-data.mjs']);const a=readFileSync('public/data/manifest.json','utf8');execFileSync(process.execPath,['scripts/build-data.mjs']);assert.equal(a,readFileSync('public/data/manifest.json','utf8'));execFileSync(process.execPath,['scripts/check-data.mjs']);assert.equal(JSON.parse(a).status,'starter');});
