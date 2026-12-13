export type StagePair={production:number|null;use:number|null};
export function cumulativeImpact(pair:StagePair,distance:number,referenceDistance:number):number|null{
 if(pair.production===null||pair.use===null||![pair.production,pair.use,distance,referenceDistance].every(v=>Number.isFinite(v)&&v>=0)||referenceDistance<=0)return null;
 const result=pair.production+pair.use*distance/referenceDistance;
 return Number.isFinite(result)?result:null;
}
export function crossing(a:StagePair,b:StagePair,referenceDistance:number):number|null{
 if(cumulativeImpact(a,0,referenceDistance)===null||cumulativeImpact(b,0,referenceDistance)===null)return null;
 const slope=(b.use!-a.use!)/referenceDistance;
 if(slope===0)return null;
 const d=(a.production!-b.production!)/slope;
 return Number.isFinite(d)&&d>=0?d:null;
}
export function sumKnown(a:number|null,b:number|null):number|null{return a===null||b===null?null:a+b;}
