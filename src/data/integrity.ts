import { releaseSchema, type ReleaseData } from './schema.ts';

export function validateRelease(input:unknown):ReleaseData{
 const d=releaseSchema.parse(input);
 const errors:string[]=[];
 const unique=(name:string,keys:string[])=>{const set=new Set<string>();for(const key of keys){if(set.has(key))errors.push(name+': duplicate '+key);set.add(key);}return set;};
 const ref=(set:Set<string>,key:string|null,label:string)=>{if(key!==null&&!set.has(key))errors.push(label+': unresolved '+key);};
 const refs=(set:Set<string>,keys:string[],label:string)=>keys.forEach(k=>ref(set,k,label));
 const source=unique('source',d.sources.map(v=>v.id));
 const records=unique('revision',d.catalog.map(v=>v.revisionId));
 unique('record revision',d.catalog.map(v=>JSON.stringify([v.id,v.revision])));
 unique('review',d.reviews.map(v=>v.id));
 const factors=unique('factor version',d.factors.map(v=>v.versionId));
 unique('factor revision',d.factors.map(v=>JSON.stringify([v.factorId,v.version])));
 const geos=unique('geography',d.geography.map(v=>v.id));
 unique('taxonomy',d.taxonomy.map(v=>v.kind+':'+v.id));
 const subjects=new Set(d.taxonomy.filter(v=>v.kind==='subject').map(v=>v.id));
 const units=new Map(d.taxonomy.filter(v=>v.kind==='unit').map(v=>[v.id,v]));
 const unitIds=new Set(units.keys());
 const indicators=new Map(d.taxonomy.filter(v=>v.kind==='indicator').map(v=>[v.id,v]));
 const indicatorIds=new Set(indicators.keys());
 const presets=unique('preset',d.presets.map(v=>v.id));
 const scenarios=unique('scenario',d.scenarios.map(v=>v.id));
 unique('component',d.components.map(v=>v.id));unique('component slug',d.components.map(v=>v.slug));
 unique('case',d.cases.map(v=>v.id));unique('case slug',d.cases.map(v=>v.slug));
 const sourceMap=new Map(d.sources.map(v=>[v.id,v]));
 const factorMap=new Map(d.factors.map(v=>[v.versionId,v]));
 const presetMap=new Map(d.presets.map(v=>[v.id,v]));
 const recordMap=new Map(d.catalog.map(v=>[v.revisionId,v]));
 const cycles=(name:string,links:Map<string,string[]>)=>{const visited=new Set<string>(),stack=new Set<string>();function visit(k:string){if(stack.has(k)){errors.push(name+': cycle at '+k);return;}if(visited.has(k))return;stack.add(k);for(const n of links.get(k)??[])visit(n);stack.delete(k);visited.add(k);}for(const k of links.keys())visit(k);};
 for(const v of d.catalog){ref(source,v.sourceId,'catalog source');refs(geos,v.geographyIds,'record geography');refs(subjects,v.subjectIds,'record subject');refs(records,v.dependencies,'record dependency');if(v.value!==null&&(v.sourceId===null||!v.sourceLocator))errors.push('numeric record missing source/locator: '+v.revisionId);}
 cycles('research dependency',new Map(d.catalog.map(v=>[v.revisionId,v.dependencies])));
 for(const v of d.reviews)ref(records,v.revisionId,'review revision');
 for(const v of d.geography)ref(geos,v.parentId,'geo parent');
 cycles('geography',new Map(d.geography.map(v=>[v.id,v.parentId?[v.parentId]:[]])));
 for(const v of d.taxonomy){if(v.kind==='subject')ref(subjects,v.parentId,'subject parent');if(v.kind==='indicator'){ref(unitIds,v.unitId,'indicator unit');if(units.get(v.unitId)?.dimension!==v.dimension)errors.push('indicator unit dimension mismatch: '+v.id);}}
 cycles('taxonomy',new Map(d.taxonomy.filter(v=>v.kind==='subject').map(v=>[v.id,v.parentId?[v.parentId]:[]])));
 const active=new Set<string>(),identity=new Map<string,string>();
 for(const v of d.factors){
  ref(source,v.sourceId,'factor source');refs(records,v.researchRevisionIds,'factor lineage');ref(geos,v.geography,'factor geography');ref(scenarios,v.scenarioId,'factor scenario');ref(unitIds,v.numeratorUnit,'factor numerator');ref(unitIds,v.denominatorUnit,'factor denominator');ref(indicatorIds,v.indicator,'factor indicator');
  const src=sourceMap.get(v.sourceId),ind=indicators.get(v.indicator);
  if(src?.reuseStatus!=='approved')errors.push('factor source reuse not approved: '+v.versionId);
  if(src?.authorityRank===null)errors.push('factor source authority unclassified: '+v.versionId);
  if(src&&src.authorityRank!==null&&v.priorityRank<src.authorityRank)errors.push('priority exceeds authority: '+v.versionId);
  if(v.grade==='A'&&src?.authorityRank!==1)errors.push('grade A requires rank 1 source: '+v.versionId);
  if(v.researchRevisionIds.length===0)errors.push('factor needs research lineage: '+v.versionId);
  if(v.researchRevisionIds.some(k=>recordMap.get(k)?.admission==='blocked'))errors.push('factor uses blocked research: '+v.versionId);
  if(ind&&units.get(v.numeratorUnit)?.dimension!==ind.dimension)errors.push('factor numerator dimension mismatch: '+v.versionId);
  if(v.signConvention==='credit'&&!ind?.isImpact)errors.push('credit must be impact indicator: '+v.versionId);
  const scope=JSON.stringify([v.logicalKey,v.geography,v.region,v.scenarioId]);
  const signature=JSON.stringify([scope,v.indicator,v.numeratorUnit,v.denominatorUnit,v.technology,v.boundary.stage]);
  if(identity.has(v.factorId)&&identity.get(v.factorId)!==signature)errors.push('factor identity scope drift: '+v.factorId);
  identity.set(v.factorId,signature);
  if(v.status==='active'){if(active.has(scope))errors.push('conflicting active scope: '+scope);active.add(scope);}
 }
 for(const v of d.components){ref(subjects,v.subjectId,'component subject');refs(records,v.evidenceRevisionIds,'component evidence');for(const section of v.sections)refs(records,section.evidenceRevisionIds,'section evidence');}
 for(const v of d.presets){
  ref(unitIds,v.functionalUnit.unit,'functional unit');unique('preset activity '+v.id,v.activities.map(a=>a.id));
  for(const a of v.activities){ref(subjects,a.subjectId,'activity subject');ref(unitIds,a.unit,'activity unit');ref(factors,a.factorVersionId,'activity factor');if(a.module!==a.boundary.stage)errors.push('activity module mismatch: '+a.id);const f=a.factorVersionId?factorMap.get(a.factorVersionId):undefined;if(f&&(f.status!=='active'||f.boundary.stage!==a.module||units.get(f.denominatorUnit)?.dimension!==units.get(a.unit)?.dimension))errors.push('incompatible pinned factor: '+a.id);}
 }
 for(const v of d.scenarios){ref(presets,v.basePresetId,'scenario preset');const p=v.basePresetId?presetMap.get(v.basePresetId):undefined;const activityIds=new Set(p?.activities.map(a=>a.id)??[]);unique('trajectory '+v.id,v.trajectory.map(t=>JSON.stringify([t.seriesKey,t.year])));for(const o of v.overrides){ref(activityIds,o.activityId,'override activity');ref(unitIds,o.unit,'override unit');}for(const t of v.trajectory){ref(factors,t.factorVersionId,'trajectory factor');const f=factorMap.get(t.factorVersionId);if(f&&(f.scenarioId!==v.id||f.referencePeriod.year!==t.year))errors.push('trajectory scope/year mismatch: '+t.factorVersionId);}}
 for(const v of d.cases){refs(records,v.evidenceRevisionIds,'case evidence');refs(factors,v.factorVersionIds,'case factor');const r=v.receipt;if(r){ref(presets,r.presetId,'receipt preset');ref(scenarios,r.scenarioId,'receipt scenario');const p=presetMap.get(r.presetId);const acts=new Set(p?.activities.map(a=>a.id)??[]);for(const use of r.factorUses){ref(factors,use.versionId,'receipt factor');ref(acts,use.activityId,'receipt activity');ref(unitIds,use.unit,'receipt unit');ref(indicatorIds,use.indicator,'receipt indicator');const f=factorMap.get(use.versionId);if(f&&(f.value!==use.factorValue||f.indicator!==use.indicator||f.boundary.stage!==use.module||f.numeratorUnit!==use.unit))errors.push('receipt factor snapshot mismatch: '+use.versionId);}for(const s of r.stages){ref(indicatorIds,s.indicator,'stage indicator');ref(unitIds,s.unit,'stage unit');}}}
 if(errors.length)throw new Error('Release integrity failed:\n'+errors.join('\n'));
 return d;
}
