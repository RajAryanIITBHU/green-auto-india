import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const base=new URL('../public/data/',import.meta.url);
const m=JSON.parse(await readFile(new URL('manifest.json',base),'utf8'));
assert.equal(m.schemaVersion,'1.0.0');assert.match(m.releaseId,/^[a-z0-9-]+$/);assert.equal(m.basePath,`/data/releases/${m.releaseId}/`);
assert.deepEqual(Object.keys(m.files).sort(),['sources','catalog','reviews','factors','taxonomy','geography','components','presets','scenarios','cases'].map(s=>s+'.json').sort());
for(const [file,entry] of Object.entries(m.files)){const buf=await readFile(new URL(`releases/${m.releaseId}/${file}`,base));assert.equal(createHash('sha256').update(buf).digest('hex'),entry.sha256);const data=JSON.parse(buf.toString());assert.ok(Array.isArray(data));assert.equal(data.length,entry.count);}
console.log('Release manifest, collection hashes and counts verified');
