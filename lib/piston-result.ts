import {equivalentOutput,RemoteResult} from './judge-languages';
type Stage={stdout?:unknown;stderr?:unknown;status?:unknown;code?:unknown;signal?:unknown;message?:unknown;wall_time?:unknown};
const bounded=(x:unknown)=>typeof x==='string'?x.slice(0,8192):'';
export function interpretPiston(raw:unknown,problem:string,expected:string|null):RemoteResult{
 if(!raw||typeof raw!=='object')return {status:'IE',actual:'Invalid runner response'};
 const data=raw as {compile?:Stage;run?:Stage};
 for(const [phase,s] of [['compile',data.compile],['run',data.run]] as const){
  if(!s){if(phase==='compile')continue;return {status:'IE',actual:'Missing run result'};}
  const actual=bounded(s.stdout),detail=bounded(s.stderr)||bounded(s.message);
  if(s.status==='XX')return {status:'IE',actual,detail};
  if(s.status==='TO')return {status:'TLE',actual,detail};
  if(s.status==='OL'||s.status==='EL')return {status:'OLE',actual,detail};
  if(s.status==='RE'||s.status==='SG'||typeof s.code==='number'&&s.code!==0||s.signal)return {status:phase==='compile'?'CE':'RE',actual,detail};
  if(s.code!==0||s.status!==null&&s.status!==undefined||typeof s.stdout!=='string')return {status:'IE',actual,detail:'Unexpected runner status'};
  if(phase==='run')return {status:expected===null?'OK':equivalentOutput(problem,actual,expected)?'AC':'WA',actual,detail};
 }
 return {status:'IE',actual:'Missing execution result'};
}
