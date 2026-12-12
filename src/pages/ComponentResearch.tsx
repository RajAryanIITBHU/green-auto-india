import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {Breadcrumbs} from '@/components/ui/navigation';
import {Card} from '@/components/ui/data-display';
import {Button} from '@/components/ui/button';
import {DataState} from '@/components/ui/feedback';
import {DetailSkeleton} from '@/components/ui/skeleton';
import {loadCollection} from '@/data/loader';
import type {ReleaseData} from '@/data/schema';
export default function ComponentResearch(){const {slug}=useParams();const [rows,setRows]=useState<ReleaseData['components']|null>(null),[error,setError]=useState(false);useEffect(()=>{let active=true;loadCollection('components').then(r=>{if(active)setRows(r)}).catch(()=>{if(active)setError(true)});return()=>{active=false}},[]);const record=rows?.filter(r=>r.slug===slug&&r.status==='published').sort((a,b)=>b.version-a.version)[0];const back=<Button asChild variant="secondary"><Link to="/components">View all components</Link></Button>;return <><Breadcrumbs items={[{label:'Home',to:'/'},{label:'Component Intelligence',to:'/components'},{label:record?.title??'Component research'}]}/><h1 className="gai-h1">{record?.title??'Component research'}</h1>{error?<DataState state="error" action={back}/>:rows===null?<DetailSkeleton/>:!record?<DataState state="empty" title="No published report for this component" action={back}/>:<><Card><p>{record.summary}</p><p>{record.boundary.description}</p></Card>{record.sections.map((s,i)=><Card key={i}><h2 className="gai-h3">{s.title}</h2><p>{s.body}</p>{s.evidenceRevisionIds.map(id=><p key={id}><Link className="text-link" to={'/datasets/'+encodeURIComponent(id)}>{id}</Link></p>)}</Card>)}<Card><h2 className="gai-h3">Limitations</h2>{record.limitations.map((v,i)=><p key={i}>{v}</p>)}{back}</Card></>}</>}
