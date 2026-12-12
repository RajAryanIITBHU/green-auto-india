import type {CSSProperties,ReactNode} from 'react';
import {cn} from '@/lib/utils';
import {Card} from './data-display';
import {FilterDropdown,observatoryFilterLabels} from './filter-dropdown';
import {Button} from './button';

export function SkeletonBlock({width='100%',height=16,className}:{width?:string|number;height?:string|number;className?:string}){
 return <span aria-hidden="true" className={cn('gai-skeleton-block',className)} style={{width,height} as CSSProperties}/>;
}
export function LoadingRegion({label,children,className}:{label:string;children:ReactNode;className?:string}){
 return <div className={className} aria-busy="true" role="status"><span className="sr-only">{label}</span><div aria-hidden="true" className="gai-loading-content">{children}</div></div>;
}
export function MetricSkeleton({className}:{className?:string}){
 return <Card className={cn('gai-metric-card gai-metric-skeleton',className)}><SkeletonBlock width="72%" height="var(--gai-label-m-line-height)"/><SkeletonBlock width="48%" height="var(--gai-data-metric-line-height)"/><SkeletonBlock width="82%" height="var(--gai-body-s-line-height)"/></Card>;
}
export function TableSkeleton({rows=6,columns=5}:{rows?:number;columns?:number}){
 return <LoadingRegion label="Loading research records"><div className="gai-table-shell gai-table-skeleton"><table className="gai-table"><thead><tr>{Array.from({length:columns},(_,i)=><th key={i}><SkeletonBlock width="65%" height={14}/></th>)}</tr></thead><tbody>{Array.from({length:rows},(_,i)=><tr key={i}>{Array.from({length:columns},(_,j)=><td key={j}><SkeletonBlock width={j===0?'80%':j===2?'45%':'65%'} height={14}/></td>)}</tr>)}</tbody></table></div></LoadingRegion>;
}
export function DetailSkeleton({rows=8}:{rows?:number}){
 return <LoadingRegion label="Loading record details"><div className="gai-detail-skeleton">{Array.from({length:rows},(_,i)=><div key={i}><SkeletonBlock width="24%" height={12}/><SkeletonBlock width={i%2===0?'64%':'48%'} height={20}/></div>)}</div></LoadingRegion>;
}
export function RouteSkeleton({kind='page'}:{kind?:'page'|'table'|'detail'|'library'|'observatory'}){
 if(kind==='observatory')return <LoadingRegion label="Loading Data Observatory" className="obs-page"><SkeletonBlock width="260px" height={16}/><SkeletonBlock width="360px" height={76}/><SkeletonBlock width="496px" height={44}/><div className="obs-filters">{observatoryFilterLabels.map(label=><FilterDropdown key={label} label={label} value="" options={[]} loading/>)}<Button variant="secondary" className="obs-export" disabled>Export data</Button></div><div className="obs-metrics">{Array.from({length:4},(_,i)=><MetricSkeleton key={i} className="obs-metric"/>)}</div><Card className="obs-review"><SkeletonBlock width="60%" height={20}/></Card><div className="obs-pair obs-tall">{Array.from({length:2},(_,i)=><Card key={i} className="obs-chart"><SkeletonBlock width="65%" height={32}/>{Array.from({length:7},(_,j)=><SkeletonBlock key={j} height={26}/>)}</Card>)}</div><div className="obs-pair obs-priorities">{Array.from({length:2},(_,i)=><Card key={i} className="obs-chart"><SkeletonBlock width="65%" height={32}/><SkeletonBlock height={20}/><SkeletonBlock width="80%" height={20}/></Card>)}</div></LoadingRegion>;return <LoadingRegion label="Loading page" className="gai-route-skeleton"><div className="gai-route-heading"><SkeletonBlock width="min(280px, 80%)" height={20}/><SkeletonBlock width="min(360px, 90%)" height={44}/><SkeletonBlock width="min(520px, 100%)" height={20}/></div>{kind==='table'?<><Card className="gai-route-toolbar"><SkeletonBlock width="min(200px, 42%)" height={20}/><SkeletonBlock width="min(340px, 50%)" height={44}/></Card><Card><TableSkeleton/></Card></>:kind==='detail'?<Card><DetailSkeleton/><SkeletonBlock width={160} height={40}/></Card>:kind==='library'?<div className="gai-route-metrics">{Array.from({length:6},(_,i)=><MetricSkeleton key={i}/>)}</div>:<Card className="gai-route-placeholder"><SkeletonBlock width="48%" height={36}/><SkeletonBlock width="92%" height={20}/><SkeletonBlock width="67%" height={20}/><SkeletonBlock width={160} height={40}/></Card>}</LoadingRegion>;
}
