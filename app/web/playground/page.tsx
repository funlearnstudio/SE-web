'use client';
import {handleEditorPairs} from '@/lib/editor-pairs';

import { useEffect, useMemo, useRef, useState } from 'react';
import { PageIntro } from '@/components/PageIntro';
import { useLanguage } from '@/components/LanguageProvider';
import { CodeBlock } from '@/components/CodeBlock';
import { highlightSe } from '@/lib/highlight';

const examples = [
  {
    "name": "Web UI",
    "code": "page \"/\"\n    webui.heading \"Hello SE\"\n    webui.paragraph \"Build websites without imports.\"\n    webui.card \"Welcome\" \"Complex concepts. Simple syntax.\"\n    webui.button \"About\" \"/about\"\n\npage \"/about\"\n    webui.heading \"About\"\n    webui.link \"Home\" \"/\"\n"
  },
  {
    "name": "Interactive",
    "code": "make Change\n    html\n        button \"Change message\"\n    js\n        when click\n            webui.text \"#message\" \"Hello from SE\"\n\npage \"/\"\n    webui.heading \"Interactive SE\"\n    webui.output \"message\" \"Ready\"\n    Change\n"
  },
  {
    "name": "Custom component",
    "code": "make Card title\n    html\n        section\n            h2 title\n            p \"Custom component\"\n\n    css\n        background \"white\"\n        padding 24\n        border_radius 12\n\npage \"/\"\n    webui.heading \"My website\"\n    Card \"First card\"\n    Card \"Second card\"\n"
  }
];
const hints = [
  [
    "heading",
    "webui.heading \"Title\"",
    "Page heading",
    "頁面標題"
  ],
  [
    "paragraph",
    "webui.paragraph \"Text\"",
    "Paragraph",
    "段落"
  ],
  [
    "card",
    "webui.card \"Title\" \"Description\"",
    "Content card",
    "內容卡片"
  ],
  [
    "button",
    "webui.button \"About\" \"/about\"",
    "Navigation button",
    "導覽按鈕"
  ],
  [
    "link",
    "webui.link \"Home\" \"/\"",
    "Internal link",
    "站內連結"
  ],
  [
    "input",
    "webui.input \"name\" \"Your name\"",
    "Input field",
    "輸入欄"
  ],
  [
    "output",
    "webui.output \"status\" \"Ready\"",
    "Output panel",
    "輸出區"
  ],
  [
    "text",
    "webui.text \"#status\" \"Done\"",
    "Set text (event)",
    "變更文字（事件）"
  ],
  [
    "value",
    "webui.value \"#name\"",
    "Read input (event)",
    "讀取輸入（事件）"
  ],
  [
    "set_value",
    "webui.set_value \"#name\" \"SE\"",
    "Set input (event)",
    "設定輸入（事件）"
  ],
  [
    "go",
    "webui.go \"/about\"",
    "Navigate (event)",
    "換頁（事件）"
  ],
  [
    "get_json",
    "webui.get_json \"/api/data\"",
    "HTTP JSON (event)",
    "HTTP JSON（事件）"
  ],
  [
    "await",
    "webui.await task",
    "Await (event)",
    "等待請求（事件）"
  ],
  [
    "show",
    "webui.show \"#status\"",
    "Show element (event)",
    "顯示元素（事件）"
  ],
  [
    "hide",
    "webui.hide \"#status\"",
    "Hide element (event)",
    "隱藏元素（事件）"
  ]
];
type Bundle = {html:string;css:string;js:string;ts:string};

function previewDocument(bundle: Bundle) {
  // The generated program is user-controlled. Never run it in the parent page.
  // The opaque-origin iframe blocks credentials, storage, navigation and network.
  const policy = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; font-src data:; connect-src \'none\'; form-action \'none\'; base-uri \'none\'">';
  return bundle.html.replace('<head>', '<head>' + policy)
    .replace(/<link rel="stylesheet" href="\.\/style\.css">/, () => '<style>' + bundle.css.replace(/<\/style/gi,'<\\/style') + '</style>')
    .replace(/<script type="module" src="\.\/app\.js"><\/script>/, () => '<script type="module">' + bundle.js.replace(/<\/script/gi,'<\\/script') + '</script>');
}

