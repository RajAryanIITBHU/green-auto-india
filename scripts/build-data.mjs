import {mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const collections=['sources','catalog','reviews','factors','taxonomy','geography','components','presets','scenarios','cases'];
const digest=s=>createHash('sha256').update(s).digest('hex');
const stable=(prefix,key)=>prefix+'-'+digest(key).slice(0,20);
const inputDir=new URL('../data/research-public/',import.meta.url);
const shards=(await readdir(inputDir)).filter(n=>/^part-\d+\.json$/.test(n)).sort();
const originalValues=JSON.parse(await readFile(new URL('../data/original-values.json',import.meta.url),'utf8'));
assert.equal(shards.length,originalValues.length);
const originalInput=(await Promise.all(shards.map(async (n,i)=>{
 const rows=JSON.parse(await readFile(new URL(n,inputDir),'utf8'));
 const restored=originalValues[i];
 assert.equal(rows.length,restored.values.length,'Numerical snapshot length mismatch: '+n);
 assert.equal(digest(rows.map(r=>r.id+'\t'+r.unit).join('\n')),restored.identitySha256,'Original record ID/unit sequence mismatch: '+n);
 return rows.map((r,j)=>{
 const value=restored.values[j];
 assert.ok(Number.isFinite(value),'Original value missing: '+r.id);
 if(r.value!==null)assert.equal(r.value,value,'Existing value differs from original: '+r.id);
 return {...r,value,valueStatus:'available'};
 });
}))).flat();
assert.equal(originalInput.length,1028,'Initial consolidated release must include every source record');
const supplement=JSON.parse(await readFile(new URL('../data/teri-creta-diesel-supplement.json',import.meta.url),'utf8'));
assert.equal(supplement.length,3);
assert.ok(supplement.every(r=>r.admission==='reference-only'&&r.valueStatus==='available'&&Number.isFinite(r.value)));
const input=[...originalInput,...supplement];
const eol=JSON.parse(await readFile(new URL('../data/eol-2026-12-13-supplement.json',import.meta.url),'utf8'));
assert.equal(new Set(input.map(r=>r.id)).size,input.length,'Duplicate input IDs');
const audit=JSON.parse(await readFile(new URL('../data/audit-2026-12-13.json',import.meta.url),'utf8'));
assert.equal(audit.records.length,input.length,'Audit coverage mismatch');
const auditMap=new Map(audit.records.map(r=>[r.id,r]));
assert.equal(auditMap.size,input.length,'Duplicate audit IDs');
assert.equal(digest(input.map(r=>r.id).sort().join('\n')),audit.identitySha256,'Audit record identity mismatch');
assert.equal(eol.length,78,'EoL supplement count');
for(const r of eol){assert.ok(!auditMap.has(r.id)&&Number.isFinite(r.value)&&r.admission==='reference-only','Invalid EoL record '+r.id);auditMap.set(r.id,{id:r.id,grade:r.ai_proposed_grade,admission:r.admission,auditStatus:r.auditStatus});}
input.push(...eol);
assert.equal(new Set(input.map(r=>r.id)).size,input.length,'Duplicate merged record IDs');
for(const r of input){
 const a=auditMap.get(r.id);
 assert.ok(a&&['A','B','C','D'].includes(a.grade)&&['candidate','reference-only','blocked'].includes(a.admission)&&typeof a.auditStatus==='string'&&a.auditStatus.trim(),'Invalid audit record: '+r.id);
 assert.ok(a.grade!=='D'||['reference-only','blocked'].includes(a.admission),'Grade D cannot be a calculation candidate: '+r.id);
 r.ai_proposed_grade=a.grade;
 r.admission=a.admission;
 r.ai_grade_reason='Audit 2026-12-13: Grade '+a.grade+'; '+a.auditStatus+'. '+(a.grade==='D'?'Not eligible for calculation; not necessarily numerically false. ':'')+'Team sign-off remains pending. Original catalogue note: '+(r.ai_grade_reason||'Not recorded');
 if(a.grade==='D'||/pending|unresolved|conflict|inconsistency/i.test(a.auditStatus)&&!/team|grade/i.test(a.auditStatus))r.verification_status='unresolved';
 else if(/mirror|secondary|indexed|corroborat/i.test(a.auditStatus))r.verification_status='indirect_support';
 else if(/derived.*verified|recomputed/i.test(a.auditStatus)&&!/provisional/i.test(a.auditStatus))r.verification_status='derived_recomputed';
}
for(const [grade,count] of Object.entries({A:19,B:226,C:714,D:150}))assert.equal(input.filter(r=>r.ai_proposed_grade===grade).length,count,'Audit grade count: '+grade);
for(const [admission,count] of Object.entries({candidate:291,'reference-only':802,blocked:16}))assert.equal(input.filter(r=>r.admission===admission).length,count,'Audit admission count: '+admission);

const display={battery:'Battery','freight-eol':'Freight & end-of-life','water-pm':'Water & particulate matter',vehicles:'Vehicles',materials:'Materials','grid-energy':'Grid & energy',manufacturing:'Manufacturing'};
const unknown='Unspecified';
const val=s=>typeof s==='string'&&s.trim()?s.trim():unknown;
const rank=r=>/^[1-6]$/.test(String(r))?Number(r):null;
const knownStages=new Set(['A1','A2','A3','A1-A3','A4','A5','B1','B2','B3','B4','B5','B6','B7','C1','C2','C3','C4','C1-C4','D','A-C']);
function reference(r){
 const raw=r.data_year.trim();
 if(/^\d{4}$/.test(raw))return {basis:'year_unspecified',year:Number(raw),endYear:null};
 const fy=raw.match(/^(?:FY\s*)?(\d{4})[-–](\d{2}|\d{4})$/i);
 if(fy&&(/^FY/i.test(raw)||r.category==='grid_direct'&&/CEA|NITI/i.test(r.source_title)))return {basis:'fiscal_year_start',year:Number(fy[1]),endYear:null};
 return {basis:'unknown',year:null,endYear:null};
}
const data=Object.fromEntries(collections.map(n=>[n,[]]));
const sources=new Map(),geos=new Map(),subjects=new Map();
for(const r of input){
 assert.ok(Object.hasOwn(display,r.workstream),'Unexpected workstream '+r.workstream);
 assert.ok(['candidate','reference-only','blocked'].includes(r.admission),'No automatic approvals');
 assert.ok(['A','B','C','D'].includes(r.ai_proposed_grade),'Unexpected proposed grade');
 assert.ok(['available','withheld'].includes(r.valueStatus));
 const visible=r.valueStatus==='available';
 assert.ok(visible&&Number.isFinite(r.value),'Every catalogue value must be available');
 const url=new URL(r.url);assert.ok(['http:','https:'].includes(url.protocol)&&!url.username&&!url.password,'Invalid source URL');
 const sourceKey=JSON.stringify([r.source_title,r.url]),sourceId=stable('source',sourceKey);
 const prior=sources.get(sourceKey),rr=rank(r.source_authority_rank);
 if(!prior)sources.set(sourceKey,{id:sourceId,title:r.source_title,publisher:unknown,version:unknown,url:r.url,publicationYear:null,publicationDate:null,authorityRank:rr,reuseStatus:'unknown',reuseNote:'Recorded licence is retained per record. Independent rights review is pending; no calculation factor reuse approval is inferred.'});
 else if(prior.authorityRank!==rr)prior.authorityRank=null;
 const geoId=stable('geo',r.geography);
 if(!geos.has(r.geography)){const codes={India:'IN',USA:'US',China:'CN',Japan:'JP',Germany:'DE',France:'FR',UK:'GB',Canada:'CA',Australia:'AU',Global:'GLOBAL'};const code=codes[r.geography]??null;geos.set(r.geography,{id:geoId,name:r.geography,kind:code==='GLOBAL'?'global':code?'country':'aggregate',parentId:null,countryCode:code,coordinates:null,geometryRef:null,verificationStatus:'not_reviewed',note:'Original geography label; not an inferred measurement location.'});}
 const subjectId=stable('subject',r.workstream);
 if(!subjects.has(r.workstream))subjects.set(r.workstream,{kind:'subject',id:subjectId,label:display[r.workstream],parentId:null,subjectType:'workstream'});
 const revisionId=r.id+':1';
 data.catalog.push({id:r.id,revisionId,revision:1,name:val(r.name),workstream:display[r.workstream],rawWorkstream:r.workstream,category:val(r.category),value:r.value,valueStatus:r.valueStatus,unit:val(r.unit),indicator:val(r.indicator),sourceId,referencePeriod:reference(r),rawReferencePeriod:val(r.data_year),sourceLocator:r.locator||null,geographyIds:[geoId],subjectIds:[subjectId],dependencies:(r.dependencyIds??[]).map(id=>id+':1'),boundary:{stage:knownStages.has(r.module)?r.module:'other',description:val(r.boundary)},rawModule:r.module,provenance:val(r.provenance),recordOrigin:val(r.record_origin),method:visible?val(r.method):'Not included in this public metadata projection.',verificationStatus:r.verification_status,admission:r.admission,uncertainty:visible?val(r.uncertainty):'Not included in this public metadata projection.',licence:r.license,sourceAuthorityRank:rr,sourceAuthority:val(r.source_authority),assumptions:[],notes:['Original compiled numerical research result; 2026-12-13 audit grade and eligibility applied. Source licence retained; independent team review pending.']});
 data.reviews.push({id:'review-'+revisionId,revisionId,proposedGrade:r.ai_proposed_grade==='Ungraded'?null:r.ai_proposed_grade,finalGrade:null,verificationStatus:r.verification_status,decision:'pending',reviewStatus:'pending_team_review',priority:r.review_priority||null,requiredCheck:r.ai_required_check||null,publicEvidenceNote:val(r.ai_grade_reason),reviewedAt:null});
}
data.sources=[...sources.values()];
data.geography=[...geos.values()];
data.taxonomy=[...subjects.values(),...Array.from(knownStages,stage=>({kind:'module',id:stage,label:stage,inclusionRule:stage==='D'?'Report separately; outside A–C.':'Use only compatible explicitly documented boundaries.'}))];
// No approved factors, presets, cases, scenarios or component report content are invented.
const content=Object.fromEntries(collections.map(name=>[name+'.json',JSON.stringify(data[name])+'\n']));
const releaseId='research-'+digest(JSON.stringify(content)).slice(0,16);
const basePath='/data/releases/'+releaseId+'/';
const root=new URL('../public'+basePath,import.meta.url);
await mkdir(root,{recursive:true});
for(const [file,body] of Object.entries(content))await writeFile(new URL(file,root),body);
const manifest={schemaVersion:'1.0.0',releaseId,basePath,status:'published',files:Object.fromEntries(collections.map(name=>[name+'.json',{sha256:digest(content[name+'.json']),count:data[name].length}]))};
await writeFile(new URL('../public/data/manifest.json',import.meta.url),JSON.stringify(manifest,null,2)+'\n');
console.log('Built '+releaseId+': '+data.catalog.length+' records, '+data.sources.length+' sources, '+data.catalog.filter(r=>r.value!==null).length+' numerical values, '+data.factors.length+' approved factors');
