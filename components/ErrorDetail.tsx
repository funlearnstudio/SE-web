'use client';
import Link from 'next/link';
import { CodeBlock } from './CodeBlock';
import {PageIntro} from './PageIntro';
import {useLanguage} from './LanguageProvider';
import {ErrorEntry,errorCategories} from '@/lib/error-reference';
import {lessonBySlug} from '@/lib/lessons';
export function ErrorDetail({entry:e}:{entry:ErrorEntry}){
 const {language,t}=useLanguage();const zh=language==='zh';
 const cat=errorCategories.find(c=>c.id===e.category)!;
 return <div className="container error-reference"><PageIntro eyebrow={e.code+' · '+t(cat.title)} title={t(e.title)} description={t(e.cause)}/>
 <article className="error-detail"><Link href="/errors">← {zh?'返回錯誤百科':'All diagnostic codes'}</Link>
 <section><h2>{zh?'錯誤訊息':'Diagnostic message'}</h2><pre className="tools-diagnostic error-message">{e.message}</pre><p>{zh?'此處顯示代表性訊息，省略號表示依實際程式變動的部分。':'Representative message; ellipses indicate parts that vary by program.'}</p></section>
 <section><h2>{zh?'為什麼發生？':'Why it happens'}</h2><p>{t(e.cause)}</p></section>
 <section><h2>{zh?'錯誤寫法與修正':'Incorrect and corrected code'}</h2><div className="error-example-grid"><div><h3 className="error-bad-label">{zh?'錯誤範例（故意寫錯）':'Incorrect example (intentional)'}</h3><CodeBlock title="bad.se" code={e.bad}/></div><div><h3 className="error-good-label">{zh?'正確寫法':'Corrected example'}</h3><CodeBlock title="fixed.se" code={e.good}/></div></div><p>{t(e.fix)}</p></section>
 <section><h2>{zh?'如何避免再次發生？':'How to prevent it'}</h2><div className="textbook-warning">{t(e.prevent)}</div><p>{zh?'將修正後的程式存成 fixed.se，使用 se check fixed.se 確認，必要時再執行 se run fixed.se。':'Save the corrected source as fixed.se, check it with se check fixed.se, and run it if appropriate.'}</p></section>
 <section><h2>{zh?'相關教科書章節':'Related textbook chapters'}</h2><div className="error-related">{e.lessons.map(slug=><Link key={slug} href={'/learn/'+slug}>{t(lessonBySlug[slug].title)} →</Link>)}</div></section>
 <p className="error-source">{zh?'實作依據：':'Implementation: '}<a href={'https://github.com/funlearnstudio/SE/blob/v0.10.4/'+e.source} target="_blank" rel="noreferrer">{e.source} (v0.10.4)</a></p>
 </article></div>;
}
