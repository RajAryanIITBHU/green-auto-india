import type {ReactNode} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {Leaf,Home,Database,Calculator,GitCompare,ChartNoAxesCombined,BookOpen,Search,ShieldCheck} from 'lucide-react';
import {primaryNavigation,mobileNavigation,isPrimaryActive,isMobileActive,desktopFooterNavigation,mobileFooterNavigation} from '@/app/routes';
import {Button} from '@/components/ui/button';

const icons={home:Home,database:Database,calculator:Calculator,compare:GitCompare,insights:ChartNoAxesCombined,resources:BookOpen};
export function GlobalNavigationShell(){
 const {pathname}=useLocation();
 return <header className="header">
  <div className="shell gai-nav-shell">
   <Link className="gai-nav-brand" to="/"><Leaf size={24} aria-hidden="true"/> GREEN AUTO INDIA</Link>
   <nav aria-label="Main navigation" className="gai-desktop-nav">
    {primaryNavigation.map(item=>{const Icon=icons[item.icon];const active=isPrimaryActive(pathname,item);return <Link key={item.to} to={item.to} className="gai-nav-item" data-active={active} aria-current={pathname===item.to?'page':active?'location':undefined}><Icon size={16} aria-hidden="true"/><span>{item.label}</span></Link>})}
   </nav>
   <Button asChild className="gai-nav-cta"><Link to="/assessment">Start Life Cycle Assessment</Link></Button>
   <Link className="gai-mobile-search" to="/datasets" aria-label="Search datasets"><Search size={22} aria-hidden="true"/></Link>
  </div>
  <nav className="shell gai-mobile-nav" aria-label="Mobile section navigation">
   {mobileNavigation.map(item=>{const Icon=icons[item.icon];const active=isMobileActive(pathname,item);return <Link key={item.to} to={item.to} className="gai-mobile-item" data-active={active} aria-current={pathname===item.to?'page':active?'location':undefined}><Icon size={18} aria-hidden="true"/><span>{item.label}</span></Link>})}
  </nav>
 </header>
}
const footerIcons={home:Home,database:Database,calculator:Calculator,resources:BookOpen,quality:ShieldCheck};
function FooterLinks({mobile=false}:{mobile?:boolean}){
 const items=mobile?mobileFooterNavigation:desktopFooterNavigation;
 return <nav aria-label={mobile?'Mobile footer navigation':'Footer resources'} className={mobile?'gai-footer-links gai-footer-links-mobile':'gai-footer-links gai-footer-links-desktop'}>{items.map(item=>{const Icon=footerIcons[item.icon];return <Link key={item.to} to={item.to} className="gai-footer-link"><Icon size={16} aria-hidden="true"/><span>{item.label}</span></Link>})}</nav>;
}
export function FooterShell({metadata}:{metadata?:ReactNode}){
 return <footer className="gai-footer"><div className="shell gai-footer-shell"><div className="gai-footer-brand"><Link className="gai-footer-wordmark gai-label" to="/"><Leaf size={18} aria-hidden="true"/><span>GREEN AUTO INDIA</span></Link><p className="gai-caption gai-help">Developed by Team Mechanix · IIT (BHU)</p></div><FooterLinks/><FooterLinks mobile/>{metadata&&<div className="gai-footer-metadata gai-caption gai-help">{metadata}</div>}</div></footer>;
}
