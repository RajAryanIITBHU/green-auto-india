import { lazy, Suspense, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Leaf, ChevronDown, Menu, X, ArrowLeft } from 'lucide-react';
import { groups } from './routes';
const Home = lazy(() => import('../pages/Home'));
const DatasetExplorer = lazy(() => import('../pages/DatasetExplorer'));
const DatasetDetail = lazy(() => import('../pages/DatasetDetail'));
const Placeholder = lazy(() => import('../pages/Placeholder'));
function Layout(){
  const [menu,setMenu]=useState(false);
  const location=useLocation();
  return <><a className="skip" href="#main">Skip to content</a><header className="header"><div className="shell nav"><Link className="brand" to="/" onClick={()=>setMenu(false)}><Leaf size={23} aria-hidden="true"/> GREEN AUTO INDIA</Link><button className="mobile-toggle" type="button" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><nav aria-label="Main navigation" className={menu?'navlinks open':'navlinks'}>{groups.map(group=><details key={group.label} className="navgroup"><summary className={group.items.some(([path])=>location.pathname===path||location.pathname.startsWith(path+'/'))?'selected':''}>{group.label}<ChevronDown size={15} aria-hidden="true"/></summary><div className="dropdown">{group.items.map(([path,label])=><NavLink key={path} to={path} onClick={event=>{setMenu(false);event.currentTarget.closest('details')?.removeAttribute('open')}}>{label}</NavLink>)}</div></details>)}</nav></div></header><main id="main" className="shell content"><Suspense fallback={<p role="status">Loading page…</p>}><Routes><Route path="/" element={<Home/>}/><Route path="/datasets" element={<DatasetExplorer/>}/><Route path="/datasets/:id" element={<DatasetDetail/>}/>{groups.flatMap(group=>group.items.filter(([p])=>p!=='/datasets').map(([path,title])=><Route key={path} path={path} element={<Placeholder title={title} section={group.label}/>}/>))}<Route path="*" element={<section className="panel"><h1>Page not found</h1><Link className="button secondary" to="/"><ArrowLeft size={16}/> Return home</Link></section>}/></Routes></Suspense></main><footer className="footer"><div className="shell footer-inner"><div><Link className="brand" to="/"><Leaf size={22} aria-hidden="true"/> GREEN AUTO INDIA</Link><p>Developed by Team Mechanix · IIT (BHU)</p></div><nav aria-label="Footer navigation"><Link to="/methodology">Methodology</Link><Link to="/datasets">Data sources</Link><Link to="/quality">Data quality</Link></nav></div></footer></>;
}
export default function App(){return <Layout/>}
