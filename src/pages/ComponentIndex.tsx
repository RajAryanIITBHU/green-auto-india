import './component-index.css';
import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {Breadcrumbs} from '@/components/ui/navigation';
import {Card} from '@/components/ui/data-display';
import {Button} from '@/components/ui/button';
import {DataState} from '@/components/ui/feedback';
import {MetricSkeleton} from '@/components/ui/skeleton';
import {loadCollection} from '@/data/loader';
import type {ReleaseData} from '@/data/schema';
const topics=[['Body-in-white','body-in-white','body'],['Axle & driveline','axle-driveline','axle'],['Transmission','transmission','transmission'],['Chassis','chassis','chassis'],['Automotive seats','automotive-seats','seat'],['Automotive glass','automotive-glass','glass']];
export default function ComponentIndex(){const [rows,setRows]=useState<ReleaseData['components']|null>(null),[error,setError]=useState(false);useEffect(()=>{let active=true;loadCollection('components').then(r=>{if(active)setRows(r.filter(x=>x.status==='published'))}).catch(()=>{if(active)setError(true)});return()=>{active=false}},[]);return <><Breadcrumbs items={[{label:'Home',to:'/'},{label:'Explore Data',to:'/data-observatory'},{label:'Component Intelligence'}]}/><h1 className="gai-h1">Component Intelligence</h1><p className="gai-body-m gai-help">Explore automotive component research and associated environmental evidence.</p>{error?<DataState state="error"/>:rows===null?<div className="component-index-grid">{Array.from({length:6},(_,i)=><MetricSkeleton key={i}/>)}</div>:<div className="component-index-grid">{rows.length?rows.map(r=><Card key={r.id}><h2 className="gai-h3">{r.title}</h2><p>{r.summary}</p><Button asChild variant="secondary"><Link to={'/components/'+encodeURIComponent(r.slug)}>View research</Link></Button></Card>):topics.map(([label,slug,q])=><Card key={slug}><h2 className="gai-h3">{label}</h2><p className="gai-body-s gai-help">Browse related catalogue evidence. A dedicated research report has not been published.</p><Button asChild variant="secondary"><Link to={'/datasets?q='+encodeURIComponent(q)}>Explore records</Link></Button></Card>)}</div>}</>}
