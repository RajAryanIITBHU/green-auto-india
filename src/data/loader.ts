import { manifestSchema, researchRecordSchema, type ReleaseManifest } from './schema';
import { z } from 'zod';
let pinned:Promise<ReleaseManifest>|undefined;
const cache=new Map<string,Promise<unknown>>();
async function json(path:string){const response=await fetch(path);if(!response.ok)throw new Error('Data unavailable: '+path);return response.json();}
export function loadRelease(){if(!pinned){pinned=json('/data/manifest.json').then(value=>{const m=manifestSchema.parse(value);if(m.basePath!==`/data/releases/${m.releaseId}/`)throw new Error('Inconsistent release path');return m;}).catch(error=>{pinned=undefined;throw error;});}return pinned;}
export async function loadCollection<T>(name:string,schema:z.ZodType<T>):Promise<T>{const m=await loadRelease();if(!/^[a-z_]+\.json$/.test(name)||!Object.hasOwn(m.files,name))throw new Error('Unknown collection');const path=m.basePath+name;if(!cache.has(path)){cache.set(path,json(path).catch(error=>{cache.delete(path);throw error;}));}return schema.parse(await cache.get(path));}
export const loadCatalog=()=>loadCollection('catalog.json',z.array(researchRecordSchema));
