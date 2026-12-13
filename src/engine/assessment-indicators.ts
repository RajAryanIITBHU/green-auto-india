export type IndicatorSnapshot={label:string;value:number|null;unit:string;boundary:string;records:{revisionId:string;name:string;value:number;unit:string;sourceId:string|null}[]};
type RecordInput={id:string;revisionId:string;name:string;value:number|null;unit:string;indicator:string;admission:string;sourceId:string|null};
export function calculateIndicators(catalog:readonly RecordInput[],distance:number,energy:number,petrol:boolean,waterId:string,wear:boolean):IndicatorSnapshot[]{
 const get=(id:string,unit:string,indicator:string)=>catalog.find(r=>r.id===id&&r.unit===unit&&r.indicator===indicator&&r.admission!=='blocked'&&r.value!==null&&Number.isFinite(r.value)&&r.value>=0);
 const source=(r:RecordInput)=>({revisionId:r.revisionId,name:r.name,value:r.value!,unit:r.unit,sourceId:r.sourceId});
 const valid=Number.isFinite(distance)&&distance>=0&&Number.isFinite(energy)&&energy>=0;
 const allowedWater=['grid-energy-ceew-coal-ct-consumption','grid-energy-ceew-gas-ct-consumption','grid-energy-ceew-coal-otc-consumption','grid-energy-ceew-nuclear-ct-consumption','grid-energy-ceew-nuclear-otc-consumption'];
 const w=!petrol&&allowedWater.includes(waterId)?get(waterId,'L/kWh','water_consumption_operation'):undefined;
 const result:IndicatorSnapshot[]=[{label:'Water consumption',value:valid&&w?distance*energy*w.value!:null,unit:'L',boundary:w?'Illustrative single power-generation technology operational water consumption; not national grid mix or lifecycle water.':'No matched fuel/water pathway selected; not quantified.',records:w?[source(w)]:[]}];
 result.push({label:'PM1',value:null,unit:'kg',boundary:'No compatible PM1 mass factor identified in this catalogue; not inferred from PM2.5.',records:[]});
 for(const size of ['25','10']){const label=size==='25'?'PM2.5':'PM10';const parts=wear?['roadwear','tyre-brake'].map(k=>get('fe-pm-car-'+k+'-pm'+size,'g/vehicle-km',label+' mass')):[];const matched=parts.length===2&&parts.every(Boolean);result.push({label,value:valid&&matched?distance*parts.reduce((n,r)=>n+r!.value!,0)/1000:null,unit:'kg',boundary:matched?'Explicit European-derived passenger-car wear proxy (road, tyre and brake only); excludes tailpipe, resuspension and electricity generation. Not India calibrated.':'No wear proxy selected; total particulate emissions not quantified.',records:matched?parts.map(r=>source(r!)):[]});}
 return result.map(r=>({...r,value:r.value!==null&&Number.isFinite(r.value)?r.value:null}));
}
