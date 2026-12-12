import {mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const collections=['sources','catalog','reviews','factors','taxonomy','geography','components','presets','scenarios','cases'];
const digest=s=>createHash('sha256').update(s).digest('hex');
const stable=(prefix,key)=>prefix+'-'+digest(key).slice(0,20);
const inputDir=new URL('../data/research-public/',import.meta.url);
const shards=(await readdir(inputDir)).filter(n=>/^part-\d+\.json$/.test(n)).sort();
const input=(await Promise.all(shards.map(async n=>JSON.parse(await readFile(new URL(n,inputDir),'utf8'))))).flat();
assert.equal(input.length,1028,'Initial consolidated release must include every source record');
assert.equal(new Set(input.map(r=>r.id)).size,input.length,'Duplicate input IDs');
const display={battery:'Battery','freight-eol':'Freight & end-of-life','water-pm':'Water & particulate matter',vehicles:'Vehicles',materials:'Materials','grid-energy':'Grid & energy',manufacturing:'Manufacturing'};
const allowed=new Set(['CC BY 4.0','CC BY 4.0 article and supplement','CC BY 4.0 dataset; source attribution Llamas-Orozco et al. 2023','CC BY article','CC BY 4.0 (Ember content footer; cite Ember).','CC BY 4.0 dataset']);
const citedFacts={"grid-energy-cea-v22-avg":0.675,"grid-energy-cea-v21-avg":0.71,"grid-energy-cea-v20-avg":0.727};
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
 assert.ok(['B','C','Ungraded'].includes(r.ai_proposed_grade),'Unexpected proposed grade');
 assert.ok(['available','withheld'].includes(r.valueStatus));
 const citedFact=Object.hasOwn(citedFacts,r.id);
 if(citedFact){assert.ok(r.verification_status==='primary_verified'&&r.locator&&r.unit==='kg CO2/kWh'&&r.admission==='candidate');r.value=citedFacts[r.id];r.valueStatus='available';r.method="Reported direct generation intensity, calculated ex post from generation and fuel data; t/MWh is numerically equivalent to kg/kWh.";r.uncertainty="No quantitative confidence interval reported; plant data and fuel assumptions affect precision.";}
 const visible=r.valueStatus==='available';
 if(visible){assert.ok((citedFact||allowed.has(r.license))&&['primary_verified','derived_recomputed'].includes(r.verification_status)&&r.admission!=='blocked'&&Number.isFinite(r.value)&&r.locator,'Numeric publication gate');}
 else assert.equal(r.value,null,'Withheld values must not be present in source shards');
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
 data.catalog.push({id:r.id,revisionId,revision:1,name:val(r.name),workstream:display[r.workstream],rawWorkstream:r.workstream,category:val(r.category),value:r.value,valueStatus:r.valueStatus,unit:val(r.unit),indicator:val(r.indicator),sourceId,referencePeriod:reference(r),rawReferencePeriod:val(r.data_year),sourceLocator:r.locator||null,geographyIds:[geoId],subjectIds:[subjectId],dependencies:[],boundary:{stage:knownStages.has(r.module)?r.module:'other',description:val(r.boundary)},rawModule:r.module,provenance:val(r.provenance),recordOrigin:val(r.record_origin),method:visible?val(r.method):'Not included in this public metadata projection.',verificationStatus:r.verification_status,admission:r.admission,uncertainty:visible?val(r.uncertainty):'Not included in this public metadata projection.',licence:r.license,sourceAuthorityRank:rr,sourceAuthority:val(r.source_authority),assumptions:[],notes:[visible?(citedFact?'Individually cited factual result from the original research catalogue; not an approved calculation factor.':'Numerical value published on the basis of the recorded open licence and verification status; not an approved calculation factor.'):'Numerical value withheld pending rights or evidence review; not zero.']});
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
