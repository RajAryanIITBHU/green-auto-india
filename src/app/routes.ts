export const groups = [
  {label:'Explore Data', items:[['/data-observatory','Data Observatory'],['/datasets','Dataset Explorer'],['/components','Component Intelligence']]},
  {label:'Assess', items:[['/assessment','LCA Studio'],['/assessment/history','Assessment History'],['/assessment/compare','Compare Assessments'],['/scenarios','Scenario Simulator']]},
  {label:'Compare', items:[['/benchmarks','India vs Global'],['/vehicle-comparison','Vehicle Comparison']]},
  {label:'Insights', items:[['/energy','Energy & Grid Intelligence'],['/battery','Battery Intelligence'],['/decarbonization','Decarbonization Explorer'],['/atlas','India Automotive Atlas']]},
  {label:'Resources', items:[['/scope','Project Scope'],['/methodology','Methodology'],['/quality','Data Quality & Transparency'],['/case-studies','Case Studies'],['/developers','Developer Resources']]},
] as const;

/** Figma desktop global navigation (11:4). Each group points to its prototype landing page. */
export const primaryNavigation = [
  {label:'Home',to:'/',icon:'home'},
  {label:'Explore data',to:'/data-observatory',icon:'database',group:'Explore Data'},
  {label:'Assess',to:'/assessment',icon:'calculator',group:'Assess'},
  {label:'Compare',to:'/vehicle-comparison',icon:'compare',group:'Compare'},
  {label:'Insights',to:'/atlas',icon:'insights',group:'Insights'},
  {label:'Resources',to:'/developers',icon:'resources',group:'Resources'},
] as const;

/** Figma mobile section navigation (18:2105). */
export const mobileNavigation = [
  {label:'Home',to:'/',icon:'home'},
  {label:'Data',to:'/datasets',icon:'database'},
  {label:'Assess',to:'/assessment',icon:'calculator'},
  {label:'Results',to:'/assessment/history',icon:'insights'},
] as const;

const matches=(pathname:string,to:string)=>pathname===to||(to!=='/'&&pathname.startsWith(to+'/'));
export function isPrimaryActive(pathname:string,item:typeof primaryNavigation[number]):boolean {
  if(!('group' in item))return pathname==='/';
  if(pathname==='/results')return item.group==='Assess';
  return groups.find(g=>g.label===item.group)?.items.some(([to])=>matches(pathname,to))??false;
}
export function isMobileActive(pathname:string,item:typeof mobileNavigation[number]):boolean {
  if(item.to==='/datasets')return groups[0].items.some(([to])=>matches(pathname,to));
  if(item.to==='/assessment')return (matches(pathname,'/assessment')&&!matches(pathname,'/assessment/history')&&!pathname.endsWith('/results'))||matches(pathname,'/scenarios');
  if(item.to==='/assessment/history')return matches(pathname,item.to)||pathname.endsWith('/results')||pathname==='/results';
  return matches(pathname,item.to);
}

/** Footer destinations verified against Figma 11:128 and 13:1357. */
export const desktopFooterNavigation=[
 {label:'Methodology',to:'/methodology',icon:'resources'},
 {label:'Data sources',to:'/datasets',icon:'database'},
 {label:'Data quality',to:'/quality',icon:'quality'}
] as const;
export const mobileFooterNavigation=[
 {label:'Home',to:'/',icon:'home'},
 {label:'Data',to:'/datasets',icon:'database'},
 {label:'Assess',to:'/assessment',icon:'calculator'}
] as const;
