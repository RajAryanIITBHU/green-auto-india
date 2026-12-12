import {Layers,Truck,Factory,Car,Recycle} from 'lucide-react';
import {Card} from '@/components/ui/data-display';
const stages=[
 {id:'A1',name:'Raw materials',desc:'Mass × route-specific factor',Icon:Layers,color:'var(--gai-color-chart-materials)'},
 {id:'A2',name:'Freight',desc:'Mass × distance × mode',Icon:Truck,color:'var(--gai-color-chart-logistics)'},
 {id:'A3',name:'Manufacturing',desc:'Process energy & yield',Icon:Factory,color:'var(--gai-color-chart-manufacturing)'},
 {id:'B',name:'Use phase',desc:'Driving, maintenance & wear',Icon:Car,color:'var(--gai-color-chart-operation)'},
 {id:'C',name:'End-of-life',desc:'Dismantling, recovery, disposal',Icon:Recycle,color:'var(--gai-color-chart-end-of-life)'},
 {id:'D',name:'Beyond boundary',desc:'Avoided burdens, separate',Icon:Recycle,color:'var(--gai-color-chart-module-d)'}
] as const;
export function LifecycleModules(){return <div className="gai-lifecycle-grid">{stages.map(({id,name,desc,Icon,color})=><Card className={'gai-lifecycle-stage'+(id==='D'?' gai-lifecycle-separate':'')} key={id}><span className="gai-stage-stripe" style={{background:color}}/><div className="gai-stage-marker"><Icon size={24} aria-hidden="true"/><span className="gai-data-cell">{id}</span></div><h3 className="gai-h4">{name}</h3><p className="gai-body-s gai-help gai-stage-description">{desc}</p><p className="gai-caption gai-stage-boundary">{id==='D'?'SEPARATE CREDIT':'WITHIN BOUNDARY'}</p></Card>)}</div>}
