import {createHash,timingSafeEqual} from 'node:crypto';
import {byId} from '@/lib/practice';
import {judgeLanguages} from '@/lib/judge-languages';
import {interpretPiston} from '@/lib/piston-result';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export const maxDuration=30;
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
function config(){
 const base=process.env.SE_JUDGE_PISTON_URL,access=process.env.SE_JUDGE_ACCESS_TOKEN;
 if(!base||!access||access.length<32)return null;
 try{const u=new URL(base);if(u.protocol!=='https:'&&!(process.env.NODE_ENV!=='production'&&u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))return null;if(u.username||u.password||u.search||u.hash)return null;return {base:u.href.replace(/\/$/,''),access};}catch{return null;}
}
function equal(a:string,b:string){return timingSafeEqual(createHash('sha256').update(a).digest(),createHash('sha256').update(b).digest());}
function headers(){return {'Content-Type':'application/json',...(process.env.SE_JUDGE_RUNNER_TOKEN?{Authorization:'Bearer '+process.env.SE_JUDGE_RUNNER_TOKEN}:{})};}
const versions=()=>Object.fromEntries(judgeLanguages.map(l=>[l.id,l.id==='se'?'0.10.4':process.env['SE_JUDGE_VERSION_'+l.id.toUpperCase()]||'']).filter(([,v])=>/^\d+\.\d+\.\d+(?:[-.][0-9A-Za-z.-]+)?$/.test(v)));
export async function GET(){return reply({configured:!!config(),languages:Object.keys(versions()),privateBeta:true});}
let inFlight=0,windowStart=0,requests=0;
async function boundedBody(req:Request){
 const reader=req.body?.getReader();if(!reader)throw Error('Missing body');
 let size=0;const decoder=new TextDecoder();let body='';
 try{while(true){const x=await reader.read();if(x.done)break;size+=x.value.byteLength;if(size>48000){await reader.cancel();throw Error('Body too large');}body+=decoder.decode(x.value,{stream:true});}body+=decoder.decode();return JSON.parse(body);}finally{reader.releaseLock();}
}
export async function POST(req:Request){
 const c=config();if(!c)return reply({error:'Native judge is not configured.'},503);
 const token=req.headers.get('x-se-judge-access')||'';if(token.length>512||!equal(token,c.access))return reply({error:'Private beta access token required.'},401);
 if(!req.headers.get('content-type')?.startsWith('application/json'))return reply({error:'JSON required'},415);
 let b;try{b=await boundedBody(req);}catch{return reply({error:'Invalid or oversized body'},400);}
 if(!b||typeof b!=='object'||typeof b.problem!=='string'||!Object.hasOwn(byId,b.problem)||typeof b.code!=='string'||!b.code.trim()||b.code.length>8000)return reply({error:'Invalid submission'},400);
 const lang=judgeLanguages.find(l=>l.id===b.language),version=lang&&versions()[lang.id];if(!lang||!version)return reply({error:'Language runtime not configured'},503);
 const p=byId[b.problem];const custom=b.caseIndex===null;
 if(!custom&&(!Number.isInteger(b.caseIndex)||b.caseIndex<0||b.caseIndex>=p.cases.length))return reply({error:'Invalid test index'},400);
 if(custom&&(typeof b.stdin!=='string'||b.stdin.length>8000))return reply({error:'Invalid custom input'},400);
 const input=custom?b.stdin:p.cases[b.caseIndex].input+'\n';const expected=custom?null:p.cases[b.caseIndex].output;
 // Instance-local protection only. Enforce global quotas and concurrency at the runner gateway.
 const now=Date.now();if(now-windowStart>=60000){windowStart=now;requests=0;}
 if(inFlight>=2||requests>=90)return reply({error:'Judge busy; retry later'},429);
 inFlight++;requests++;
 try{
  const r=await fetch(c.base+'/execute',{method:'POST',headers:headers(),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(22000),body:JSON.stringify({language:lang.runtime,version,files:[{name:lang.file,content:b.code}],stdin:input,compile_timeout:10000,run_timeout:3000,compile_cpu_time:10000,run_cpu_time:3000,compile_memory_limit:536870912,run_memory_limit:268435456})});
  if(!r.ok)return reply({error:'Execution service unavailable or runtime missing.'},502);
  const raw=await r.text();if(raw.length>100000)return reply({error:'Oversized runner response'},502);
  return reply(interpretPiston(JSON.parse(raw),p.id,expected));
 }catch{return reply({error:'Execution service unavailable or request timed out.'},502);}
 finally{inFlight--;}
}
