import type {ReleaseData} from '../data/schema.ts';
export type CountRow={label:string;count:number};
export type MatrixRow={label:string;counts:number[]};
export const grades=['A','B','C','D','Ungraded'] as const;
export const provenance=['Observed','Modeled','Proxy','Projected','Unknown'] as const;
export const admission=['candidate','approved','reference-only','blocked'] as const;
const labels=['Battery','Freight & end-of-life','Water & PM','Vehicles','Materials','Grid & energy','Manufacturing'];
export const snapshot={
 gradeMatrix:labels.map((label,i)=>({label,counts:[[0,161,0,0,51],[0,92,33,0,52],[0,50,0,0,126],[0,99,0,0,72],[0,41,8,0,101],[0,82,3,0,28],[0,3,0,0,26]][i]})),
 admissionMatrix:[{label:'Candidates',counts:[0,286,12,0,35]},{label:'Reference-only',counts:[0,242,32,0,405]},{label:'Blocked',counts:[0,0,0,0,16]}],
 geo:[{label:'India (exact label)',count:329},{label:'Other Indian contexts',count:238},{label:'Europe-labelled',count:44},{label:'Other / mixed / proxy',count:417}],
 years:[{label:'2019 or earlier',count:15},{label:'2020–2024',count:31},{label:'2025–2026',count:11},{label:'2027 or later',count:16}],
 indicators:[{label:'Material mass',count:88},{label:'Water-consumption',count:73},{label:'GWP100',count:47},{label:'PM2.5 mass',count:40},{label:'GWP',count:40},{label:'Direct CO₂ generation',count:37}],
 provenanceMatrix:labels.map((label,i)=>({label,counts:[[0,176,28,8,0],[0,98,50,12,17],[3,162,8,3,0],[13,98,41,19,0],[6,49,95,0,0],[37,53,3,20,0],[0,3,14,0,12]][i]})),
 verification:[{label:'Primary verified',count:951},{label:'Derived recomputed',count:39},{label:'Unresolved',count:32},{label:'Indirect support',count:4},{label:'Mismatch',count:2}],
 provenanceCounts:[{label:'Modeled',count:639},{label:'Proxy',count:239},{label:'Projected',count:62},{label:'Observed',count:59},{label:'Unclassified',count:29}],
 authority:[{label:'Independent / industry / OEM',count:294},{label:'Peer-reviewed research',count:288},{label:'International public / national lab',count:263},{label:'Indian official',count:128},{label:'Indian public / commissioned',count:22},{label:'Secondary / analyst-derived',count:4},{label:'Unclassified',count:29}],
 inventory:[{label:'Grade A',count:8},{label:'Grade B',count:7},{label:'Grade C',count:2},{label:'Grade D',count:2},{label:'Ungraded',count:17}],
 total:1028,proposedA:0,proposedD:0,proposedB:528,candidateB:286,proposedC:44,ungraded:456,candidates:333,final:0,india:567,europe:44,indicatorCount:96,tagged:29,blocked:16,manufacturingCandidates:0,manufacturingTotal:29,materialCandidates:6,materialTotal:150
};
export type Observation={id:string;revisionId:string;name:string;workstream:string;geo:string;year:number|null;singleYear:boolean;grade:string;finalGrade:string|null;admission:string;indicator:string;module:string;provenance:string;verification:string;authority:string};
export type Filters={workstream:string;geo:string;year:string;admission:string;grade:string};
export const emptyFilters:Filters={workstream:'',geo:'',year:'',admission:'',grade:''};
const title=(v:string)=>v.replaceAll('_',' ').replace(/^./,s=>s.toUpperCase());
const provenanceLabel=(v:string)=>(({measured:'Observed',observed:'Observed',modeled:'Modeled',modelled:'Modeled',proxy:'Proxy',projected:'Projected'} as Record<string,string>)[v.toLowerCase()]??'Unknown');
export function toObservations(catalog:ReleaseData['catalog'],reviews:ReleaseData['reviews'],sources:ReleaseData['sources'],geography:ReleaseData['geography']):Observation[]{
 const latest=new Map<string,ReleaseData['catalog'][number]>();
 for(const r of catalog){if(!latest.has(r.id)||latest.get(r.id)!.revision<r.revision)latest.set(r.id,r);}
 const reviewMap=new Map<string,ReleaseData['reviews'][number]>();
 for(const r of reviews){const prior=reviewMap.get(r.revisionId);if(!prior||(r.reviewedAt??'')>(prior.reviewedAt??'')||((r.reviewedAt??'')===(prior.reviewedAt??'')&&r.id>prior.id))reviewMap.set(r.revisionId,r);}
 const geoMap=new Map(geography.map(g=>[g.id,g.name])),sourceMap=new Map(sources.map(s=>[s.id,s.authorityRank]));
 return [...latest.values()].map(r=>{const review=reviewMap.get(r.revisionId);return {id:r.id,revisionId:r.revisionId,name:r.name,workstream:r.workstream,geo:r.geographyIds.map(g=>geoMap.get(g)??g).sort().join(' / ')||'Unspecified',year:r.referencePeriod.year,singleYear:r.rawReferencePeriod? /^\d{4}$/.test(r.rawReferencePeriod):r.referencePeriod.year!==null&&r.referencePeriod.endYear===null,grade:review?.proposedGrade??'Ungraded',finalGrade:review?.finalGrade??null,admission:r.admission,indicator:r.indicator,module:r.rawModule||r.boundary.stage,provenance:provenanceLabel(r.provenance),verification:title(r.verificationStatus),authority:r.sourceAuthorityRank!==undefined?(r.sourceAuthorityRank===null?'Unclassified':'Authority rank '+r.sourceAuthorityRank):r.sourceId&&sourceMap.get(r.sourceId)!=null?'Authority rank '+sourceMap.get(r.sourceId):'Unclassified'};});
}
export function filterObservations(rows:readonly Observation[],f:Filters){return rows.filter(r=>(!f.workstream||r.workstream===f.workstream)&&(!f.geo||r.geo===f.geo)&&(!f.year||(f.year==='unknown'?r.year===null:String(r.year)===f.year))&&(!f.admission||r.admission===f.admission)&&(!f.grade||r.grade===f.grade));}
export function counts(rows:readonly Observation[],key:keyof Observation):CountRow[]{const map=new Map<string,number>();for(const r of rows){const k=String(r[key]??'Unspecified');map.set(k,(map.get(k)??0)+1);}return [...map].map(([label,count])=>({label,count})).sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label));}
export function matrix(rows:readonly Observation[],group:keyof Observation,key:keyof Observation,columns:readonly string[]):MatrixRow[]{return counts(rows,group).map(({label})=>({label,counts:columns.map(c=>rows.filter(r=>r[group]===label&&r[key]===c).length)}));}
function limitCounts(rows:CountRow[],limit:number){return rows.length<=limit?rows:[...rows.slice(0,limit),{label:'Other recorded labels',count:rows.slice(limit).reduce((n,r)=>n+r.count,0)}];}
export function summarize(rows:readonly Observation[]){
 const count=(p:(r:Observation)=>boolean)=>rows.filter(p).length;
 return {total:rows.length,proposedA:count(r=>r.grade==='A'),proposedD:count(r=>r.grade==='D'),proposedB:count(r=>r.grade==='B'),candidateB:count(r=>r.grade==='B'&&r.admission==='candidate'),proposedC:count(r=>r.grade==='C'),ungraded:count(r=>r.grade==='Ungraded'),candidates:count(r=>r.admission==='candidate'),final:count(r=>r.finalGrade!==null),india:count(r=>r.geo==='India'),europe:count(r=>r.geo==='Europe'||r.geo==='EU'),indicatorCount:new Set(rows.map(r=>r.indicator).filter(v=>v!=='Unspecified')).size,tagged:count(r=>r.module!=='other'),blocked:count(r=>r.admission==='blocked'),manufacturingCandidates:count(r=>r.workstream.toLowerCase()==='manufacturing'&&r.admission==='candidate'),manufacturingTotal:count(r=>r.workstream.toLowerCase()==='manufacturing'),materialCandidates:count(r=>r.workstream.toLowerCase()==='materials'&&r.admission==='candidate'),materialTotal:count(r=>r.workstream.toLowerCase()==='materials'),
 gradeMatrix:matrix(rows,'workstream','grade',grades),admissionMatrix:admission.map(a=>({label:({candidate:'Candidates',approved:'Approved','reference-only':'Reference-only',blocked:'Blocked'})[a],counts:grades.map(g=>count(r=>r.admission===a&&r.grade===g))})).filter(r=>r.counts.some(n=>n>0)),geo:limitCounts(counts(rows,'geo'),8),years:[{label:'2019 or earlier',count:count(r=>r.singleYear&&r.year!==null&&r.year<=2019)},{label:'2020–2024',count:count(r=>r.singleYear&&r.year!==null&&r.year>=2020&&r.year<=2024)},{label:'2025–2026',count:count(r=>r.singleYear&&r.year!==null&&r.year>=2025&&r.year<=2026)},{label:'2027 or later',count:count(r=>r.singleYear&&r.year!==null&&r.year>=2027)}],indicators:counts(rows,'indicator').filter(r=>r.label!=='Unspecified').slice(0,6),provenanceMatrix:matrix(rows,'workstream','provenance',provenance),verification:counts(rows,'verification'),provenanceCounts:counts(rows,'provenance'),authority:counts(rows,'authority'),inventory:snapshot.inventory};
}
export function exportObservations(rows:readonly Observation[]){const keys=['id','revisionId','name','workstream','geo','year','grade','finalGrade','admission','indicator','module','provenance','verification','authority'] as const;const escape=(v:unknown)=>{let s=String(v??'');if(/^[\s]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};return [keys.join(','),...rows.map(r=>keys.map(k=>escape(r[k])).join(','))].join('\r\n');}

export function observationFacet(rows:readonly Observation[],filters:Filters,key:keyof Filters){
 const matching=filterObservations(rows,{...filters,[key]:''});
 const counts=new Map<string,number>();
 for(const row of matching){const value=key==='year'?String(row.year??'unknown'):row[key];counts.set(value,(counts.get(value)??0)+1);}
 const options=[...counts.keys()].sort((a,b)=>key==='year'?(Number(b)||0)-(Number(a)||0)||a.localeCompare(b):a.localeCompare(b));
 if(filters[key]&&!counts.has(filters[key])){options.push(filters[key]);counts.set(filters[key],0);}
 return {options,counts};
}
