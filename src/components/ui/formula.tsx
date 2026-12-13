import {useMemo} from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import './formula.css';

export function Formula({tex,display=true,className=''}:{tex:string;display?:boolean;className?:string}){
 const html=useMemo(()=>katex.renderToString(tex,{displayMode:display,throwOnError:false,trust:false,output:'htmlAndMathml',strict:'ignore'}),[tex,display]);
 return <span className={['gai-formula',display?'gai-formula-display':'gai-formula-inline',className].filter(Boolean).join(' ')} dangerouslySetInnerHTML={{__html:html}}/>;
}
// Convert existing numeric arithmetic strings, preserving exact values.
export function arithmeticTex(value:string){
 return value.replace(/[,](?=\d)/g,'{,}').replaceAll('×','\\times ').replaceAll('÷','\\div ').replaceAll('−','-').replaceAll('%','\\%').replaceAll('—','\\text{N/A}').replaceAll('LFP','\\mathrm{LFP}').replaceAll('NMC532','\\mathrm{NMC532}');
}
