import {browserJudgeDocument} from './browser-judge-source';
import {equivalentOutput,RemoteResult} from './judge-languages';
type Message={kind:string;status?:string;actual?:string;detail?:string};
export function browserRuntimeSupported(language:string){return ['se','python','c','cpp','java'].includes(language);}
export function createBrowserJudge(signal:AbortSignal,language='python'){
 const iframe=document.createElement('iframe');iframe.sandbox.add('allow-scripts');iframe.hidden=true;iframe.title='Isolated browser judge';
 iframe.srcdoc=browserJudgeDocument(language==='se'?window.location.origin:'',language==='java');
 const channel=new MessageChannel();let closed=false;let pending:((m:Message)=>void)|null=null;let timer:ReturnType<typeof setTimeout>|undefined;
 const close=()=>{if(closed)return;closed=true;clearTimeout(timer);try{channel.port1.postMessage({kind:'stop'});}catch{}channel.port1.close();iframe.remove();signal.removeEventListener('abort',abort);};
 const abort=()=>{pending?.({kind:'fatal',status:'IE',detail:'Canceled'});close();};
 signal.addEventListener('abort',abort,{once:true});
 const wait=(kind:string,ms:number,timeoutStatus='IE')=>new Promise<Message>(resolve=>{
  if(closed||signal.aborted){resolve({kind:'fatal',status:'IE',detail:'Canceled'});return;}
  pending=m=>{if(m.kind!==kind&&m.kind!=='fatal')return;clearTimeout(timer);pending=null;resolve(m);};
  timer=setTimeout(()=>{pending=null;close();resolve({kind:'fatal',status:timeoutStatus,detail:kind==='prepared'?'Runtime load or compile timed out':'Execution timed out'});},ms);
 });
 channel.port1.onmessage=({data})=>{if(data&&typeof data==='object'&&typeof data.kind==='string')pending?.({kind:data.kind,status:typeof data.status==='string'?data.status:undefined,actual:typeof data.actual==='string'?data.actual.slice(0,8192):'',detail:typeof data.detail==='string'?data.detail.slice(0,8192):''});};
 const ready=wait('ready',15000);
 iframe.onload=()=>{if(!closed)iframe.contentWindow?.postMessage('se-browser-judge-init','*',[channel.port2]);};
 document.body.appendChild(iframe);
 const result=(m:Message,problem:string,expected:string|null):RemoteResult=>{
  const status=m.status==='OK'?(expected===null?'OK':equivalentOutput(problem,m.actual||'',expected)?'AC':'WA'):['CE','RE','TLE','OLE','IE'].includes(m.status||'')?m.status as RemoteResult['status']:'IE';
  return {status,actual:m.actual||'',detail:m.detail};
 };
 return {close,async prepare(language:string,code:string){const r=await ready;if(r.kind!=='ready')return result(r,'',null);const done=wait('prepared',180000,'IE');channel.port1.postMessage({kind:'prepare',language,code,runtimeUrl:language==='se'?new URL('/se-runtime-0.10.4.mjs',window.location.origin).href:undefined});return result(await done,'',null);},async run(input:string,problem:string,expected:string|null){const done=wait('result',5000,'TLE');if(!closed)channel.port1.postMessage({kind:'run',input});return result(await done,problem,expected);}};
}
