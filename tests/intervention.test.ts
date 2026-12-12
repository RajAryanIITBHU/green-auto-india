import test from 'node:test';import assert from 'node:assert/strict';import {intervention} from '../src/engine/intervention.ts';
test('operational efficiency',()=>{const r=intervention(30000,.675,.2);assert.equal(r.baseline,20250);assert.equal(r.scenario,16200);assert.equal(r.saving,4050)});
test('invalid reduction',()=>{assert.throws(()=>intervention(100,.675,1.1),RangeError)});
