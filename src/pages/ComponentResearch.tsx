import {Link,useParams} from 'react-router-dom';
import {Breadcrumbs} from '@/components/ui/navigation';
import {Card} from '@/components/ui/data-display';
import {Button} from '@/components/ui/button';
const titles:Record<string,string>={'body-in-white':'Body-in-white','axle-driveline':'Axle & driveline','transmission':'Transmission','chassis':'Chassis','automotive-seats':'Automotive seats','automotive-glass':'Automotive glass'};
export default function ComponentResearch(){const {slug}=useParams();const title=slug&&Object.hasOwn(titles,slug)?titles[slug]:null;return <><Breadcrumbs items={[{label:'Home',to:'/'},{label:'Component Intelligence',to:'/components'},{label:title??'Report not found'}]}/><h1>{title??'Report not found'}</h1><Card><p>{title?'The component report route is established. Research-backed report content will be implemented with Component Intelligence.':'No component report matches this address.'}</p><Button variant="secondary" asChild><Link to="/components">View all components</Link></Button></Card></>}
