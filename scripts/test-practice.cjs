const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),vm=require('node:vm'),ts=require('typescript'),{spawnSync}=require('node:child_process');
const cache=new Map();
function load(f){f=path.resolve(f);if(cache.has(f))return cache.get(f).exports;const m={exports:{}};cache.set(f,m);const js=ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;vm.runInNewContext(js,{module:m,exports:m.exports,require:n=>load(path.resolve(path.dirname(f),n+'.ts')),console},{filename:f});return m.exports;}
const {problems,categories,byId,topics}=load('lib/practice.ts'),{runLab}=load('lib/lab-engine.ts'),{moduleByName}=load('lib/modules.ts'),{lessonBySlug}=load('lib/lessons.ts');
assert.equal(problems.length,258);for(const p of problems){const publicText=[p.title,p.description,p.variables,p.definition,p.input,p.output,p.sampleExplanation,p.hint].filter(Boolean).map(v=>v.zh+' '+v.en).join(' ');assert(!/魔術方塊|科展|電影美術|攝影棚|劇組|speedcubing|\bcubers?\b|science fair/i.test(publicText),p.id+' personalized scenario');}const expanded=problems.filter(p=>p.batch===20261209);assert.equal(expanded.length,21);assert.equal(new Set(expanded.map(p=>p.topic)).size,expanded.length,'one retained exercise per expanded template family');for(const p of expanded){assert.equal(p.kind,'application');assert(p.after&&byId[p.after]);assert(problems.indexOf(byId[p.after])<problems.indexOf(p));assert(p.description.zh.length+p.variables.zh.length+p.definition.zh.length+p.input.zh.length+p.output.zh.length+p.sampleExplanation.zh.length>=500,p.id+' statement length');assert(p.cases.length>=20,p.id);}for(const t of topics){assert(categories.some(c=>c.id===t.category));assert(problems.some(p=>p.topic===t.id));}for(const p of problems)assert(topics.some(t=>t.id===p.topic&&t.category===p.category),p.id+' topic');const challenges=problems.filter(p=>p.kind==='challenge');assert.equal(challenges.length,40);for(const p of challenges){assert.equal(problems[problems.indexOf(p)-1].id,p.after,p.id);assert(p.cases.length>=20,p.id);}const applications=problems.filter(p=>p.kind==='application'&&!p.batch);assert.equal(applications.length,40);for(const p of applications){const index=problems.indexOf(p);assert.equal(problems[index-1].id,p.after,p.id);assert(p.solution.split('\n').filter(s=>s.trim()&&!s.trim().startsWith('#')).length>=10,p.id);assert(p.cases.length>=20,p.id);}assert.equal(new Set(problems.map(p=>p.number)).size,problems.length);assert.equal(problems.filter(p=>!p.kind).length,157);for(const p of problems)if(p.after)assert(byId[p.after],p.id+' missing prerequisite');for(const id of ['difference','rectangle','binary-ones'])assert(!Object.hasOwn(byId,id),id+' duplicate must remain removed');for(const p of expanded)assert(p.id.endsWith('-1'),p.id+' template duplicate');for(const p of categories){assert.equal(applications.filter(a=>a.category===p.id).length,5);assert.equal(challenges.filter(a=>a.category===p.id).length,5);}assert.equal(new Set(problems.map(p=>p.id)).size,problems.length);
for(const c of categories){assert(lessonBySlug[c.lesson]);assert(problems.some(p=>p.category===c.id));}
const {judgePractice}=load('lib/practice-judge.ts');
const {judgeLanguages,equivalentOutput}=load('lib/judge-languages.ts');
const {browserRuntimeSupported}=load('lib/browser-judge.ts');
const {workerSource,browserJudgeDocument}=load('lib/browser-judge-source.ts');
// Validate embedded JavaScript too: TypeScript cannot see syntax errors inside strings.
new vm.Script(workerSource,{filename:'browser-judge-worker.js'});
const frame=browserJudgeDocument().match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(frame,{filename:'browser-judge-frame.js'});
assert(browserRuntimeSupported('python')&&browserRuntimeSupported('cpp')&&browserRuntimeSupported('c'));assert(browserRuntimeSupported('se')&&browserRuntimeSupported('java'));
assert.equal(judgeLanguages.length,5);
assert(equivalentOutput('math-ceil','-0','0'));assert(!equivalentOutput('greeting','-0','0'));
const {highlightLanguage}=load('lib/highlight.ts');
for(const [lang,source,expected] of [
 ['se','say 2','builtin'],
 ['python','def f():\n    print("hi") # x','function'],
 ['cpp','#include <iostream>\nint main(){return 0;}','preprocessor'],
 ['c','/* c */ int main(void){return 0;}','comment'],
 ['java','public class Main { @Override public String toString(){return "x";}}','type-name']
]){const html=highlightLanguage(source,lang);assert(html.includes('se-'+expected),lang);assert(!highlightLanguage('<script>alert(1)</script>',lang).includes('<script>'),lang);}

