import test from 'node:test';
import assert from 'node:assert/strict';
import {directGenerationCo2} from '../src/engine/direct.ts';
test('bounded direct-generation example in kg CO2',()=>assert.equal(directGenerationCo2({distanceKm:225000,generatedKwhPerKm:.15,directKgCo2PerKwh:.675}),22781.25));
test('reject negative and nonfinite inputs',()=>{for(const x of [-1,NaN,Infinity])assert.throws(()=>directGenerationCo2({distanceKm:x,generatedKwhPerKm:.15,directKgCo2PerKwh:.675}),RangeError)});
test('zero is valid when explicitly supplied',()=>assert.equal(directGenerationCo2({distanceKm:0,generatedKwhPerKm:.15,directKgCo2PerKwh:.675}),0));

test('companion report fixed-grid operational arithmetic',()=>{const rate=.6*.142+.4*.1225;assert.ok(Math.abs(rate*225000-30195)<1e-8);assert.ok(Math.abs(directGenerationCo2({distanceKm:225000,generatedKwhPerKm:rate,directKgCo2PerKwh:.675})-20381.625)<1e-8)});
