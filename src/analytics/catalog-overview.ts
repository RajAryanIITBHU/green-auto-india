/**
 * Project inventory baseline transcribed from Figma Home, nodes 30:4618 and 60:4489.
 * These are documented research-inventory counts, not a published release or approved factors.
 * Replace chart inputs with a real release once data is imported.
 */
export const researchInventory = {
  records:1028,workstreams:7,documents:11,inventoryItems:36,
  workstreamCounts:[
    {label:'Battery',count:212},{label:'Freight & end-of-life',count:177},
    {label:'Water & particulate matter',count:176},{label:'Vehicles',count:171},
    {label:'Materials',count:150},{label:'Grid & energy',count:113},{label:'Manufacturing',count:29}
  ],
  admission:{candidate:333,approved:0,'reference-only':679,blocked:16}
} as const;
export type Admission='candidate'|'approved'|'reference-only'|'blocked';
export type OverviewRecord={id:string;revision:number;workstream:string;admission:Admission;sourceId?:string|null;indicator?:string};
export type OverviewSummary={records:number;workstreams:number;sources:number;indicators:number;workstreamCounts:{label:string;count:number}[];admission:Record<Admission,number>};
/** Count each stable record once, using the highest revision. */
export function summarizeCatalog(records:readonly OverviewRecord[]):OverviewSummary {
 const latest=new Map<string,OverviewRecord>();
 for(const record of records){const existing=latest.get(record.id);if(!existing||record.revision>existing.revision)latest.set(record.id,record);}
 const byWorkstream=new Map<string,number>();
 const admission:Record<Admission,number>={candidate:0,approved:0,'reference-only':0,blocked:0};
 for(const record of latest.values()){byWorkstream.set(record.workstream,(byWorkstream.get(record.workstream)??0)+1);admission[record.admission]++;}
 return {records:latest.size,workstreams:byWorkstream.size,sources:new Set([...latest.values()].map(r=>r.sourceId).filter(Boolean)).size,indicators:new Set([...latest.values()].map(r=>r.indicator).filter(Boolean)).size,workstreamCounts:[...byWorkstream].map(([label,count])=>({label,count})).sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label)),admission};
}
