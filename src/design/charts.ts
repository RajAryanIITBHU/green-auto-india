export function getChartColors(){
  const css=getComputedStyle(document.documentElement);
  const color=(name:string)=>css.getPropertyValue('--gai-color-chart-'+name).trim();
  return {materials:color('materials'),manufacturing:color('manufacturing'),logistics:color('logistics'),operation:color('operation'),maintenance:color('maintenance'),endOfLife:color('end-of-life'),moduleD:color('module-d'),missing:color('missing'),grid:color('grid')};
}
