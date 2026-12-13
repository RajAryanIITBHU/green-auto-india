export const facetKeys=['workstream','geo','year','indicator','grade','provenance','boundary','review'] as const;
export type FacetKey=typeof facetKeys[number];
export type FacetRow=Record<FacetKey,string>&{record:{admission:string;name:string;id:string;revisionId:string;category:string};source:string};
const equal=(a:string,b:string)=>a.toLowerCase()===b.toLowerCase();
export function matchesFacets(row:FacetRow,params:URLSearchParams,tab:string,query:string,except?:FacetKey){
 return (tab==='all'||row.record.admission===tab)&&facetKeys.every(k=>k===except||!params.get(k)||equal(row[k],params.get(k)!))&&[row.record.name,row.record.id,row.record.revisionId,row.workstream,row.record.category,row.source,row.indicator].join(' ').toLowerCase().includes(query.toLowerCase());
}
export function facetOptions(rows:readonly FacetRow[],params:URLSearchParams,tab:string,query:string,key:FacetKey){
 const counts=new Map<string,number>();
 for(const row of rows){if(!matchesFacets(row,params,tab,query,key))continue;const v=row[key];counts.set(v,(counts.get(v)??0)+1);}
 const options=[...counts.keys()].sort((a,b)=>key==='year'?(Number(b)||0)-(Number(a)||0)||a.localeCompare(b):a.localeCompare(b));
 const current=params.get(key);
 const selected=current&&(options.find(o=>equal(o,current))??current);
 if(selected&&!options.includes(selected)){options.push(selected);counts.set(selected,0);}
 return {options,counts,selected:selected||''};
}
