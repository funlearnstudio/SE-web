// Real browser smoke tests. No runner server, only a local static test page and pinned CDN runtime assets.
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),ts=require('typescript'),{chromium}=require('playwright');
const names=['browser-judge-source','judge-languages','browser-judge'];
const code=names.map(n=>'modules['+JSON.stringify(n)+']=function(module,exports,require){\n'+ts.transpileModule(fs.readFileSync('lib/'+n+'.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText+'\n};').join('\n');
const bundle='const modules={},cache={};'+code+'\nfunction load(n){n=n.replace(/^\\.\\//,"");if(!cache[n]){const m={exports:{}};cache[n]=m;modules[n](m,m.exports,load);}return cache[n].exports;}window.judge=load("browser-judge");';
(async()=>{
 const server=http.createServer((req,res)=>{if(req.url==='/se-runtime-0.10.4.mjs'&&fs.existsSync('public/se-runtime-0.10.4.mjs')){res.setHeader('Content-Type','text/javascript');res.setHeader('Access-Control-Allow-Origin','*');fs.createReadStream('public/se-runtime-0.10.4.mjs').pipe(res);return;}res.setHeader('Content-Type','text/html');res.end('<!doctype html><title>Browser judge smoke</title>');});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({headless:true});const page=await browser.newPage();page.on('console',m=>console.log('browser:',m.text().slice(0,300)));page.on('pageerror',e=>console.error(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port);await page.addScriptTag({content:bundle});
  const tests=[
   {lang:'python',source:'import sys\nprint(sum(map(int, sys.stdin.buffer.read().split())))',cases:[['2 3\n','5','AC'],['-7 4\n','-3','AC'],['0 0\n','1','WA']]},
   {lang:'c',source:'#include <stdio.h>\nint main(void){int a,b;scanf("%d%d",&a,&b);printf("%d\\n",a+b);return 0;}',cases:[['2 3\n','5','AC'],['-7 4\n','-3','AC']]},
   {lang:'cpp',source:'#include <iostream>\n#include <vector>\nint main(){int a,b;std::cin>>a>>b;std::vector<int> v{a,b};std::cout<<v[0]+v[1]<<"\\n";}',cases:[['2 3\n','5','AC'],['-7 4\n','-3','AC']]},
   {lang:'python',source:'print(',prepare:'CE'},
   {lang:'python',source:'raise ValueError("bad")',cases:[['','', 'RE']]},
   {lang:'python',source:'while True: pass',cases:[['','','TLE']]},
   {lang:'python',source:'print("x"*9000)',cases:[['','','OLE']]},
  ];
  if(fs.existsSync('public/se-runtime-0.10.4.mjs'))tests.push({lang:'se',source:'read a:Int\nread b:Int\nsay a + b',cases:[['2 3\n','5','AC'],['-7 4\n','-3','AC']]},{lang:'se',source:'use math\nsay math.sqrt 81',cases:[['','9','AC']]},{lang:'se',source:'say missing',prepare:'CE'});
  if(process.env.SE_BROWSER_ONLY==='se')assert(tests.some(t=>t.lang==='se'),'Missing SE runtime asset; no smoke tests would run');
  tests.push({lang:'c',source:'#include <stdio.h>\nint main(void){int x=1;printf("%d\\n",_Generic(x,int:7,default:0));return 0;}',cases:[['','7','AC']]});
  tests.push({lang:'java',source:'import java.util.Scanner;\npublic class Main {public static void main(String[] args){Scanner sc=new Scanner(System.in);int a=sc.nextInt(),b=sc.nextInt();System.out.println(a+b);}}',cases:[['2 3\n','5','AC'],['-7 4\n','-3','AC']]},{lang:'java',source:'public class Main { public static void main(String[] args){int[] a={3,1,2};java.util.Arrays.sort(a);System.out.println(a[0]);}}',cases:[['','1','AC']]},{lang:'java',source:'public class Main { public static void main(String[] args){ int x = ; }}',prepare:'CE'});
  const failures=[];
  for(const t of tests.filter(t=>!process.env.SE_BROWSER_ONLY||t.lang===process.env.SE_BROWSER_ONLY)){
   try{
    const result=await page.evaluate(async t=>{const ctrl=new AbortController(),r=window.judge.createBrowserJudge(ctrl.signal,t.lang);try{const prepared=await r.prepare(t.lang,t.source);const results=[];if(prepared.status==='OK')for(const [input,expected] of t.cases||[])results.push(await r.run(input,'add',expected));return {prepared,results};}finally{r.close();}},t);
    console.log(t.lang,JSON.stringify(result).slice(0,1500));
    assert.equal(result.prepared.status,t.prepare||'OK',JSON.stringify(result.prepared));
    for(let i=0;i<(t.cases||[]).length;i++)assert.equal(result.results[i]?.status,t.cases[i][2],JSON.stringify(result));
   }catch(e){failures.push(t.lang+': '+e.message);}
  }
  assert.equal(failures.length,0,failures.join('\n'));console.log('Browser WASM smoke tests passed.');
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
