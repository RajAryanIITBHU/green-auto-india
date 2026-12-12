import { readFile } from 'node:fs/promises';
import { manifestSchema, collectionNames } from '../src/data/schema.ts';
import { validateRelease } from '../src/data/integrity.ts';
const base=new URL('../public/data/',import.meta.url);
const m=manifestSchema.parse(JSON.parse(await readFile(new URL('manifest.json',base),'utf8')));
const data=Object.fromEntries(await Promise.all(collectionNames.map(async n=>[n,JSON.parse(await readFile(new URL('releases/'+m.releaseId+'/'+n+'.json',base),'utf8'))])));
validateRelease(data);
console.log('All ten typed collection contracts and cross-references verified');
