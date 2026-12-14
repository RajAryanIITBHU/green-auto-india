import test from 'node:test';
import assert from 'node:assert/strict';
import {DEFAULT_LIFETIME_KM,DEFAULT_LIFETIME_ELECTRICITY_KWH} from '../src/engine/reference-scenario.ts';
import {cumulativeImpact} from '../src/analytics/powertrain-comparison.ts';
test('default scenario is 225000 km with 33750 kWh demand',()=>{assert.equal(DEFAULT_LIFETIME_KM,225000);assert.equal(DEFAULT_LIFETIME_ELECTRICITY_KWH,33750)});
test('published use stage is scaled while pre-use stays fixed',()=>{assert.equal(cumulativeImpact({production:16000,use:24000},DEFAULT_LIFETIME_KM,150000),52000)});
