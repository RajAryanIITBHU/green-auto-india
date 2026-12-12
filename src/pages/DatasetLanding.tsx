import {useEffect,useState} from 'react';
import {Navigate,Link} from 'react-router-dom';
import {loadCatalog} from '@/data/loader';
import {RouteSkeleton} from '@/components/ui/skeleton';
import {DataState} from '@/components/ui/feedback';
import {Button} from '@/components/ui/button';
export default function DatasetLanding(){const [state,setState]=useState<string|null|undefined>(undefined),[error,setError]=useState(false);useEffect(()=>{let active=true;loadCatalog().then(rows=>{const preferred=rows.filter(r=>r.id==='grid-energy-cea-v22-avg').sort((a,b)=>b.revision-a.revision)[0]??rows[0];if(active)setState(preferred?.revisionId??null)}).catch(()=>{if(active)setError(true)});return()=>{active=false}},[]);if(error||state===null)return <DataState state={error?'error':'empty'} action={<Button asChild><Link to="/datasets">Browse datasets</Link></Button>}/>;return state===undefined?<RouteSkeleton kind="detail"/>:<Navigate replace to={'/datasets/'+encodeURIComponent(state)}/>;}
