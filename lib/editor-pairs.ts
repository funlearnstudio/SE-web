import type {KeyboardEvent} from 'react';
type Edit={value:string;start:number;end:number};
const pairs:Record<string,string>={'(':')','[':']','{':'}','"':'"',"'":"'"};
const closing=new Set(Object.values(pairs));
const isQuote=(c:string)=>c==='"'||c==="'";
function escaped(value:string,at:number){
 let n=0;while(at>0&&value[--at]==='\\')n++;return n%2===1;
}
// Lightweight lexical context: never interpret delimiters inside comments as code.
function contextAt(value:string,end:number,language:string){
 const hash=language==='se'||language==='python',py=language==='python';
 let quote='',comment='',i=0;
 while(i<end){
  const c=value[i],next=value[i+1];
  if(comment==='line'){if(c==='\n')comment='';i++;continue;}
  if(comment==='block'){if(c==='*'&&next==='/'&&i+1<end){comment='';i+=2;}else i++;continue;}
  if(quote){
   if(c==='\\'){i+=2;continue;}
   if(value.startsWith(quote,i)&&i+quote.length<=end){i+=quote.length;quote='';continue;}
   if(c==='\n'&&quote.length===1){quote='';}
   i++;continue;
  }
  if(hash&&c==='#'||!hash&&c==='/'&&next==='/'){comment='line';i+=hash?1:2;continue;}
  if(!hash&&c==='/'&&next==='*'){comment='block';i+=2;continue;}
  // C/C++ digit separators are not character literals.
  if(c==="'"&&(language==='c'||language==='cpp')&&/\d/.test(value[i-1]||'')&&/[\da-fA-F]/.test(next||'')){i++;continue;}
  if(isQuote(c)){
   quote=py&&value.startsWith(c.repeat(3),i)&&i+3<=end?c.repeat(3):c;
   i+=quote.length;continue;
  }
  i++;
 }
 return {quote,comment};
}
export function pairEdit(value:string,start:number,end:number,key:string,language='se',indent=false):Edit|null{
 const replace=(text:string,a=start+text.length,b=a):Edit=>({value:value.slice(0,start)+text+value.slice(end),start:a,end:b});
 if(key==='Tab'&&indent)return replace('    ');
 if(key==='Backspace'){
  if(start!==end||start===0)return null;
  const left=value[start-1],right=value[start];
  if(Object.hasOwn(pairs,left)&&pairs[left]===right&&!escaped(value,start-1)){
   const ctx=contextAt(value,start-1,language);
   if(!ctx.comment&&!ctx.quote)return {value:value.slice(0,start-1)+value.slice(start+1),start:start-1,end:start-1};
  }
  return null;
 }
 const open=Object.hasOwn(pairs,key);
 if(start!==end){
  if(!open)return null;
  return replace(key+value.slice(start,end)+pairs[key],start+1,end+1);
 }
 if(!open&&!closing.has(key))return null;
 const {quote,comment}=contextAt(value,start,language);
 if(comment)return null;
 if(quote){
  if(quote.length===1&&key===quote&&value[start]===key&&!escaped(value,start))return {value,start:start+1,end:start+1};
  return null;
 }
 if(!open&&closing.has(key)&&value[start]===key)return {value,start:start+1,end:start+1};
 if(!open||escaped(value,start))return null;
 // A quote in the middle of an identifier/number is ordinary typing.
 if(isQuote(key)&&/[\w$]/.test(value[start-1]||''))return null;
 if(isQuote(key)&&value[start]&&!/[\s)\]};,:]/.test(value[start]))return null;
 return replace(key+pairs[key],start+1,start+1);
}
export function handleEditorPairs(e:KeyboardEvent<HTMLTextAreaElement>,update:(value:string)=>void,language='se',indent=false,onCursor?:(pos:number)=>void){
 if(e.defaultPrevented||e.nativeEvent.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey&&e.key==='Tab')return false;
 const el=e.currentTarget;
 const edit=pairEdit(el.value,el.selectionStart,el.selectionEnd,e.key,language,indent);
 if(!edit)return false;
 if(el.maxLength>=0&&edit.value.length>el.maxLength)return false;
 e.preventDefault();
 if(edit.value!==el.value)update(edit.value);
 onCursor?.(edit.start);
 requestAnimationFrame(()=>{if(el.isConnected&&el.value===edit.value)el.setSelectionRange(edit.start,edit.end);});
 return true;
}
