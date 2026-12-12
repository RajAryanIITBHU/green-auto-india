import test from 'node:test';
import assert from 'node:assert/strict';
import {directGenerationCo2} from '../src/engine/direct.ts';
test('bounded direct-generation example in kg CO2',()=>assert.equal(directGenerationCo2({distanceKm:200000,generatedKwhPerKm:.15,directKgCo2PerKwh:.675}),20250));
test('reject negative and nonfinite inputs',()=>{for(const x of [-1,NaN,Infinity])assert.throws(()=>directGenerationCo2({distanceKm:x,generatedKwhPerKm:.15,directKgCo2PerKwh:.675}),RangeError)});
test('zero is valid when explicitly supplied',()=>assert.equal(directGenerationCo2({distanceKm:0,generatedKwhPerKm:.15,directKgCo2PerKwh:.675}),0));
