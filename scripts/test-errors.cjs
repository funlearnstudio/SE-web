const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const ts=require('typescript'),vm=require('node:vm');
const mod={exports:{}};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/error-reference.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{exports:mod.exports,module:mod});
const {errorReference,errorCategories}=mod.exports;
assert.equal(errorReference.length,13);
assert.equal(new Set(errorReference.map(e=>e.code)).size,13);
for(const e of errorReference){
 assert(/^SE\d{3,4}$/.test(e.code));
 assert(errorCategories.some(c=>c.id===e.category));
 for(const k of ['title','cause','fix','prevent'])assert(e[k].zh&&e[k].en,e.code);
 assert(e.bad&&e.good&&e.lessons.length,e.code);
}
if(process.env.SE_EXE){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'se-errors-'));
 try{
  for(const e of errorReference){
   const f=path.join(dir,'sample.se');
   fs.writeFileSync(f,e.bad);
   let r=spawnSync(process.env.SE_EXE,['check',f],{encoding:'utf8',timeout:10000,env:{...process.env,NO_COLOR:'1'}});
   assert.notEqual(r.status,0,e.code+' should fail');
   assert((r.stderr+r.stdout).includes('['+e.code+']'),e.code+'\n'+r.stderr+'\n'+r.stdout);
   fs.writeFileSync(f,e.good);
   r=spawnSync(process.env.SE_EXE,['check',f],{encoding:'utf8',timeout:10000});
   assert.equal(r.status,0,e.code+' fixed example\n'+r.stderr+'\n'+r.stdout);
  }
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
console.log('13 diagnostic entries validated.');
