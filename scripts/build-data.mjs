import {mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const collections=['sources','catalog','reviews','factors','taxonomy','geography','components','presets','scenarios','cases'];
// Starter only: do not publish private research or unreviewed factors automatically.
const content=Object.fromEntries(collections.map(name=>[`${name}.json`,JSON.stringify([],null,2)+'\n']));
const digest=s=>createHash('sha256').update(s).digest('hex');
const releaseId='starter-'+digest(JSON.stringify(content)).slice(0,16);
const basePath=`/data/releases/${releaseId}/`;
const root=new URL('../public'+basePath,import.meta.url);
await mkdir(root,{recursive:true});
for(const [file,body] of Object.entries(content))await writeFile(new URL(file,root),body);
const manifest={schemaVersion:'1.0.0',releaseId,basePath,status:'starter',files:Object.fromEntries(Object.entries(content).map(([name,body])=>[name,{sha256:digest(body),count:0}]))};
await writeFile(new URL('../public/data/manifest.json',import.meta.url),JSON.stringify(manifest,null,2)+'\n');
console.log(`Built ${releaseId}: ${collections.length} empty starter collections`);
