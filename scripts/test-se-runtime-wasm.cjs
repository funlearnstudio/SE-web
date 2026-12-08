const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),ts=require('typescript'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
const cache=new Map();
function load(f){f=path.resolve(f);if(cache.has(f))return cache.get(f).exports;const m={exports:{}};cache.set(f,m);vm.runInNewContext(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{module:m,exports:m.exports,require:n=>load(path.resolve(path.dirname(f),n+'.ts')),console},{filename:f});return m.exports;}
(async()=>{
 const make=(await import(pathToFileURL(path.resolve(process.argv[2])).href)).default;
 const {problems}=load('lib/practice.ts');const {equivalentOutput}=load('lib/judge-languages.ts');
 let mod=await make({print:()=>{},printErr:()=>{}}),count=0,skipped=0,failures=[];
 const run=(code,input='',check=0)=>JSON.parse(mod.ccall('se_practice_execute','string',['string','string','number'],[code,input,check]));
 assert.equal(run('say', '',1).status,'CE');
 assert.equal(run('say not_defined','',1).status,'CE');
 assert.match(run('say not_defined','',1).detail,/SE2001/);
 assert.equal(run('use crypto\nsay 1','',1).status,'CE');
 assert.equal(run('use process\nsay 1','',1).status,'CE');
 assert.equal(run('read n:Int\nsay n','abc\n').status,'RE');
 assert.equal(run('repeat 9000\n    say "long text"').status,'OLE');
 let tasks=0;
 const allowed=new Set(['math','random','statistics','text','encoding','json','path','option','result','numeric','test']);
 for(const p of problems){
  if(p.modules.some(m=>!allowed.has(m))){skipped++;continue;}
  if(tasks++&&tasks%10===0)mod=await make({print:()=>{},printErr:()=>{}});
  const checked=run(p.solution,'',1);
  if(checked.status!=='OK'){failures.push(p.id+' CHECK '+JSON.stringify(checked));continue;}
  for(const c of p.cases){
   const r=run(p.solution,c.input+'\n');count++;
   if(r.status!=='OK'||!equivalentOutput(p.id,r.actual,c.output))failures.push(p.id+' '+JSON.stringify(c)+' => '+JSON.stringify(r));
  }
 }
 console.log('SE original runtime WASM:',tasks,'tasks,',count,'cases,',skipped,'native-only tasks');
 assert.equal(failures.length,0,failures.slice(0,40).join('\n'));
})().catch(e=>{console.error(e);process.exitCode=1;});
