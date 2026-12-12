import {Link} from 'react-router-dom';
import {Breadcrumbs,ResourceBreadcrumbs} from '@/components/ui/navigation';
import {Button} from '@/components/ui/button';
import {Card} from '@/components/ui/data-display';
export default function Placeholder({title,section}:{title:string;section:string}){return <>{section==='Resources'?<ResourceBreadcrumbs title={title}/>:<Breadcrumbs items={[{label:'Home',to:'/'},{label:section},{label:title}]}/>}<h1>{title}</h1><Card><h2>Implementation pending</h2><p>This route is established in the starter application. Its research-backed content, interactive analysis and final Figma layout will be implemented in a later phase.</p><Button asChild variant="secondary"><Link to="/datasets">Explore data</Link></Button></Card></>}
