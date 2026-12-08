const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const vm=require('node:vm'),ts=require('typescript');
const {spawnSync}=require('node:child_process');
const cache=new Map();
function load(file){file=path.resolve(file);if(cache.has(file))return cache.get(file).exports;const m={exports:{}};cache.set(file,m);const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;vm.runInNewContext(js,{module:m,exports:m.exports,require:n=>load(path.resolve(path.dirname(file),n+'.ts')),console},{filename:file});return m.exports;}
const {labSections,recipes,tracks,problems,templates,releaseHistory}=load('lib/lab-content.ts');
const {lessonBySlug}=load('lib/lessons.ts');const {runLab,parseLab,tokenize}=load('lib/lab-engine.ts');
assert.equal(labSections.length,12);assert.equal(new Set(labSections.map(s=>s.id)).size,12);
for(const track of tracks)for(const slug of track.lessons)assert(lessonBySlug[slug],slug);
assert(releaseHistory.some(r=>r.tag==='v0.10.4'));assert(templates.length>=5);assert(recipes.length>=12);
for(const p of problems)for(const [input,want] of p.cases){const result=runLab(p.solution,input);assert.equal(result.error,'',p.id);assert.equal(result.output.join('\n'),want,p.id);}
const trace=runLab('total = 0\nfor i in 1..5\n    total += i\nsay total','',true);assert.equal(trace.error,'');assert.equal(trace.frames.at(-1).vars.total,15);assert.equal(trace.frames.at(-1).line,0);assert.equal(trace.output[0],'15');
assert.equal(runLab('say 2 + 3 * 4').output[0],'14');
assert.equal(runLab('say (2 + 3) * 4').output[0],'20');
assert.equal(runLab('say 2 ** 3 ** 2').output[0],'512');
assert.equal(runLab('for i in 1..5\n    if i == 2\n        continue\n    if i == 4\n        break\n    say i').output.join('\n'),'1\n3');
assert(runLab('while true\n    say 1').error);
assert(runLab('say globalThis').error);
assert(runLab('say 1 / 0').error);
assert(runLab('break').error);
assert(runLab('say [1][2]').error);
assert.equal(parseLab('say 2')[0].kind,'say');assert.equal(tokenize('say 2')[1].text,'2');
if(process.env.SE_EXE){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'se-lab-'));
 try{
  for(const r of [...recipes,...templates.flatMap(t=>t.files.map(f=>({id:t.id+'-'+f.name,code:f.code,target:t.target})))]){
   const file=path.join(dir,'sample.se');fs.writeFileSync(file,r.code);
   const args=r.target==='web'?['web','check',file]:['check',file];
   const check=spawnSync(process.env.SE_EXE,args,{encoding:'utf8',cwd:dir,timeout:15000});
   assert.equal(check.status,0,r.id+'\n'+check.stderr+'\n'+check.stdout);
  }
  for(const p of problems)for(const [input,want] of p.cases){
   const file=path.join(dir,'solution.se');fs.writeFileSync(file,p.solution);
   const r=spawnSync(process.env.SE_EXE,['run',file],{encoding:'utf8',input,cwd:dir,timeout:15000});
   assert.equal(r.status,0,p.id+'\n'+r.stderr);assert.equal(r.stdout.trim(),want,p.id);
  }
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
console.log('Developer hub data, bounded interpreter and practice solutions validated.');
