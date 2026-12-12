import test from 'node:test';
import assert from 'node:assert/strict';
import {groups,desktopFooterNavigation,mobileFooterNavigation} from '../src/app/routes.ts';
test('footer destinations match desktop and mobile Figma navigation',()=>{
 assert.deepEqual(desktopFooterNavigation.map(i=>[i.label,i.to]),[['Methodology','/methodology'],['Data sources','/datasets'],['Data quality','/quality']]);
 assert.deepEqual(mobileFooterNavigation.map(i=>[i.label,i.to]),[['Home','/'],['Data','/datasets'],['Assess','/assessment']]);
 const paths=new Set<string>(['/',...groups.flatMap(g=>g.items.map(i=>i[0]))]);
 assert.ok([...desktopFooterNavigation,...mobileFooterNavigation].every(i=>paths.has(i.to)));
});
