import {parseLab,runLab} from './lab-engine';
export type TestResult={input:string;expected:string;actual:string;status:'AC'|'WA'|'CE'|'RE'|'LIMIT'};
const norm=(s:string)=>s.replace(/\r\n/g,'\n').trim();
export function judgePractice(code:string,cases:{input:string;output:string}[]):TestResult[]{
 let parseError='';
 try{parseLab(code);}catch(e){parseError=e instanceof Error?e.message:String(e);}
 return cases.map(c=>{
  if(parseError)return {input:c.input,expected:c.output,actual:parseError,status:/limit/i.test(parseError)?'LIMIT':'CE'};
  const r=runLab(code,c.input),actual=r.output.join('\n');
  return {input:c.input,expected:c.output,actual:r.error||actual,status:r.error?(/limit/i.test(r.error)?'LIMIT':'RE'):norm(actual)===norm(c.output)?'AC':'WA'};
 });
}
