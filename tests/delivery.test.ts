import test from 'node:test';
import assert from 'node:assert/strict';
import {deliveryEnergy} from '../src/engine/delivery.ts';
test('30 MWh battery demand with 10% loss and 90% efficiency',()=>{const r=deliveryEnergy(30000,.1,.9,.675);assert.ok(Math.abs(r.generationKwh-37037.037037)<.001);assert.ok(Math.abs(r.kg-25000)<.001);assert.ok(Math.abs(r.batteryFactor-5/6)<1e-10)});
test('zero losses preserve the generation boundary',()=>{assert.equal(deliveryEnergy(100,0,1,.675).kg,67.5)});
test('reject invalid losses and efficiencies',()=>{for(const [l,e] of [[1,.9],[-.1,.9],[.1,0],[.1,1.1]])assert.throws(()=>deliveryEnergy(30000,l,e,.675),RangeError)});
