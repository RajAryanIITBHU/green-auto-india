import { manifestSchema, collectionSchemas, type CollectionName, type CollectionData, type ReleaseManifest } from './schema';
let pinned:Promise<ReleaseManifest>|undefined;
const cache=new Map<string,Promise<unknown>>();
async function readJson(path:string){const response=await fetch(path);if(!response.ok)throw new Error('Data unavailable: '+path);return response.json();}
export function loadRelease(){if(!pinned){pinned=readJson('/data/manifest.json').then(value=>manifestSchema.parse(value)).catch(error=>{pinned=undefined;throw error;});}return pinned;}
export async function loadCollection<K extends CollectionName>(name:K):Promise<CollectionData<K>>{
 const m=await loadRelease();const filename=name+'.json';const entry=m.files[filename];if(!entry)throw new Error('Unknown collection');
 const path=m.basePath+filename;
 if(!cache.has(path)){cache.set(path,readJson(path).catch(error=>{cache.delete(path);throw error;}));}
 try{const result=collectionSchemas[name].parse(await cache.get(path));if(result.length!==entry.count)throw new Error('Release collection count mismatch: '+name);return result as CollectionData<K>;}catch(error){cache.delete(path);throw error;}
}
export const loadCatalog=()=>loadCollection('catalog');