const {pairEdit}=load('lib/editor-pairs.ts');
for(const lang of ['se','python','c','cpp','java']){
 for(const [left,right] of [['(',')'],['[',']'],['{','}'],['"','"'],["'","'"]]){
  const a=pairEdit('',0,0,left,lang);assert.equal(a.value,left+right);assert.equal(a.start,1);assert.equal(a.end,1);
  const wrap=pairEdit('abc',0,3,left,lang);assert.equal(wrap.value,left+'abc'+right);assert.equal(wrap.start,1);assert.equal(wrap.end,4);
  const del=pairEdit(left+right,1,1,'Backspace',lang);assert.equal(del.value,'');assert.equal(del.start,0);
  const skip=pairEdit(left+right,1,1,right,lang);assert.equal(skip.value,left+right);assert.equal(skip.start,2);
 }
 assert.equal(pairEdit('()',1,1,'[',lang).value,'([])');
 assert.equal(pairEdit('"abc',4,4,'(',lang),null);
 assert.equal(pairEdit('abc',1,1,"'",lang),null);
 assert.equal(pairEdit('abc',0,0,'Tab',lang,true).value,'    abc');
}
assert.equal(pairEdit('# comment',9,9,'(', 'python'),null);
assert.equal(pairEdit('// comment',10,10,'"', 'cpp'),null);
assert.equal(pairEdit('/* comment',10,10,'[','java'),null);
assert.equal(pairEdit('/* comment */ ',14,14,'[','c').value,'/* comment */ []');
assert.equal(pairEdit('"a\\"',3,3,'"','python'),null);
assert.equal(pairEdit('"""hello',8,8,'(', 'python'),null);
assert.equal(pairEdit('1',1,1,"'",'cpp'),null);

const {requiredRules,missingRequirements,submissionComplete}=load('lib/practice-requirements.ts');
assert(problems.filter(p=>!p.kind).every(p=>p.variables?.zh&&p.definition?.zh&&p.outputFields?.zh));
for(const p of problems){const missing=missingRequirements(p,p.solution,'se');assert.equal(missing.length,0,p.id+' reference syntax: '+missing.map(x=>x.id).join(','));}
assert(missingRequirements(byId['skip-five'],'# continue\nsay 0','se').length>0);
assert(missingRequirements(byId['skip-five'],'say "continue"','se').length>0);
assert(missingRequirements(byId['math-sqrt'],'use math\n# math.sqrt\nsay 1','se').length>0);
assert(missingRequirements(byId['math-sqrt'],'use math\nsay "math.sqrt"','se').length>0);
assert(missingRequirements(byId['fn-fibonacci'],'make f n:Int -> Int\n    give n\nsay f 0','se').length>0);
assert(missingRequirements(byId['math-sqrt'],'import math\nprint(math.sqrt(4))','python').length>0);
assert(!submissionComplete(byId['math-sqrt'],'say 0','se',byId['math-sqrt'].cases.map(()=> 'AC')));
assert(!submissionComplete(byId['fibonacci'],byId['fibonacci'].solution,'se',['AC']));
assert(submissionComplete(byId['fibonacci'],byId['fibonacci'].solution,'se',byId['fibonacci'].cases.map(()=> 'AC')));
const errors=[];let cases=0;
const fixture=[{input:'2',output:'2'}];
for(const [code,status] of [['read n:Int\nsay n','AC'],['say 0','WA'],['say','CE'],['if true\n  say 1','CE'],['say missing','RE'],['say 1 / 0','RE'],['say [1][2]','RE'],['read a:Int\nread b:Int','RE'],['while true\n    continue','LIMIT']])assert.equal(judgePractice(code,fixture)[0].status,status,code);
assert.equal(judgePractice('read n:Int\nsay n',[{input:'abc',output:''}])[0].status,'RE');
assert.equal(judgePractice('read b:Bool\nsay b',[{input:'maybe',output:''}])[0].status,'RE');
const norm=s=>s.replace(/\r\n/g,'\n').trim();
const dir=process.env.SE_EXE?fs.mkdtempSync(path.join(os.tmpdir(),'se-practice-')):null;
try{for(const p of problems){
 assert.equal(byId[p.id].id,p.id);assert(p.level>=1&&p.level<=5);assert(p.cases.length>=20,p.id);assert.equal(new Set(p.cases.map(c=>c.input)).size,p.cases.length,p.id);assert(p.invalidCases.length>=1,p.id);if(['remainder','quotient','multiple'].includes(p.id))for(const c of p.cases){const [a,b]=c.input.trim().split(/\s+/).map(Number);assert(b>0,p.id+' invalid divisor '+c.input);if(p.id==='quotient')assert(a>=0&&a%b===0,p.id+' invalid quotient case');}assert(p.starter&&p.solution);
 for(const k of ['title','description','input','output','hint'])assert(p[k].zh&&p[k].en,p.id);
 for(const m of p.modules)assert(moduleByName[m],p.id+' '+m);
 if(dir){const f=path.join(dir,p.id+'.se');fs.writeFileSync(f,p.solution);const check=spawnSync(process.env.SE_EXE,['check',f],{cwd:dir,encoding:'utf8',timeout:5000});if(check.status!==0){errors.push(p.id+' CHECK '+check.stderr+check.stdout);continue;}}
 for(const c of p.cases){cases++;if(p.mode==='online'){const r=runLab(p.solution,c.input);if(r.error||norm(r.output.join('\n'))!==norm(c.output))errors.push(p.id+' LAB '+c.input+' => '+(r.error||r.output.join('\n'))+' expected '+c.output);}
 if(dir){const r=spawnSync(process.env.SE_EXE,['run',path.join(dir,p.id+'.se')],{cwd:dir,input:c.input+'\n',encoding:'utf8',timeout:5000});if(r.status!==0||!(norm(r.stdout||'')===norm(c.output)||(p.id==='math-ceil'&&norm(r.stdout||'')==='-0'&&norm(c.output)==='0')))errors.push(p.id+' CLI '+c.input+' => '+(r.stderr||r.stdout)+' expected '+c.output);}
 }
}}finally{if(dir)fs.rmSync(dir,{recursive:true,force:true});}
if(errors.length){console.error(errors.join('\n---\n'));process.exit(1);}
console.log(problems.length+' problems, '+cases+' cases validated'+(dir?' with released SE':'')+'.');
