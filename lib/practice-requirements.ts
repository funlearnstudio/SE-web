import type {Problem,Localized} from './practice';
export type Rule={id:string;label:Localized;seOnly?:boolean};
const rule=(id:string,zh:string,en:string,seOnly=false):Rule=>({id,label:{zh,en},seOnly});
const definitions:Record<string,Rule>={
 loop:rule('loop','至少使用一個迴圈（for、while 或 repeat 等）','Use at least one loop'),
 condition:rule('condition','使用條件判斷','Use a conditional'),
 break:rule('break','使用 break 結束迴圈','Use break'),
 continue:rule('continue','使用 continue 跳過迴圈','Use continue'),
 array:rule('array','使用陣列、列表或等價序列資料結構','Use an array or list'),
 matrix:rule('matrix','使用二維陣列或二維索引','Use a two-dimensional array or indexing'),
 function:rule('function','定義並呼叫自訂函式（不含 main）','Define and call a custom function other than main'),
 twoFunctions:rule('twoFunctions','定義並呼叫至少兩個自訂函式','Define and call at least two custom functions'),
 recursion:rule('recursion','自訂函式內必須有自身呼叫，且主程式呼叫該函式','Use a recursive function and call it outside its definition'),
 generic:rule('generic','使用 SE 泛型函式 make name[T]，並呼叫','Use and call an SE generic function',true),
 closure:rule('closure','使用 SE 巢狀函式，回傳內層函式並呼叫閉包','Return a nested SE function and invoke the closure',true),
 type:rule('type','使用 SE type 自訂型別並建立物件及呼叫方法','Define an SE type, create an instance and invoke a method',true),
 error:rule('error','使用 SE fail 與 try/else 捕捉錯誤','Use SE fail and try/else error handling',true),
 match:rule('match','使用 SE match/case 分支','Use SE match/case',true),
 manualSort:rule('manualSort','以陣列與迴圈自行排序，不得呼叫內建排序','Manually sort an array; no built-in sort'),
 noSet:rule('noSet','不得使用 Set 集合','Do not use Set collections'),
 noModule:rule('noModule','不得使用 SE 模組（SE 作答時）','Do not import SE modules when using SE'),
 noFactorial:rule('noFactorial','不得直接呼叫階乘函式','Do not call a factorial function'),
};
const explicit:Record<string,string[]>={
 'absolute':['condition','noModule'],'both':['condition'],'either':['condition'],
 'power-two':['loop'],'skip-five':['loop','continue'],'first-multiple':['loop','break'],'pairs':['loop'],
 'strict-pairs':['loop'],'diagonal':['loop'],'trailing-zero':['noFactorial'],
 'array-distinct':['array','noSet'],'array-selection':['manualSort'],'array-bubble':['manualSort'],'array-insertion':['manualSort'],
 'fn-compose':['twoFunctions'],'fn-generic':['generic','function'],'fn-closure':['closure'],'fn-type':['type'],'fn-error':['error'],'fn-match':['match'],'fn-matrix':['matrix'],
 'fn-square':['function'],'fn-max':['function'],'fn-abs':['function'],'fn-parity':['function'],'fn-area':['function'],'fn-test':['function'],
 'fn-factorial':['recursion'],'fn-fibonacci':['recursion'],'fn-triangular':['recursion'],'fn-gcd':['recursion'],'fn-power':['recursion'],'fn-digits':['recursion'],'fn-binomial':['recursion'],
 'app-robot-route':['function'],'app-gear-ratios':['recursion'],'app-stairs':['array'],'app-treasure-knapsack':['array'],'app-maze-rescue':['matrix'],
 'challenge-stairs-minimum':['array'],'challenge-knapsack-count':['array'],'challenge-maze-break-wall':['matrix'],
};
// Extract real code tokens while preserving offsets, indentation and newlines. Literal/comment text cannot satisfy a requirement.
export function codeOnly(source:string,language:string){
 const hash=language==='python'||language==='se',py=language==='python';let result='',i=0;
 const blank=(s:string)=>s.replace(/[^\r\n]/g,' ');
 while(i<source.length){
  const rest=source.slice(i),c=source[i];
  let m:RegExpMatchArray|null=null;
  if(hash&&c==='#')m=rest.match(/^#[^\n]*/);
  else if(!hash&&rest.startsWith('//'))m=rest.match(/^\/\/[^\n]*/);
  else if(!hash&&rest.startsWith('/*'))m=rest.match(/^\/\*[\s\S]*?(?:\*\/|$)/);
  else if(!hash&&language!=='java'&&c==='#')m=rest.match(/^#[^\n]*/);
  else if(py||language==='java'){
   m=rest.match(/^(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$))/);
  }
  if(!m&&(language==='c'||language==='cpp')&&c==='R'){
   m=rest.match(/^R"([^ ()\\\t\r\n]{0,16})\([\s\S]*?\)\1"/);
  }
  if(!m&&(c==='"'||c==="'")){
   // C++ digit separators are not character literals.
   if(c==="'"&&(language==='c'||language==='cpp')&&/[\da-fA-F]/.test(source[i-1]||'')&&/[\da-fA-F]/.test(source[i+1]||'')){result+=c;i++;continue;}
   m=rest.match(c==='"'?/^"(?:\\[\s\S]|[^"\\])*"?/:/^'(?:\\[\s\S]|[^'\\])*'?/);
  }
  if(m&&m[0].length){result+=blank(m[0]);i+=m[0].length;}else{result+=c;i++;}
 }
 return result;
}
function escapeRE(s:string){return s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');}
type Definition={name:string;start:number;bodyStart:number;end:number};
function functions(source:string,lang:string):Definition[]{
 const out:Definition[]=[];
 if(lang==='se'||lang==='python'){
  const lines=source.split('\n');let offset=0;
  const rows=lines.map(line=>{const row={line,offset,indent:(line.match(/^\s*/)?.[0]||'').replace(/\t/g,'    ').length};offset+=line.length+1;return row;});
  for(let i=0;i<rows.length;i++){
   const row=rows[i],m=row.line.match(lang==='se'?/^\s*make\s+([A-Za-z_]\w*)\b/:/^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(/);
   if(!m)continue;let j=i+1;while(j<rows.length&&(!rows[j].line.trim()||rows[j].indent>row.indent))j++;
   out.push({name:m[1],start:row.offset,bodyStart:row.offset+row.line.length+1,end:rows[j]?.offset??source.length});
  }
 }else{
  const re=/\b([A-Za-z_]\w*)\s*\([^;{}]*\)\s*(?:const\s*)?(?:noexcept\s*)?(?:throws\s+[\w.,\s]+)?\{/g;
  let m:RegExpExecArray|null;
  while((m=re.exec(source))){
   if(['if','else','for','while','switch','catch','synchronized','main'].includes(m[1]))continue;
   const start=m.index,bodyStart=re.lastIndex;let j=bodyStart,depth=1;
   for(;j<source.length&&depth;j++){if(source[j]==='{')depth++;if(source[j]==='}')depth--;}
   out.push({name:m[1],start,bodyStart,end:j});
  }
 }
 return out;
}
function callPattern(name:string,lang:string){const n=escapeRE(name);return new RegExp(lang==='se'?'\\b'+n+'\\b(?=\\s*(?:[\\w(]|$))':'\\b'+n+'\\s*\\(','m');}
function callableDefs(source:string,lang:string){return functions(source,lang).filter(d=>callPattern(d.name,lang).test(source.slice(0,d.start)+source.slice(d.end)));}
function allRules(p:Problem):Rule[]{
 const ids=new Set<string>([...(explicit[p.id]||[]),...(p.requirements||[])]);
 if(!p.batch&&(p.category==='loops'||p.category==='numbers'&&p.kind))ids.add('loop');
 if(!p.batch&&p.category==='conditions')ids.add('condition');
 if(!p.batch&&p.category==='arrays')ids.add('array');
 if(p.id==='fn-matrix')ids.add('array');
 const list=[...ids].map(id=>definitions[id]).filter(Boolean);
 // The actual reference program determines the API taught in each library exercise.
 const ref=codeOnly(p.solution,'se');
 for(const mod of p.modules){
  const members=[...new Set([...ref.matchAll(new RegExp('\\b'+escapeRE(mod)+'\\.([A-Za-z_]\\w*)','g'))].map(x=>x[1]))];
  if(members.length)for(const member of members)list.push(rule('api:'+mod+'.'+member,'使用 '+mod+'.'+member+'（須匯入 '+mod+'）','Use '+mod+'.'+member+' with '+mod+' imported',true));
  else list.push(rule('import:'+mod,'匯入並使用 '+mod+' 模組','Import and use '+mod,true));
 }
 return list;
}
export const requiredRules=allRules;
export function missingRequirements(p:Problem,source:string,lang:string):Rule[]{
 const s=codeOnly(source,lang),defs=()=>callableDefs(s,lang);
 const loop=/\b(?:for|while|repeat|do)\b/.test(s),array=lang==='python'?/\[|\b(?:list|array)\s*\(/.test(s):/\[|\b(?:List|vector|ArrayList|array)\b/.test(s);
 const checks:Record<string,()=>boolean>={
  loop:()=>loop,condition:()=>/\b(?:if|switch|match)\b/.test(s)||lang!=='se'&&/\?/.test(s),
  break:()=>/\bbreak\b/.test(s),continue:()=>/\bcontinue\b/.test(s),array:()=>array,
  matrix:()=>/\]\s*\[/.test(s)||lang==='python'&&/\[\s*\[/.test(s),
  function:()=>defs().length>=1,twoFunctions:()=>defs().length>=2,
  recursion:()=>defs().some(d=>callPattern(d.name,lang).test(s.slice(d.bodyStart,d.end))),
  generic:()=>defs().some(d=>/\bmake\s+\w+\s*\[\s*\w+\s*\]/.test(s.slice(d.start,d.bodyStart))),
  closure:()=>functions(s,lang).some(o=>functions(s,lang).some(i=>i.start>=o.bodyStart&&i.end<=o.end&&new RegExp('\\bgive\\s+'+escapeRE(i.name)+'\\b').test(s.slice(i.end,o.end))&&new RegExp('\\b\\w+\\s*=\\s*'+escapeRE(o.name)+'\\b').test(s.slice(o.end)))),
  type:()=>{const m=s.match(/\btype\s+(\w+)/);return !!m&&new RegExp('=\\s*'+escapeRE(m[1])+'\\b').test(s)&&/\b\w+\.\w+\s+\w+/.test(s);},
  error:()=>/\bfail\b/.test(s)&&/\btry\b/.test(s)&&/\belse\b/.test(s),
  match:()=>/\bmatch\b/.test(s)&&/\bcase\b/.test(s),
  manualSort:()=>array&&loop&&!/\b(?:sort|sorted|qsort|stable_sort|sort_by|sortBy)\s*\(/.test(s)&&!/\b(?:sort|sorted)\b/.test(lang==='se'?s:''),
  noSet:()=>!/\b(?:Set|set|HashSet|TreeSet|unordered_set)\b/.test(s),
  noModule:()=>!/\buse\s+\w+/.test(s),
  noFactorial:()=>!/\bfactorial\b/.test(s),
 };
 return allRules(p).filter(r=>{
  if(r.seOnly&&lang!=='se')return true;
  if(r.id.startsWith('api:')){const [mod,member]=r.id.slice(4).split('.');return !new RegExp('^\\s*use\\s+'+escapeRE(mod)+'\\b','m').test(s)||!new RegExp('\\b'+escapeRE(mod)+'\\s*\\.\\s*'+escapeRE(member)+'\\b').test(s);}
  if(r.id.startsWith('import:')){const mod=escapeRE(r.id.slice(7));return !new RegExp('^\\s*use\\s+'+mod+'\\b','m').test(s)||!new RegExp('\\b'+mod+'\\s*\\.\\s*\\w+').test(s);}
  return !(checks[r.id]?.()??false);
 });
}
export function submissionComplete(p:Problem,source:string,lang:string,statuses:readonly string[]){
 return statuses.length===p.cases.length&&statuses.every(x=>x==='AC')&&missingRequirements(p,source,lang).length===0;
}
