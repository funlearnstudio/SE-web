'use client';
import { useState } from 'react';
import Link from 'next/link';
import { PageIntro } from '@/components/PageIntro';
import { useLanguage } from '@/components/LanguageProvider';
import {errorReference,errorCategories} from '@/lib/error-reference';
export default function ErrorIndex(){
 const {language,t}=useLanguage();const zh=language==='zh';
 const [query,setQuery]=useState('');const [category,setCategory]=useState('all');
 const term=query.trim().toLowerCase().replace(/^\[|\]$/g,'');
 const filtered=errorReference.filter(e=>(category==='all'||e.category===category)&&(!term||[e.code,e.title.zh,e.title.en,e.message,e.cause.zh,e.cause.en,e.fix.zh,e.fix.en].join(' ').toLowerCase().includes(term)));
 return <div className="container error-reference">
  <PageIntro eyebrow="SE 0.10.4 · DIAGNOSTICS" title={zh?'SE 錯誤百科':'SE error reference'} description={zh?'搜尋編譯器錯誤代碼，了解發生原因、如何修正與如何預防。':'Look up compiler diagnostic codes, understand their causes, fixes and prevention.'}/>
  <section className="error-search"><label htmlFor="error-query">{zh?'搜尋錯誤代碼或關鍵字':'Search code or keyword'}</label><input id="error-query" className="search-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="[SE2001], Unknown name, 型別"/><div className="example-tabs">{[{id:'all',title:{zh:'全部',en:'All'}},...errorCategories].map(c=><button key={c.id} className={'example-tab '+(category===c.id?'active':'')} aria-pressed={category===c.id} onClick={()=>setCategory(c.id)}>{t(c.title)}</button>)}</div><p role="status">{zh?'找到 '+filtered.length+' 個項目':filtered.length+' results'}</p></section>
  <div className="error-grid">{filtered.map(e=><Link key={e.code} href={'/errors/'+e.code} className="error-card"><code>{e.code}</code><h2>{t(e.title)}</h2><p>{t(e.cause)}</p><span>{zh?'原因、修正與預防 →':'Cause, fix and prevention →'}</span></Link>)}</div>
  {filtered.length===0&&<p>{zh?'沒有相符的項目。試著輸入完整代碼，或搜尋錯誤訊息中的單字。':'No matches. Try a full code or a word from the diagnostic.'}</p>}
  <section className="section-tight"><h2>{zh?'如何預防與排查錯誤':'Preventing and diagnosing errors'}</h2><ol className="textbook-steps"><li>{zh?'先執行 se check app.se；網頁程式使用 se web check app.se。':'Run se check app.se first; use se web check app.se for Web programs.'}</li><li>{zh?'閱讀第一個錯誤的行列位置、原因、Try 及 Did you mean。':'Read the first diagnostic’s location, cause, Try and Did you mean.'}</li><li>{zh?'確認建議符合原始意圖再修改；每次修正後重新檢查。':'Verify suggestions match your intent before editing, then recheck.'}</li><li>{zh?'測試正常、邊界與不合法輸入；不要只確認程式能啟動。':'Test normal, boundary and invalid inputs rather than merely checking startup.'}</li></ol><Link href="/tools">{zh?'學習 IntelliSense 與 Quick Fix →':'Learn IntelliSense and Quick Fix →'}</Link><p>{zh?'此百科對應 SE 0.10.4 已定義的 13 種代碼，SE000 是未細分的預設代碼。範例是教學用，不是此頁的即時編譯結果。':'This reference covers the 13 codes defined in SE 0.10.4, including default SE000. Examples are instructional, not live compiler output.'}</p></section>
 </div>;
}
