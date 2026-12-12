import {Breadcrumbs} from '@/components/ui/navigation';
import {Button} from '@/components/ui/button';
import {Card} from '@/components/ui/data-display';
import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {loadCatalog} from '../data/loader';
import type {ResearchRecord} from '../data/schema';
export default function DatasetDetail(){const {id}=useParams();const [result,setResult]=useState<ResearchRecord|null|undefined>(undefined);const [error,setError]=useState('');useEffect(()=>{let active=true;setResult(undefined);setError('');loadCatalog().then(rows=>{if(active)setResult(rows.find(r=>r.revisionId===id)??null)}).catch(e=>{if(active)setError(String(e))});return()=>{active=false}},[id]);return <><Breadcrumbs items={[{label:"Home",to:"/"},{label:"Dataset Explorer",to:"/datasets"},{label:"Record details"}]}/><h1>{result?.name??'Record details'}</h1><Card>{error?<p role="alert">{error}</p>:result===undefined?<p>Loading…</p>:result===null?<p>Record not found in this release.</p>:<dl>{Object.entries(result).filter(([,v])=>v===null||typeof v==='string'||typeof v==='number').map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v===null?'Not available':String(v)}</dd></div>)}</dl>}<Button variant="secondary" asChild><Link to="/datasets">Back to explorer</Link></Button></Card></>}
