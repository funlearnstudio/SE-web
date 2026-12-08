// Validate the complete curriculum, and optionally check main examples with the released CLI.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const ts=require('typescript');
const cache=new Map();
function load(file){
  file=path.resolve(file);
  if(cache.has(file))return cache.get(file).exports;
  const mod={exports:{}};cache.set(file,mod);
  const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  vm.runInNewContext(code,{module:mod,exports:mod.exports,require:n=>load(path.resolve(path.dirname(file),n+'.ts')),console},{filename:file});
  return mod.exports;
}
const {syntaxLessons,chapterGroups,lessonBySlug}=load('lib/lessons.ts');
assert.equal(syntaxLessons.length,37);
assert.equal(chapterGroups.length,5);
assert.equal(new Set(syntaxLessons.map(l=>l.slug)).size,37);
const pair=(value,name)=>{assert(value&&value.en?.trim()&&value.zh?.trim(),name)};
for(const [i,l] of syntaxLessons.entries()){
  assert.equal(l.order,i+1);assert.equal(lessonBySlug[l.slug].slug,l.slug);assert(l.code.trim(),l.slug);
  const c=l.chapter;assert(['native','terminal','web'].includes(c.env));assert(c.goals.length>=2,l.slug);assert(c.sections.length>=2,l.slug);assert(c.walkthrough.length>=2,l.slug);
  for(const field of ['title','summary'])pair(l[field],l.slug+field);
  for(const field of ['pitfall','exercise','solution'])pair(c[field],l.slug+field);
  for(const a of [...c.goals,...c.walkthrough])pair(a,l.slug);
  for(const a of c.sections){pair(a.title,l.slug);pair(a.body,l.slug);}
}
if(process.env.SE_EXE){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'se-textbook-'));
  try{
    for(const l of syntaxLessons){
      // Native interoperability requires an external demo library; terminal examples are shell commands.
      if(l.chapter.env==='terminal'||l.slug==='native-interop')continue;
      const filename=path.join(temp,l.slug+'.se');fs.writeFileSync(filename,l.code);
      const args=l.chapter.env==='web'?['web','check',filename]:['check',filename];
      const r=spawnSync(process.env.SE_EXE,args,{cwd:temp,encoding:'utf8',timeout:15000});
      assert.equal(r.status,0,l.slug+'\n'+r.stdout+'\n'+r.stderr);
    }
    const outputs={'hello-se':'Hello SE\n123','values-variables':'99.5','literals':'first\nsecond','operators':'14\n20','conditions':'B','match-case':'not found','loops':'1\n2\n4\n5\n6','collections':'10\n4','typed-multidimensional-lists-0-8':'99','contest-stdin-0-8':'150','text-bytes':'HELLO\nhello','functions':'8','recursion':'24','practice-algorithms':'-3'};
    for(const [slug,want] of Object.entries(outputs)){
      const l=lessonBySlug[slug];const r=spawnSync(process.env.SE_EXE,['run',path.join(temp,slug+'.se')],{cwd:temp,input:l.chapter.stdin||'',encoding:'utf8',timeout:15000});
      assert.equal(r.status,0,slug+'\n'+r.stderr);assert.equal(r.stdout.trim(),want,slug);
    }
    console.log('Released SE 0.10.4 textbook examples checked.');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
}
console.log('37 bilingual textbook chapters validated.');
