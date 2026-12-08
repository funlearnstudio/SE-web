'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { PageIntro } from '@/components/PageIntro';
import { useLanguage } from '@/components/LanguageProvider';
import { keywordReference } from '@/lib/keyword-reference';
import { highlightSe } from '@/lib/highlight';

const example = 'make div2 w:Int -> Num\n    give w / 2.0\n\nplayer_med = 5\nsay div2 player_med';
const typo = 'score = 100\nsay scroe';
const topics = Object.keys(keywordReference);
export default function ToolsPage() {
  const {language}=useLanguage();
  const zh=language==='zh';
  const [selected,setSelected]=useState('make');
  const [query,setQuery]=useState('');
  const [hover,setHover]=useState<'function'|'variable'|'keyword'>('function');
  const [fixed,setFixed]=useState(false);
  const topic=keywordReference[selected];
  return <div className="container" style={{paddingBottom:72}}>
    <PageIntro eyebrow="SE 0.10.4 · VSIX 0.11.3" title={zh?'智慧提示與編譯器診斷':'IntelliSense & compiler diagnostics'} description={zh?'從第一行程式開始，在編輯器查看 SE 原生簽名、參數、型別及語法教學。錯誤不只指出位置，也提供原因及修正方向。':'Learn directly in your editor with native SE signatures, parameters, types and syntax help. Diagnostics explain the problem and suggest a correction.'}/>
    <div className="hero-actions"><Link href="/install" className="button-primary">{zh?'安裝或更新 SE':'Install or update SE'}</Link><a className="button-secondary" href="https://github.com/funlearnstudio/SE/releases/download/v0.10.4/se-language-0.11.3.vsix">{zh?'下載 VSIX 0.11.3':'Download VSIX 0.11.3'}</a><a className="button-quiet" href="https://github.com/funlearnstudio/SE/releases/tag/v0.10.4">Release 0.10.4</a></div>
    <section className="section-tight">
      <div className="section-heading"><div><h2>{zh?'原生 SE Hover 與參數提示':'Native SE hover & signature help'}</h2><p>{zh?'以下是互動教學示意，不是在瀏覽器執行 VS Code 或原生型別檢查器。':'This is an interactive illustration, not VS Code or the native type checker running in your browser.'}</p></div></div>
      <div className="tools-demo-grid">
        <CodeBlock title="example.se" code={example}/>
        <div className="tools-hover-panel">
          <div className="example-tabs">{(['function','variable','keyword'] as const).map(k=><button key={k} className={'example-tab '+(hover===k?'active':'')} onClick={()=>setHover(k)}>{k==='function'?'div2':k==='variable'?'player_med':'make'}</button>)}</div>
          <div className="tools-hover">
            <pre dangerouslySetInnerHTML={{__html:highlightSe(hover==='function'?'make div2 w:Int -> Num':hover==='variable'?'player_med: Int':'make name a:Type -> Type')}}/>
            <div>{hover==='function'?<><strong>{zh?'參數':'Parameters'}</strong><p>w: Int</p><strong>{zh?'回傳型別':'Returns'}</strong><p>Num</p></>:hover==='variable'?<><strong>{zh?'變數型別':'Variable type'}</strong><p>Int</p><p>{zh?'初始值':'Initializer'}: 5</p></>:<p>{keywordReference.make[language==='zh'?'zh':'en']}</p>}</div>
          </div>
        </div>
      </div>
      <p>{zh?'VS Code 透過 se symbols 向實際型別檢查器取得資訊。程式尚未完成或有錯誤時，提示可能只顯示宣告或 Unknown；Web 程式使用獨立的 Web 檢查流程。':'VS Code obtains resolved symbol types through se symbols. Incomplete or invalid source may show declaration-only information or Unknown; Web source uses a separate validation workflow.'}</p>
    </section>
    <section className="section-tight">
      <div className="section-heading"><div><h2>{zh?'從錯誤找到修正方法':'From error to correction'}</h2><p>{zh?'示範 SE2001 未知名稱與唯一相似名稱建議。':'Illustration of an SE2001 unknown-name diagnostic and a unique spelling suggestion.'}</p></div></div>
      <div className="tools-demo-grid"><CodeBlock title="typo.se" code={fixed?'score = 100\nsay score':typo}/>
        <div className="tools-diagnostic">
          {fixed?<><strong className="tools-success">{zh?'已套用示範修正':'Illustrative fix applied'}</strong><pre>say score</pre><button className="example-tab" onClick={()=>setFixed(false)}>{zh?'重設範例':'Reset example'}</button></>:<>
            <strong className="tools-error">Error on line 2, column 5 [SE2001]</strong>
            <p>Unknown name 'scroe'. No variable, function, type or imported module with this name is visible here.</p>
            <pre>2 | say <span className="tools-error">scroe</span>{'\n'}  |     <span className="tools-error">^~~~~</span></pre>
            <p><strong className="tools-suggestion">Did you mean:</strong> 'score'?</p>
            <p><strong className="tools-hint">Try:</strong> Define the name before using it, check its spelling and capitalization, or check whether it is in the current scope.</p>
            <button className="example-tab" onClick={()=>setFixed(true)}>{zh?'快速修正：scroe → score':'Quick Fix: scroe → score'}</button>
          </>}
        </div>
      </div>
      <p>{zh?'實際 VS Code 會標出錯誤範圍，並在有唯一建議時提供 Quick Fix。編譯器不會自行改寫程式。':'VS Code highlights the range and offers a Quick Fix when there is a unique suggestion. The compiler does not silently rewrite source code.'}</p>
    </section>
    <div className="notice"><Link href="/errors">{zh?"查詢全部 SE 錯誤代碼 →":"Browse all SE diagnostic codes →"}</Link> · <Link href="/errors/SE2001">SE2001</Link></div>
    <section className="section-tight">
      <div className="section-heading"><div><h2>{zh?'SE 語法查詢':'SE syntax reference'}</h2><p>{zh?'與 VSIX 0.11.3 共用的 50 項原生語法說明。':'50 native reference topics from VSIX 0.11.3.'}</p></div><input className="search-input" aria-label={zh?'搜尋語法':'Search syntax'} placeholder={zh?'搜尋語法…':'Search syntax…'} value={query} onChange={e=>setQuery(e.target.value)}/></div>
      <div className="tools-reference-grid">
        <div className="tools-topic-list">{topics.filter(name=>(name+' '+keywordReference[name].en+' '+keywordReference[name].zh).toLowerCase().includes(query.toLowerCase())).map(name=><button key={name} className={'example-tab '+(selected===name?'active':'')} onClick={()=>setSelected(name)}>{name}</button>)}</div>
        <div><h3>{selected}</h3><p>{zh?topic.zh:topic.en}</p><CodeBlock title="SE syntax" code={topic.syntax}/>{topic.se&&<CodeBlock title="SE example" code={topic.se}/>}</div>
      </div>
    </section>
    <section className="section-tight"><h2>{zh?'終端機開發流程':'Terminal workflow'}</h2><CodeBlock title="Terminal" code={'se --version\nse explain make\nse check app.se\nse symbols app.se\nse run app.se\n\n# macOS / Linux\nSE_COLOR=always se check app.se\nSE_COLOR=never se check app.se\n\n# PowerShell\n$env:SE_COLOR = "always"\nse check app.se'}/><p>{zh?'se explain 提供英文 CLI 說明，VS Code 語法說明依介面語言提供中文或英文。se symbols 為工具使用的 TSV 輸出。NO_COLOR 可關閉色彩。':'se explain provides English CLI help; VS Code keyword help follows its Chinese or English interface language. se symbols produces TSV for tools. NO_COLOR disables color.'}</p></section>
  </div>;
}
