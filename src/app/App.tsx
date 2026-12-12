import {lazy,Suspense} from 'react';
import {Link,Route,Routes} from 'react-router-dom';
import {ArrowLeft} from 'lucide-react';
import {groups} from './routes';
import {GlobalNavigationShell,FooterShell} from '@/components/layout/site-shell';
import {Button} from '@/components/ui/button';
import {Card} from '@/components/ui/data-display';
import {DataState} from '@/components/ui/feedback';
const Home=lazy(()=>import('../pages/Home'));
const DatasetExplorer=lazy(()=>import('../pages/DatasetExplorer'));
const DatasetDetail=lazy(()=>import('../pages/DatasetDetail'));
const Placeholder=lazy(()=>import('../pages/Placeholder'));
const ComponentResearch=lazy(()=>import('../pages/ComponentResearch'));
const ComponentPreview=lazy(()=>import('../pages/ComponentPreview'));
export default function App(){return <><a className="skip" href="#main">Skip to content</a><GlobalNavigationShell/><main id="main" className="shell content"><Suspense fallback={<DataState state="loading" description="Loading page…"/>}><Routes><Route path="/" element={<Home/>}/><Route path="/datasets" element={<DatasetExplorer/>}/><Route path="/datasets/:id" element={<DatasetDetail/>}/><Route path="/components/:slug" element={<ComponentResearch/>}/><Route path="/design-system" element={<ComponentPreview/>}/>{groups.flatMap(group=>group.items.filter(([p])=>p!=='/datasets').map(([path,title])=><Route key={path} path={path} element={<Placeholder title={title} section={group.label}/>}/>))}<Route path="*" element={<Card><h1>Page not found</h1><Button variant="secondary" asChild><Link to="/"><ArrowLeft size={16}/> Return home</Link></Button></Card>}/></Routes></Suspense></main><FooterShell/></>}
