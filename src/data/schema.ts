import { z } from 'zod';

export const collectionNames=['sources','catalog','reviews','factors','taxonomy','geography','components','presets','scenarios','cases'] as const;
export type CollectionName=typeof collectionNames[number];
const id=z.string().min(1).regex(/^[A-Za-z0-9][A-Za-z0-9._:-]*$/);
const text=z.string().trim().min(1);
const number=z.number().finite();
const year=z.number().int().min(1).max(9999);
const ids=z.array(id);
const grade=z.enum(['A','B','C','D']);
const verification=z.enum(['primary_verified','derived_recomputed','indirect_support','unresolved','mismatch','not_reviewed']);
const admission=z.enum(['candidate','approved','reference-only','blocked']);
const stage=z.enum(['A1','A2','A3','A1-A3','A4','A5','B1','B2','B3','B4','B5','B6','B7','C1','C2','C3','C4','C1-C4','D','A-C','other']);
const json=z.json();
const notes=z.array(text);
const url=z.url({protocol:/^https?$/}).refine(v=>{const u=new URL(v);return !u.username&&!u.password;},'Credentials forbidden in source URLs');
const period=z.strictObject({basis:z.enum(['calendar_year','fiscal_year_start','model_year','scenario_year','period_start','year_unspecified','unknown']),year:year.nullable(),endYear:year.nullable()}).superRefine((v,c)=>{
  if(v.basis==='unknown'?(v.year!==null||v.endYear!==null):v.year===null)c.addIssue({code:'custom',message:'Year must agree with basis'});
  if(v.basis==='period_start'?(v.endYear===null||v.year===null||v.endYear<v.year):v.endYear!==null)c.addIssue({code:'custom',message:'Only ordered multiyear periods carry endYear'});
});
const boundary=z.strictObject({stage,description:text});
const interval={lower:number,upper:number,basis:text};
export const uncertaintySchema=z.discriminatedUnion('kind',[
 z.strictObject({kind:z.literal('unavailable'),reason:text}),
 z.strictObject({kind:z.literal('range'),...interval,meaning:z.enum(['reported_range','scenario_range','reference_spread'])}),
 z.strictObject({kind:z.literal('confidence_interval'),...interval,confidenceLevel:number.gt(0).lte(1)}),
 z.strictObject({kind:z.literal('percentile_interval'),...interval,lowerPercentile:number.min(0).max(100),upperPercentile:number.min(0).max(100)}),
 z.strictObject({kind:z.literal('standard_deviation'),standardDeviation:number.nonnegative(),basis:text})
]).superRefine((v,c)=>{
 if('lower' in v&&v.lower>v.upper)c.addIssue({code:'custom',message:'Unordered uncertainty bounds'});
 if(v.kind==='percentile_interval'&&v.lowerPercentile>=v.upperPercentile)c.addIssue({code:'custom',message:'Unordered percentiles'});
});
const fileEntry=z.strictObject({sha256:z.string().regex(/^[a-f0-9]{64}$/),count:z.number().int().nonnegative()});
export const manifestSchema=z.strictObject({schemaVersion:z.literal('1.0.0'),releaseId:z.string().regex(/^[a-z0-9-]+$/),basePath:z.string().regex(/^\/data\/releases\/[a-z0-9-]+\/$/),status:z.enum(['starter','published']),files:z.record(z.string(),fileEntry)}).superRefine((v,c)=>{
 if(v.basePath!=='/data/releases/'+v.releaseId+'/')c.addIssue({code:'custom',path:['basePath'],message:'Release path mismatch'});
 const expected=collectionNames.map(n=>n+'.json');
 if(Object.keys(v.files).length!==expected.length||expected.some(n=>!Object.hasOwn(v.files,n)))c.addIssue({code:'custom',path:['files'],message:'Manifest must list exactly ten canonical collections'});
});
export const sourceSchema=z.strictObject({id,title:text,publisher:text,version:text,url,publicationYear:year.nullable(),publicationDate:z.iso.date().nullable(),authorityRank:z.number().int().min(1).max(6).nullable(),reuseStatus:z.enum(['approved','restricted','unknown']),reuseNote:text}).superRefine((v,c)=>{
 if(v.publicationDate&&Number(v.publicationDate.slice(0,4))!==v.publicationYear)c.addIssue({code:'custom',message:'Source publication date/year mismatch'});
});
export const researchRecordSchema=z.strictObject({id,revisionId:id,revision:z.number().int().positive(),name:text,workstream:text,category:text,value:number.nullable(),unit:text,indicator:text,sourceId:id.nullable(),referencePeriod:period,sourceLocator:text.nullable(),geographyIds:ids,subjectIds:ids,dependencies:ids,boundary,provenance:text,recordOrigin:text,method:text,verificationStatus:verification,admission,uncertainty:text,licence:text,assumptions:notes,notes:notes,rawReferencePeriod:text.optional(),rawModule:z.string().optional(),rawWorkstream:text.optional(),sourceAuthorityRank:z.number().int().min(1).max(6).nullable().optional(),sourceAuthority:text.optional(),valueStatus:z.enum(['available','withheld','missing']).optional()}).superRefine((v,c)=>{if(v.valueStatus&&((v.valueStatus==='available')!==(v.value!==null)))c.addIssue({code:'custom',message:'Value visibility must agree with numeric value'});});
export const reviewSchema=z.strictObject({id,revisionId:id,proposedGrade:grade.nullable(),finalGrade:grade.nullable(),verificationStatus:verification,decision:z.enum(['pending','accepted','rejected']),reviewStatus:z.enum(['pending_team_review','reviewed']),priority:text.nullable(),requiredCheck:text.nullable(),publicEvidenceNote:text,reviewedAt:z.iso.date().nullable()}).superRefine((v,c)=>{
 if(v.finalGrade!==null&&(v.reviewStatus!=='reviewed'||v.decision!=='accepted'||v.reviewedAt===null))c.addIssue({code:'custom',message:'Final grade needs an accepted dated team review'});
});
const evidence=z.strictObject({status:z.enum(['primary_verified','derived_recomputed']),date:z.iso.date(),url,locator:text,publicNote:text});
export const factorSchema=z.strictObject({
 factorId:id,versionId:id,version:z.number().int().positive(),logicalKey:id,sourceId:id,researchRevisionIds:ids,
 value:number,numeratorUnit:id,denominatorUnit:id,indicator:id,geography:id,region:text,technology:text,referencePeriod:period,
 boundary,method:text,grade,provenance:z.enum(['measured','adapted','proxy','synthetic','modeled','projected']),
 recordOrigin:z.enum(['observed','calculated','modeled','projection','policy_target','analyst_derived','secondary_transcription']),
 priorityRank:z.number().int().min(1).max(6),selectionRationale:text,uncertainty:uncertaintySchema,sourcePrecision:text,assumptions:notes,scenarioId:id.nullable(),signConvention:z.enum(['burden','credit']),
 status:z.enum(['active','retired']),admission:z.literal('approved'),evidence,approval:z.strictObject({date:z.iso.date(),rationale:text})
}).superRefine((v,c)=>{
 const fail=(message:string)=>c.addIssue({code:'custom',message});
 if(v.grade==='D')fail('Grade D cannot be an approved factor');
 if(v.approval.date<v.evidence.date)fail('Approval cannot predate evidence verification');
 if(v.referencePeriod.basis==='unknown'&&(v.grade!=='C'||['measured','projected'].includes(v.provenance)||['observed','projection','policy_target'].includes(v.recordOrigin)))fail('Unknown year requires provisional grade C and compatible provenance');
 if(v.grade==='A'&&(v.geography!=='IN'||v.provenance!=='measured'||v.recordOrigin!=='observed'||v.priorityRank!==1||v.evidence.status!=='primary_verified'||v.referencePeriod.basis==='unknown'))fail('Grade A requires verified direct Indian official measured evidence; release review must establish current vintage');
 if(v.provenance==='measured'&&v.recordOrigin!=='observed')fail('Measured provenance must be observed');
 if(['policy_target','secondary_transcription'].includes(v.recordOrigin))fail('Targets and secondary transcriptions are not approved factors');
 if(v.recordOrigin==='analyst_derived'&&v.priorityRank!==6)fail('Analyst-derived factors require priority 6');
 if((v.provenance==='projected'||v.provenance==='synthetic')&&!v.scenarioId)fail('Projected/synthetic factors require a scenario');
 if((v.provenance==='projected')!==(v.recordOrigin==='projection'))fail('Projection provenance and origin must agree');
 if(v.signConvention==='credit'?(v.boundary.stage!=='D'||v.value>0):v.value<0)fail('Sign or Module D mismatch');
 if('lower' in v.uncertainty&&(v.signConvention==='credit'?v.uncertainty.upper>0:v.uncertainty.lower<0))fail('Uncertainty sign mismatch');
});
export const taxonomySchema=z.discriminatedUnion('kind',[
 z.strictObject({kind:z.literal('subject'),id,label:text,parentId:id.nullable(),subjectType:text}),
 z.strictObject({kind:z.literal('unit'),id,label:text,dimension:text,scale:number.positive()}),
 z.strictObject({kind:z.literal('indicator'),id,label:text,dimension:text,unitId:id,method:text,isImpact:z.boolean()}),
 z.strictObject({kind:z.literal('module'),id:stage,label:text,inclusionRule:text})
]);
export const geographySchema=z.strictObject({id,name:text,kind:z.enum(['country','region','state','city','site','aggregate','global']),parentId:id.nullable(),countryCode:z.string().regex(/^(?:[A-Z]{2}|GLOBAL)$/).nullable(),coordinates:z.tuple([number.min(-180).max(180),number.min(-90).max(90)]).nullable(),geometryRef:text.nullable(),verificationStatus:verification,note:text}).superRefine((v,c)=>{
 if(v.coordinates&&v.verificationStatus!=='primary_verified')c.addIssue({code:'custom',message:'Coordinates must be verified'});
});
export const componentSchema=z.strictObject({id,version:z.number().int().positive(),subjectId:id,slug:id,title:text,summary:text,boundary,sections:z.array(z.strictObject({title:text,body:text,evidenceRevisionIds:ids})),evidenceRevisionIds:ids,status:z.enum(['draft','published']),limitations:notes,referencePeriod:period});
export const activitySchema=z.strictObject({id,module:stage,subjectId:id.nullable(),label:text,amount:number.nonnegative().nullable(),unit:id,year:year.nullable(),required:z.boolean(),factorVersionId:id.nullable(),logicalKey:id.nullable(),consumptionBasis:text,boundary});
export const presetSchema=z.strictObject({id,version:z.number().int().positive(),powertrain:text,functionalUnit:z.strictObject({value:number.positive(),unit:id}),lifetimeKm:number.positive().nullable(),scope:text,assumptions:notes,activities:z.array(activitySchema),fullVehicleCoverage:z.boolean()});
export const scenarioSchema=z.strictObject({id,version:z.number().int().positive(),basePresetId:id.nullable(),title:text,kind:text,assumptions:notes,status:z.enum(['draft','published']),limitations:notes,overrides:z.array(z.strictObject({activityId:id.nullable(),parameterKey:id,value:json,unit:id.nullable()})),trajectory:z.array(z.strictObject({seriesKey:id,year,factorVersionId:id}))});
export const factorUseSchema=z.strictObject({activityId:id,versionId:id,amount:number.nonnegative(),factorValue:number,result:number,unit:id,module:stage,indicator:id});
export const stageResultSchema=z.strictObject({module:stage,indicator:id,value:number.nullable(),unit:id,status:z.enum(['complete','partial','missing','excluded']),gaps:notes}).superRefine((v,c)=>{
 if((v.status==='missing'||v.status==='excluded')&&v.value!==null)c.addIssue({code:'custom',message:'Missing/excluded result must be null'});
 if(v.status==='complete'&&(v.value===null||v.gaps.length))c.addIssue({code:'custom',message:'Complete result cannot contain gaps'});
});
export const receiptSchema=z.strictObject({id,releaseId:id,engineVersion:text,methodVersion:text,presetId:id,scenarioId:id.nullable(),inputs:json,factorUses:z.array(factorUseSchema),stages:z.array(stageResultSchema),completeness:z.enum(['bounded','partial','complete','blocked']),createdAt:z.iso.datetime()});
export const caseSchema=z.strictObject({id,version:z.number().int().positive(),slug:id,kind:text,title:text,question:text,scope:text,functionalUnit:text,inputs:json,expectedResults:json,tolerance:number.nonnegative().nullable(),status:z.enum(['reference','screening','validated']),evidenceRevisionIds:ids,factorVersionIds:ids,receipt:receiptSchema.nullable(),limitations:notes}).superRefine((v,c)=>{
 if(v.status==='validated'&&(!v.receipt||v.tolerance===null))c.addIssue({code:'custom',message:'Validated case requires frozen receipt and tolerance; benchmark validation is a separate gate'});
});
export const collectionSchemas={sources:z.array(sourceSchema),catalog:z.array(researchRecordSchema),reviews:z.array(reviewSchema),factors:z.array(factorSchema),taxonomy:z.array(taxonomySchema),geography:z.array(geographySchema),components:z.array(componentSchema),presets:z.array(presetSchema),scenarios:z.array(scenarioSchema),cases:z.array(caseSchema)};
export const releaseSchema=z.strictObject(collectionSchemas);
export type ReleaseManifest=z.infer<typeof manifestSchema>;
export type ResearchRecord=z.infer<typeof researchRecordSchema>;
export type FactorVersion=z.infer<typeof factorSchema>;
export type AssessmentReceipt=z.infer<typeof receiptSchema>;
export type ReleaseData=z.infer<typeof releaseSchema>;
export type CollectionData<K extends CollectionName>=ReleaseData[K];
