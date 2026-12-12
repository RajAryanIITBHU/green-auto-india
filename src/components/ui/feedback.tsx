import type {ReactNode} from 'react';
import {Database,AlertCircle,LoaderCircle} from 'lucide-react';
import {cn} from '@/lib/utils';
import {SkeletonBlock} from './skeleton';
export type EvidenceStatus='reviewed'|'proxy'|'missing'|'estimated';
const evidence={reviewed:['success','Reviewed'],proxy:['warning','Regional proxy'],missing:['error','Missing factor'],estimated:['info','Estimated']} as const;
export function EvidenceBadge({status,children,className}:{status:EvidenceStatus;children?:ReactNode;className?:string}){return <span className={cn('gai-evidence-badge gai-tone',className)} data-tone={evidence[status][0]}>{children??evidence[status][1]}</span>}
const provenance={reported:'success',derived:'info',assumed:'warning',proxy:'warning',missing:'error'} as const;
export function ProvenanceTag({status}:{status:keyof typeof provenance}){return <span className="gai-provenance gai-tone" data-tone={provenance[status]}>{status[0].toUpperCase()+status.slice(1)}</span>}
export function AssessmentAlert({severity='info',title,children,className}: {severity?:'info'|'warning'|'error'|'success';title:string;children:ReactNode;className?:string}){return <div role={severity==='error'?'alert':'status'} className={cn('gai-alert gai-tone',className)} data-tone={severity}><p className="gai-label">{title}</p><div className="gai-body-s">{children}</div></div>}
const defaultTitles={loading:'Loading data',empty:'No data available',noMatches:'No matching datasets',error:'Data unavailable'};
export function DataState({state,title,description,action,className}: {state:keyof typeof defaultTitles;title?:string;description?:string;action?:ReactNode;className?:string}){const Icon=state==='loading'?LoaderCircle:state==='error'?AlertCircle:Database;return <section className={cn('gai-data-state',className)} role={state==='error'?'alert':'status'} aria-busy={state==='loading'}><Icon size={32} aria-hidden="true" className={state==='loading'?'gai-spin':undefined}/><h3 className="gai-h3">{title??defaultTitles[state]}</h3>{description&&<p className="gai-body-s gai-help">{description}</p>}{action}</section>}
export function Skeleton({variant='text'}:{variant?:'metric'|'row'|'text'}){return <div className="gai-skeleton" data-variant={variant} aria-hidden="true"><SkeletonBlock width="85%" height={12}/><SkeletonBlock width={variant==='metric'?'40%':'55%'} height={variant==='metric'?40:12}/><SkeletonBlock width="70%" height={12}/></div>}
