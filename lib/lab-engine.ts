// Deliberately restricted teaching interpreter. No JS evaluation, I/O, network or native execution.
export type Val = number | boolean | string | Val[];
type Tok={text:string;kind:string;line:number;col:number};
type Expr={kind:'literal';value:Val}|{kind:'name';name:string}|{kind:'unary';op:string;arg:Expr}|{kind:'binary';op:string;left:Expr;right:Expr}|{kind:'list';items:Expr[]}|{kind:'index';value:Expr;index:Expr};
type Stmt={line:number;kind:string;name?:string;op?:string;expr?:Expr;end?:Expr;body?:Stmt[];other?:Stmt[]};
export type Frame={line:number;vars:Record<string,Val>;output:string[]};
export function tokenize(source:string):Tok[]{
 if(source.length>8000)throw Error('Source limit: 8000 characters.');
 const result:Tok[]=[];
 source.split(/\r?\n/).forEach((line,i)=>{
  let at=0;while(at<line.length){
   const rest=line.slice(at);const ws=rest.match(/^\s+/);if(ws){at+=ws[0].length;continue;}if(rest[0]==='#')break;
   const m=rest.match(/^(?:"(?:\\.|[^"\\])*"|\d+(?:\.\d+)?|[A-Za-z_]\w*|\.\.|==|!=|<=|>=|\+=|-=|\*=|\/=|%=|\*\*|[+\-*/%<>=(),\[\]:])/);
   if(!m)throw Error('Line '+(i+1)+': unsupported token at column '+(at+1));
   const text=m[0];result.push({text,kind:text[0]==='"'?'text':/^\d/.test(text)?'number':/^[A-Za-z_]/.test(text)?'name':'symbol',line:i+1,col:at+1});at+=text.length;
  }
 });
 return result;
}
const precedence:Record<string,number>={or:1,and:2,'==':3,'!=':3,'<':4,'>':4,'<=':4,'>=':4,'+':5,'-':5,'*':6,'/':6,'%':6,'**':8};
function expression(ts:Tok[]):Expr{
 let i=0;const take=()=>{const t=ts[i++];if(!t)throw Error('Expected expression.');return t;};
 const expect=(s:string)=>{if(take().text!==s)throw Error('Expected '+s);};
 function parse(min=0):Expr{
  const t=take();let left:Expr;
  if(t.text==='-'||t.text==='not')left={kind:'unary',op:t.text,arg:parse(7)};
  else if(t.text==='('){left=parse();expect(')');}
  else if(t.text==='['){const items:Expr[]=[];if(ts[i]?.text!==']'){do{items.push(parse());if(ts[i]?.text!==',')break;i++;}while(true);}expect(']');left={kind:'list',items};}
  else if(t.kind==='number')left={kind:'literal',value:Number(t.text)};
  else if(t.kind==='text')left={kind:'literal',value:JSON.parse(t.text)};
  else if(t.text==='true'||t.text==='false')left={kind:'literal',value:t.text==='true'};
  else if(t.kind==='name')left={kind:'name',name:t.text};
  else throw Error('Expected value, got '+t.text);
  while(i<ts.length){
   if(ts[i].text==='['){i++;const index=parse();expect(']');left={kind:'index',value:left,index};continue;}
   const op=ts[i].text,p=precedence[op];if(!p||p<min)break;i++;left={kind:'binary',op,left,right:parse(p+(op==='**'?0:1))};
  }return left;
 }
 const value=parse();if(i!==ts.length)throw Error('Unexpected '+ts[i].text);return value;
}
export function parseLab(source:string):Stmt[]{
 const tokens=tokenize(source);const lines=source.split(/\r?\n/).map((s,i)=>({line:i+1,indent:s.match(/^ */)![0].length,ts:tokens.filter(t=>t.line===i+1)})).filter(l=>l.ts.length);
 if(lines.length>180)throw Error('Line limit: 180.');
 for(const l of lines)if(l.indent%4||l.ts[0].col!==l.indent+1||l.indent>48)throw Error('Line '+l.line+': use four spaces per level (maximum 12 levels).');
 let i=0;
 function block(indent:number):Stmt[]{
  const out:Stmt[]=[];
  const child=()=>{if(lines[i]?.indent!==indent+4)throw Error('Expected indented block.');return block(indent+4);};
  while(i<lines.length&&lines[i].indent===indent){
   const {line,ts}=lines[i++];const a=ts.map(t=>t.text);const key=a[0];const expr=(from:number,to?:number)=>expression(ts.slice(from,to));
   try{
    if(key==='if'||key==='while'||key==='repeat'){const st:Stmt={kind:key,line,expr:expr(1),body:child()};if(key==='if'&&lines[i]?.indent===indent&&lines[i].ts.map(t=>t.text).join(' ')==='else'){i++;st.other=child();}out.push(st);}
    else if(key==='for'){const dots=a.indexOf('..');if(a[2]!=='in'||dots<4||ts[1]?.kind!=='name')throw Error('Use for i in start..end.');out.push({kind:'for',line,name:a[1],expr:expr(3,dots),end:expr(dots+1),body:child()});}
    else if(key==='read'){if(a.length!==4||ts[1]?.kind!=='name'||a[2]!==':'||!['Int','Num','Text','Bool'].includes(a[3]))throw Error('Use read name:Int (or Num, Text, Bool).');out.push({kind:'read',line,name:a[1],op:a[3]});}
    else if(key==='say')out.push({kind:'say',line,expr:expr(1)});
    else if((key==='break'||key==='continue')&&a.length===1)out.push({kind:key,line});
    else if(ts[0].kind==='name'&&['=','+=','-=','*=','/=','%='].includes(a[1]))out.push({kind:'assign',line,name:key,op:a[1],expr:expr(2)});
    else throw Error('Outside the teaching subset. Use the local SE CLI for full language support.');
   }catch(e){throw Error('Line '+line+': '+(e instanceof Error?e.message:String(e)));}
  }
  if(lines[i]&&lines[i].indent>indent)throw Error('Line '+lines[i].line+': unexpected indentation.');
  return out;
 }
 const ast=block(0);if(i!==lines.length)throw Error('Unexpected block.');return ast;
}
export function runLab(source:string,input='',trace=false){
 const vars:Record<string,Val>=Object.create(null),output:string[]=[],frames:Frame[]=[];let steps=0,cursor=0;
 const stdin=input.trim()?input.trim().split(/\s+/):[];
 const check=()=>{if(++steps>16000)throw Error('Teaching execution step limit reached.');};
 const num=(v:Val)=>{if(typeof v!=='number'||!Number.isFinite(v))throw Error('Expected finite number.');return v;};
 const bool=(v:Val)=>{if(typeof v!=='boolean')throw Error('Expected Bool condition.');return v;};
 const finite=(v:number)=>{if(!Number.isFinite(v)||Math.abs(v)>Number.MAX_SAFE_INTEGER)throw Error('Teaching numeric range exceeded.');return v;};
 const text=(v:Val):string=>Array.isArray(v)?'['+v.map(text).join(', ')+']':String(v);
 const get=(name:string)=>{if(!Object.hasOwn(vars,name))throw Error('Unknown name '+name);return vars[name];};
 function binary(op:string,a:Val,b:Val):Val{
  if(op==='==')return a===b;if(op==='!=')return a!==b;
  if(op==='+'&&(typeof a==='string'||typeof b==='string')){const s=text(a)+text(b);if(s.length>4096)throw Error('Text limit.');return s;}
  const x=num(a),y=num(b);
  if(op==='<')return x<y;if(op==='>')return x>y;if(op==='<=')return x<=y;if(op==='>=')return x>=y;
  if((op==='/'||op==='%')&&y===0)throw Error('Division by zero.');
  return finite(op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?x/y:op==='%'?x%y:x**y);
 }
 function evaluate(e:Expr):Val{
  check();
  if(e.kind==='literal')return e.value;if(e.kind==='name')return get(e.name);
  if(e.kind==='unary')return e.op==='not'?!bool(evaluate(e.arg)):-num(evaluate(e.arg));
  if(e.kind==='list'){if(e.items.length>100)throw Error('List limit.');const values=e.items.map(evaluate);if(values.some(Array.isArray))throw Error('Nested Lists are outside the teaching subset.');return values;}
  if(e.kind==='index'){const v=evaluate(e.value),n=num(evaluate(e.index));if(!Array.isArray(v)||!Number.isInteger(n)||n<0||n>=v.length)throw Error('List index out of bounds.');return v[n];}
  if(e.op==='and')return bool(evaluate(e.left))&&bool(evaluate(e.right));
  if(e.op==='or')return bool(evaluate(e.left))||bool(evaluate(e.right));
  return binary(e.op,evaluate(e.left),evaluate(e.right));
 }
 const capture=(line:number)=>{if(trace&&frames.length<400){const snapshot:Record<string,Val>=Object.create(null);for(const [k,v] of Object.entries(vars).slice(0,80))snapshot[k]=Array.isArray(v)?v.slice(0,20).map(x=>typeof x==='string'?x.slice(0,120):x):typeof v==='string'?v.slice(0,160):v;frames.push({line,vars:snapshot,output:output.slice(-10).map(s=>s.slice(0,240))});}};
 function execute(nodes:Stmt[],inside=false):string|undefined{
  for(const st of nodes){
   check();capture(st.line);
   const value=()=>evaluate(st.expr!);
   try{
    if(st.kind==='assign'){vars[st.name!]=st.op==='='?value():binary(st.op![0],get(st.name!),value());if(Object.keys(vars).length>80)throw Error('Variable limit.');}
    else if(st.kind==='say'){if(output.length>=400)throw Error('Output limit.');output.push(text(value()).slice(0,4096));}
    else if(st.kind==='read'){const raw=stdin[cursor++];if(raw===undefined)throw Error('Missing input.');if(Object.keys(vars).length>=80&&!Object.hasOwn(vars,st.name!))throw Error('Variable limit.');if(st.op==='Text')vars[st.name!]=raw.slice(0,4096);else if(st.op==='Bool'){if(raw!=='true'&&raw!=='false')throw Error('Expected Bool input.');vars[st.name!]=raw==='true';}else{const n=Number(raw);if(!Number.isFinite(n)||(st.op==='Int'&&(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(n))))throw Error('Invalid numeric input.');vars[st.name!]=finite(n);}}
    else if(st.kind==='if'){const r=execute(bool(value())?st.body!:st.other||[],inside);if(r)return r;}
    else if(st.kind==='break'||st.kind==='continue'){if(!inside)throw Error('Loop control outside loop.');return st.kind;}
    else if(st.kind==='for'||st.kind==='repeat'){
     const a=st.kind==='for'?num(value()):1,b=st.kind==='for'?num(evaluate(st.end!)):num(value());
     if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||Math.abs(b-a)>5000)throw Error('Range limit.');
     for(let j=a;j<=b;j++){check();if(st.kind==='for'){vars[st.name!]=j;if(Object.keys(vars).length>80)throw Error('Variable limit.');}if(execute(st.body!,true)==='break')break;}
    }else if(st.kind==='while'){while(bool(value())){check();if(execute(st.body!,true)==='break')break;}}
   }catch(e){throw Error('Line '+st.line+': '+(e instanceof Error?e.message:String(e)));}
  }
 }
 try{if(input.length>8000)throw Error('Input limit.');const ast=parseLab(source);execute(ast);capture(0);return {output,frames,steps,error:'',truncated:trace&&frames.length>=400};}
 catch(e){return {output,frames,steps,error:e instanceof Error?e.message:String(e),truncated:trace&&frames.length>=400};}
}
