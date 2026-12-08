const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),vm=require('node:vm'),ts=require('typescript'),{spawnSync}=require('node:child_process');
const cache=new Map();
function load(f){f=path.resolve(f);if(cache.has(f))return cache.get(f).exports;const m={exports:{}};cache.set(f,m);const js=ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;vm.runInNewContext(js,{module:m,exports:m.exports,require:n=>load(path.resolve(path.dirname(f),n+'.ts')),console},{filename:f});return m.exports;}
const {problems,categories,byId}=load('lib/practice.ts'),{runLab}=load('lib/lab-engine.ts'),{moduleByName}=load('lib/modules.ts'),{lessonBySlug}=load('lib/lessons.ts');
assert(problems.length>=150);assert.equal(new Set(problems.map(p=>p.id)).size,problems.length);
for(const c of categories){assert(lessonBySlug[c.lesson]);assert(problems.some(p=>p.category===c.id));}
const errors=[];let cases=0;
const norm=s=>s.replace(/\r\n/g,'\n').trim();
const dir=process.env.SE_EXE?fs.mkdtempSync(path.join(os.tmpdir(),'se-practice-')):null;
try{for(const p of problems){
 assert.equal(byId[p.id].id,p.id);assert(p.level>=1&&p.level<=5);assert(p.cases.length>=4);assert(p.starter&&p.solution);
 for(const k of ['title','description','input','output','hint'])assert(p[k].zh&&p[k].en,p.id);
 for(const m of p.modules)assert(moduleByName[m],p.id+' '+m);
 if(dir){const f=path.join(dir,p.id+'.se');fs.writeFileSync(f,p.solution);const check=spawnSync(process.env.SE_EXE,['check',f],{cwd:dir,encoding:'utf8',timeout:5000});if(check.status!==0){errors.push(p.id+' CHECK '+check.stderr+check.stdout);continue;}}
 for(const c of p.cases){cases++;if(p.mode==='online'){const r=runLab(p.solution,c.input);if(r.error||norm(r.output.join('\n'))!==norm(c.output))errors.push(p.id+' LAB '+c.input+' => '+(r.error||r.output.join('\n'))+' expected '+c.output);}
 if(dir){const r=spawnSync(process.env.SE_EXE,['run',path.join(dir,p.id+'.se')],{cwd:dir,input:c.input+'\n',encoding:'utf8',timeout:5000});if(r.status!==0||norm(r.stdout||'')!==norm(c.output))errors.push(p.id+' CLI '+c.input+' => '+(r.stderr||r.stdout)+' expected '+c.output);}
 }
}}finally{if(dir)fs.rmSync(dir,{recursive:true,force:true});}
if(errors.length){console.error(errors.join('\n---\n'));process.exit(1);}
console.log(problems.length+' problems, '+cases+' cases validated'+(dir?' with released SE':'')+'.');
