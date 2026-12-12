import {Card} from '@/components/ui/data-display';
import type {ReactNode} from 'react';
import type {Admission} from '@/analytics/catalog-overview';
const countFormat=new Intl.NumberFormat('en-IN');
const statuses:readonly {key:Admission;label:string;color:string}[]=[
 {key:'candidate',label:'Calculation candidates',color:'var(--gai-color-chart-materials)'},
 {key:'approved',label:'Approved',color:'var(--gai-color-status-info-text)'},
 {key:'reference-only',label:'Reference-only',color:'var(--gai-color-chart-missing)'},
 {key:'blocked',label:'Blocked',color:'var(--gai-color-status-error-text)'}
];
export function WorkstreamDistribution({rows,action}:{rows:readonly {label:string;count:number}[];action?:ReactNode}){
 const max=Math.max(1,...rows.map(r=>r.count));
 return <Card className="gai-distribution-card"><h3 className="gai-h3">Records by workstream</h3>{rows.length?<ul className="gai-workstream-chart" aria-label="Records by workstream">{rows.map(row=><li key={row.label}><span>{row.label}</span><span className="gai-bar-track" aria-hidden="true"><span style={{width:(100*row.count/max)+'%'}}/></span><span className="gai-data-cell">{countFormat.format(row.count)}</span></li>)}</ul>:<p className="gai-body-s gai-help">No records in this release.</p>}{action&&<div className="gai-card-action">{action}</div>}</Card>
}
export function AdmissionDistribution({admission,description,action}:{admission:Readonly<Record<Admission,number>>;description:string;action?:ReactNode}){
 const total=statuses.reduce((sum,s)=>sum+admission[s.key],0);
 const displayed=statuses.filter(s=>s.key!=='approved'||admission.approved>0);
 return <Card className="gai-distribution-card"><h3 className="gai-h3">Data admission status</h3>{total>0?<div className="gai-admission-bar" aria-hidden="true">{displayed.map(s=><span key={s.key} style={{width:(100*admission[s.key]/total)+'%',background:s.color}}/>)}</div>:<div className="gai-admission-bar gai-admission-empty" aria-hidden="true"/>}<ul className="gai-admission-legend" aria-label="Data admission status">{displayed.map(s=><li key={s.key}><span className="gai-admission-label"><i aria-hidden="true" style={{background:s.color}}/>{s.label}</span><span className="gai-data-cell">{countFormat.format(admission[s.key])}</span><span className="gai-caption gai-help gai-admission-pct">{total?(100*admission[s.key]/total).toFixed(1)+'%':'—'}</span></li>)}</ul><p className="gai-body-s gai-help">{description}</p>{action&&<div className="gai-card-action">{action}</div>}</Card>
}
