'use client';
import {useState,useEffect,useRef} from 'react';
import {CodeBlock} from './CodeBlock';
import {useLanguage} from './LanguageProvider';
import {judgeLanguages,JudgeLanguage,RemoteResult} from '@/lib/judge-languages';
import {createBrowserJudge,browserRuntimeSupported} from '@/lib/browser-judge';
import type {Problem} from '@/lib/practice';
function save(name:string,text:string){const u=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
const verifier="# SE Practice: local verifier for trusted programs only. NOT a sandbox.\nimport json, subprocess, sys, tempfile\nfrom pathlib import Path\nROOT = Path(__file__).resolve().parent\nLANG = sys.argv[1] if len(sys.argv) > 1 else \"se\"\nDATA = json.loads((ROOT / \"testcases.json\").read_text(encoding=\"utf-8\"))\nCASES = DATA[\"cases\"]\ndef norm(s):\n    return s.replace(\"\\r\\n\", \"\\n\").strip()\ndef same(a, b):\n    a, b = norm(a), norm(b)\n    return a == b or (DATA[\"problem\"] == \"math-ceil\" and a == \"-0\" and b == \"0\")\nwith tempfile.TemporaryDirectory(prefix=\"se-local-judge-\") as d:\n    wd = Path(d)\n    exe = str(wd / (\"main.exe\" if sys.platform == \"win32\" else \"main\"))\n    configs = {\n        \"se\": (\"main.se\", [\"se\", \"check\", \"main.se\"], [\"se\", \"run\", \"main.se\"]),\n        \"python\": (\"main.py\", [sys.executable, \"-m\", \"py_compile\", \"main.py\"], [sys.executable, \"main.py\"]),\n        \"cpp\": (\"main.cpp\", [\"g++\", \"-std=c++20\", \"-O2\", \"main.cpp\", \"-o\", exe], [exe]),\n        \"c\": (\"main.c\", [\"gcc\", \"-std=c17\", \"-O2\", \"main.c\", \"-o\", exe, \"-lm\"], [exe]),\n    }\n    if LANG not in configs:\n        sys.exit(\"Usage: python3 verify.py se|python|cpp|c\")\n    name, build, run = configs[LANG]\n    (wd / name).write_bytes((ROOT / name).read_bytes())\n    try:\n        r = subprocess.run(build, cwd=wd, timeout=20)\n        if r.returncode:\n            sys.exit(\"CE\")\n    except subprocess.TimeoutExpired:\n        sys.exit(\"Compile timeout\")\n    except FileNotFoundError as e:\n        sys.exit(\"Toolchain missing: \" + str(e))\n    passed = 0\n    for i, case in enumerate(CASES, 1):\n        try:\n            r = subprocess.run(run, cwd=wd, input=case[\"input\"] + \"\\n\",\n                               text=True, encoding=\"utf-8\", errors=\"replace\",\n                               capture_output=True, timeout=3)\n            status = \"RE\" if r.returncode else \"AC\" if same(r.stdout, case[\"output\"]) else \"WA\"\n            print(f\"{i}: {status}\")\n            if status == \"AC\":\n                passed += 1\n            else:\n                print(\"Expected:\", case[\"output\"])\n                print(\"Actual:\", (r.stderr or r.stdout)[:4096])\n        except subprocess.TimeoutExpired:\n            print(f\"{i}: TLE\")\n        except FileNotFoundError as e:\n            sys.exit(\"Toolchain missing: \" + str(e))\n    print(f\"{passed}/{len(CASES)} public tests passed\")\n    sys.exit(0 if passed == len(CASES) else 1)\n";
export function MultiJudge({problem:p,selected}:{problem:Problem;selected:JudgeLanguage}){
 const {language}=useLanguage();const zh=language==='zh';
 const l=judgeLanguages.find(x=>x.id===selected)!;
 const starter=selected==='se'?p.starter:l.starter;
 const [code,setCode]=useState(starter),[ready,setReady]=useState(false),[custom,setCustom]=useState(p.cases[0].input),[results,setResults]=useState<RemoteResult[]>([]),[customResult,setCustomResult]=useState<RemoteResult|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[history,setHistory]=useState<{status:string;passed:number;total:number;date:string}[]>([]);
 const abort=useRef<AbortController|null>(null);
 const key='se-multi-draft-v1-'+p.id+'-'+selected,historyKey='se-multi-history-v1-'+p.id+'-'+selected;
 useEffect(()=>{try{setCode(localStorage.getItem(key)??(selected==='se'?localStorage.getItem('se-practice-draft-'+p.id)??starter:starter));const h=JSON.parse(localStorage.getItem(historyKey)||'[]');if(Array.isArray(h))setHistory(h.slice(0,10));}catch{}setReady(true);return()=>abort.current?.abort();},[key,historyKey,starter,p.id,selected]);
 useEffect(()=>{if(ready)try{localStorage.setItem(key,code);}catch{}},[key,code,ready]);
 const seModules=new Set(['math','random','statistics','text','encoding','json','path','option','result','numeric','test']);
 const enabled=browserRuntimeSupported(selected)&&(selected!=='se'||p.modules.every(m=>seModules.has(m)));
 async function execute(all:boolean){
  if(busy||!enabled||!code.trim())return;
  const controller=new AbortController();abort.current=controller;setBusy(true);setError('');setResults([]);setCustomResult(null);
  const rs:RemoteResult[]=[];let runner:ReturnType<typeof createBrowserJudge>|undefined;
  try{
   runner=createBrowserJudge(controller.signal,selected);
   const prepared=await runner.prepare(selected,code);
   if(prepared.status!=='OK'){setError(prepared.status+' · '+(prepared.detail||''));if(all)setResults([prepared]);else setCustomResult(prepared);return;}
   for(let i=0;i<(all?p.cases.length:1);i++){
    if(controller.signal.aborted)break;
    const r=await runner.run(all?p.cases[i].input+'\n':custom,p.id,all?p.cases[i].output:null);
    if(controller.signal.aborted)break;
    if(!all){setCustomResult(r);break;}
    rs.push(r);setResults([...rs]);
    if(['CE','IE','TLE','OLE'].includes(r.status))break;
   }
   if(controller.signal.aborted){setError(zh?'已取消。':'Canceled.');return;}
   if(all){const status=rs.length===p.cases.length&&rs.every(r=>r.status==='AC')?'AC':rs.find(r=>r.status!=='AC')?.status||'IE';const next=[{status,passed:rs.filter(r=>r.status==='AC').length,total:p.cases.length,date:new Date().toISOString()},...history].slice(0,10);setHistory(next);try{localStorage.setItem(historyKey,JSON.stringify(next));}catch{}}
  }catch(e){setError(e instanceof Error?e.message:String(e));}
  finally{runner?.close();if(abort.current===controller){setBusy(false);abort.current=null;}}
 }
 const passed=results.filter(r=>r.status==='AC').length;
 const status=results.length===p.cases.length&&passed===p.cases.length?'AC':results.find(r=>r.status!=='AC')?.status||'—';
 const cmd=selected==='se'?'se check main.se\nse run main.se < input-1.txt':selected==='python'?'python3 main.py < input-1.txt':selected==='cpp'?'g++ -std=c++20 -O2 main.cpp -o main\n./main < input-1.txt':'gcc -std=c17 -O2 main.c -o main\n./main < input-1.txt';
 return <div className="multi-judge"><div className="practice-result-heading"><strong>{l.file}</strong><span>{l.label}</span></div>
 {p.modules.length>0&&selected!=='se'&&<p className="notice">{zh?'這是原本的 SE 函式庫題。其他語言可以練習等價輸出，但評測不驗證是否真的使用指定函式庫。':'This is originally an SE library task. Other languages may implement equivalent output; the judge does not verify use of a particular library.'}</p>}
 <textarea className="lab-editor" aria-label={l.label+' source'} spellCheck={false} maxLength={8000} disabled={busy} value={code} onChange={e=>{setCode(e.target.value);setResults([]);setCustomResult(null);}} onKeyDown={e=>{if(e.key==='Tab'){e.preventDefault();const el=e.currentTarget,a=el.selectionStart,b=el.selectionEnd;setCode(code.slice(0,a)+'    '+code.slice(b));requestAnimationFrame(()=>el.setSelectionRange(a+4,a+4));}}}/>
 <div className="example-tabs"><button className="example-tab" onClick={()=>save(l.file,code)}>{zh?'下載程式':'Download source'}</button><button className="example-tab" disabled={busy} onClick={()=>{if(window.confirm(zh?'重設此語言草稿？':'Reset this language draft?')){setCode(starter);setResults([]);setCustomResult(null);}}}>{zh?'重設':'Reset'}</button></div>
 <h3>{zh?'瀏覽器 WASM 評測（測試版）':'Browser WASM judge (beta)'}</h3>{selected==='se'&&<p>{zh?'使用原版 SE 0.10.4 的 C++ Lexer、Parser、Checker、ModuleLoader 與 Interpreter。資產須通過建置與測試後才會發布；若尚未發布，請使用本機 CLI 或教學模式。':'Uses the original SE 0.10.4 C++ Lexer, Parser, Checker, ModuleLoader and Interpreter. The asset is published only after build and verification; use local CLI or teaching mode if unavailable.'}</p>}
 <div className="notice">{enabled?(zh?'程式在隔離的瀏覽器 Worker 執行，不上傳至評測伺服器。首次需下載固定版本的 WASM 工具鏈；依網速及設備可能較慢。公開測資與本機結果不具競賽防作弊保證。Python 每筆使用新命名空間，但共用 Runtime；C/C++ 每筆建立新 WASM instance。':'Code runs in an isolated browser worker, not an execution server. First use downloads pinned WASM assets. Public tests and local results are not contest-grade. Python uses fresh globals within a shared runtime; C/C++ use fresh WASM instances.'):(zh?'本題所需的 SE 原生模組尚未支援瀏覽器，請使用下方本機評測器。':'This problem requires an SE module not available in the browser. Use the local verifier below.')}</div>
 {enabled&&<><button className="run-button" disabled={busy||!code.trim()} onClick={()=>execute(true)}>{zh?'提交全部正式測資':'Submit all graded cases'} ({p.cases.length})</button>{busy&&<button className="example-tab" onClick={()=>abort.current?.abort()}>{zh?'停止':'Cancel'}</button>}<p role="status">{results.length}/{p.cases.length} · {status} · {passed} AC</p><progress value={results.length} max={p.cases.length}/><h3>{zh?'自訂輸入（不計分）':'Custom input (ungraded)'}</h3><textarea className="lab-stdin" value={custom} maxLength={8000} disabled={busy} onChange={e=>setCustom(e.target.value)}/><button className="example-tab" disabled={busy||!code.trim()} onClick={()=>execute(false)}>{zh?'執行':'Run'}</button>{customResult&&<pre className="textbook-output">{customResult.status+'\n'+customResult.actual+'\n'+(customResult.detail||'')}</pre>}{error&&<p role="alert">{error}</p>}{results.length>0&&<div className="lab-results">{results.map((r,i)=><details key={i}><summary className={r.status==='AC'?'error-good-label':'error-bad-label'}>#{i+1} · {r.status}</summary><pre className="lab-prose">{'Input: '+p.cases[i].input+'\nExpected: '+p.cases[i].output+'\nActual: '+r.actual+'\n'+(r.detail||'')}</pre></details>)}</div>}</>}
 <h3>{zh?'本機評測（無須遠端服務）':'Local judge (no remote service needed)'}</h3><p>{zh?'下載程式、全部測資及 verify.py 到同一個測試資料夾。此腳本只用於你信任的程式，不是安全沙箱。':'Download source, cases and verify.py to one scratch folder. Run only trusted code; the script is not a sandbox.'}</p>
 <div className="example-tabs"><button className="example-tab" onClick={()=>save('testcases.json',JSON.stringify({problem:p.id,cases:p.cases},null,2))}>{zh?'下載測資':'Test cases'}</button><button className="example-tab" onClick={()=>save('verify.py',verifier)}>{zh?'下載多語言評測器':'Multi-language verifier'}</button></div><CodeBlock title="Terminal" code={'python3 verify.py '+selected+'\n# Windows: py verify.py '+selected}/><details><summary>{zh?'手動編譯與執行指令':'Manual compile/run commands'}</summary><CodeBlock title="Terminal" code={cmd}/><button className="example-tab" onClick={()=>save('input-1.txt',p.cases[0].input+'\n')}>input-1.txt</button></details>
 {history.length>0&&<><h3>{zh?'最近提交（本機記錄）':'Recent submissions (local history)'}</h3>{history.map((h,i)=><p key={i}>{h.status} · {h.passed}/{h.total} · {new Date(h.date).toLocaleString()}</p>)}</>}
 </div>;
}