export default function WebPlayground() {
  const {language} = useLanguage();
  const zh = language === 'zh';
  const [code,setCode] = useState(examples[0].code);
  const [bundle,setBundle] = useState<Bundle|null>(null);
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);
  const [tab,setTab] = useState<keyof Bundle>('html');
  const [search,setSearch] = useState('');
  const [cursor,setCursor] = useState(0);
  const completion = code.slice(0,cursor).match(/\bwebui\.([A-Za-z_0-9]*)$/);
  const suggestions = completion ? hints.filter(h=>h[0].startsWith(completion[1])) : [];
  const editor = useRef<HTMLTextAreaElement>(null);
  const highlight = useRef<HTMLPreElement>(null);
  const worker = useRef<Worker|null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout>|null>(null);
  const colored = useMemo(()=>highlightSe(code),[code]);
  useEffect(()=>()=>{worker.current?.terminate();if(timeout.current)clearTimeout(timeout.current);},[]);
  const stop = () => {
    worker.current?.terminate(); worker.current=null;
    if(timeout.current)clearTimeout(timeout.current);
    timeout.current=null;setBusy(false);
  };
  const compile = () => {
    stop();setBusy(true);setBundle(null);
    setMessage(zh?'載入正式 WebAssembly 編譯器…':'Loading the official WebAssembly compiler…');
    try {
      const w = new Worker('/se-web-compiler-worker.mjs',{type:'module'});
      worker.current=w;
      w.onmessage=({data})=>{
        if(worker.current!==w)return;
        if(data?.error)setMessage(String(data.error));
        else if(typeof data?.html==='string'&&typeof data?.css==='string'&&typeof data?.js==='string'&&typeof data?.ts==='string'){
          setBundle(data);setMessage(zh?'Web 編譯成功。':'Web compilation succeeded.');
        } else setMessage('Invalid compiler result.');
        stop();
      };
      w.onerror=()=>{if(worker.current!==w)return;setMessage(zh?'無法載入正式編譯器；請確認 0.10.4 Release 已包含 WASM 資產。':'Official compiler unavailable. Check the 0.10.4 Release for its WASM asset.');stop();};
      timeout.current=setTimeout(()=>{setMessage(zh?'編譯逾時，已停止。':'Compilation timed out and was stopped.');stop();},45000);
      w.postMessage(code);
    }catch(error){setMessage(String(error));stop();}
  };
  const insert=(snippet:string)=>{
    const el=editor.current;
    if(!el){setCode(c=>c+'\n    '+snippet);return;}
    const start=el.selectionStart,end=el.selectionEnd;
    setCode(c=>c.slice(0,start)+snippet+c.slice(end));
    requestAnimationFrame(()=>{el.focus();el.setSelectionRange(start+snippet.length,start+snippet.length);});
  };
  const applyCompletion=(name:string)=>{
    if(!completion)return;
    const start=cursor-completion[1].length;
    setCode(c=>c.slice(0,start)+name+' '+c.slice(cursor));
    const next=start+name.length+1;setCursor(next);
    requestAnimationFrame(()=>{editor.current?.focus();editor.current?.setSelectionRange(next,next);});
  };
  const load=(value:string)=>{stop();setCode(value);setBundle(null);setMessage('');};
  const download=(key:keyof Bundle)=>{
    if(!bundle)return;
    const names={html:'index.html',css:'style.css',js:'app.js',ts:'app.ts'};
    const url=URL.createObjectURL(new Blob([bundle[key]],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=names[key];a.click();URL.revokeObjectURL(url);
  };
  return <div className="container" style={{paddingBottom:72}}>
    <PageIntro eyebrow="SE WEB COMPILER · 0.10.4" title={zh?'真正的 SE Web 編譯器':'Actual SE Web compiler'} description={zh?'使用 C++ Web 編譯器的 WebAssembly 版本，在瀏覽器編譯 HTML、CSS、JS 和 TS。webui 已內建，不需 use。':'Compile HTML, CSS, JS and TS with the C++ Web compiler built as WebAssembly. webui is built in; no use required.'}/>
    <div className="example-tabs">{examples.map(e=><button className="example-tab" key={e.name} onClick={()=>load(e.code)}>{e.name}</button>)}</div>
    <div className="web-compiler-grid">
      <section className="editor-pane">
        <div className="playground-toolbar"><strong>app.se</strong><div className="editor-actions"><button className="run-button" disabled={busy} onClick={compile}>{busy?(zh?'編譯中…':'Compiling…'):(zh?'編譯與預覽':'Compile & preview')}</button>{busy&&<button className="reset-button" onClick={()=>{stop();setMessage(zh?'已停止。':'Stopped.');}}>{zh?'停止':'Stop'}</button>}</div></div>
        <div className="code-editor-wrap">
          <pre ref={highlight} className="code-highlight" aria-hidden="true" dangerouslySetInnerHTML={{__html:colored}}/>
          <textarea ref={editor} className="code-editor" value={code} spellCheck={false} aria-label="SE Web source" onChange={e=>{setCode(e.target.value);setCursor(e.target.selectionStart);}} onSelect={e=>setCursor(e.currentTarget.selectionStart)} onScroll={e=>{if(highlight.current){highlight.current.scrollTop=e.currentTarget.scrollTop;highlight.current.scrollLeft=e.currentTarget.scrollLeft;}}} onKeyDown={e=>{if(handleEditorPairs(e,setCode,'se',false,setCursor))return;if(e.key==='Tab'&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.nativeEvent.isComposing){e.preventDefault();if(suggestions.length)applyCompletion(suggestions[0][0]);else insert('    ');}else if(e.key==='Escape')setCursor(0);}}/>
        </div>
        {suggestions.length>0&&<div className="web-autocomplete" role="listbox" aria-label="webui autocomplete">{suggestions.slice(0,12).map(h=><button key={h[0]} type="button" onMouseDown={e=>e.preventDefault()} onClick={()=>applyCompletion(h[0])}><code>{h[0]}</code><span>{zh?h[3]:h[2]}</span><small>{h[1]}</small></button>)}</div>}
      </section>
      <section className="web-preview">
        <div className="playground-toolbar"><strong>{zh?'網頁預覽':'Web preview'}</strong></div>
        {bundle?<iframe title="SE Web preview" sandbox="allow-scripts" referrerPolicy="no-referrer" srcDoc={previewDocument(bundle)}/>:<div className="web-build-message">{zh?'按編譯與預覽，這裡會顯示生成的網站。':'Compile to preview the generated website here.'}</div>}
      </section>
    </div>
    {message&&<div className="notice web-build-message" role="status">{message}</div>}
    <p>{zh?'預覽在隔離 iframe 中執行，禁止網路請求、表單提交及存取官網資料；正式網站部署後仍可使用正常 Browser API。':'Preview runs in an isolated iframe without network requests, form submission or access to site data. Normal Browser APIs remain available in deployed sites.'}</p>
    <section className="section-tight">
      <div className="section-heading"><div><h2>webui {zh?'語法提示':'API hints'}</h2><p>{zh?'點擊插入範例。頁面元件放在 page 內，互動 API 放在 when 內。':'Click to insert an example. Page helpers belong in page; browser actions belong in when.'}</p></div><input className="search-input" value={search} onChange={e=>setSearch(e.target.value)} placeholder={zh?'搜尋語法':'Search API'}/></div>
      <div className="web-hints">{hints.filter(h=>h.join(' ').toLowerCase().includes(search.toLowerCase())).map(h=><button key={h[0]} onClick={()=>insert(h[1])} title={h[1]}><code>webui.{h[0]}</code><br/>{zh?h[3]:h[2]}</button>)}</div>
    </section>
    {bundle&&<section className="section-tight"><div className="section-heading"><h2>{zh?'真正的編譯輸出':'Actual compiler output'}</h2><button className="button-quiet" onClick={()=>download(tab)}>{zh?'下載目前檔案':'Download current file'}</button></div><div className="example-tabs">{(['html','css','js','ts'] as const).map(k=><button key={k} className={'example-tab '+(tab===k?'active':'')} onClick={()=>setTab(k)}>{k.toUpperCase()}</button>)}</div><div className="web-output"><CodeBlock code={bundle[tab]} title={tab.toUpperCase()}/></div></section>}
  </div>;
}
