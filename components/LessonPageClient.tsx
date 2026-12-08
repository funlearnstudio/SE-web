'use client';
import Link from 'next/link';
import { CodeBlock } from './CodeBlock';
import { PageIntro } from './PageIntro';
import { useLanguage } from './LanguageProvider';
import { errorReference } from '@/lib/error-reference';
import { TextbookSidebar } from './TextbookSidebar';
import { TextbookLesson, syntaxLessons,chapterGroups } from '@/lib/lessons';

export function LessonPageClient({lesson}:{lesson:TextbookLesson}) {
  const {language,t}=useLanguage();
  const zh=language==='zh', ch=lesson.chapter;
  const index=syntaxLessons.findIndex(l=>l.slug===lesson.slug);
  const prev=syntaxLessons[index-1],next=syntaxLessons[index+1];
  const group=chapterGroups.find(g=>g.id===lesson.group)!;
  const environment=ch.env==='terminal'?(zh?'本機終端機':'Local terminal'):ch.env==='web'?(zh?'SE Web 編譯器':'SE Web compiler'):(zh?'本機 SE CLI':'Local SE CLI');
  return <div className="container">
    <PageIntro eyebrow={t(group.title)+' · '+(zh?'第 '+lesson.order+' 章':'Chapter '+lesson.order)} title={t(lesson.title)} description={t(lesson.summary)}/>
    <div className="docs-layout">
      <TextbookSidebar active={lesson.slug}/>
      <article className="docs-main lesson-content textbook-chapter">
        <div className="textbook-meta"><span>{zh?'第 '+lesson.order+' / '+syntaxLessons.length+' 章':'Chapter '+lesson.order+' of '+syntaxLessons.length}</span><span>{environment}</span><Link href="/install">{zh?'安裝 SE 0.10.4':'Install SE 0.10.4'}</Link></div>
        <div className="textbook-progress" role="progressbar" aria-label={zh?'章節位置':'Chapter position'} aria-valuenow={lesson.order} aria-valuemin={0} aria-valuemax={syntaxLessons.length}><div style={{width:(lesson.order/syntaxLessons.length*100)+'%'}}/></div>
        {prev&&<p className="textbook-prereq">{zh?'建議先修：':'Recommended prerequisite: '}<Link href={'/learn/'+prev.slug}>{t(prev.title)}</Link></p>}
        <section className="textbook-objectives" id="objectives"><h2>{zh?'學習目標':'Learning objectives'}</h2><ul>{ch.goals.map((v,i)=><li key={i}>{t(v)}</li>)}</ul></section>
        <nav className="textbook-toc" aria-label={zh?'本章目錄':'On this page'}><strong>{zh?'本章目錄':'In this chapter'}</strong>{ch.sections.map((sec,i)=><a key={i} href={'#section-'+(i+1)}>{t(sec.title)}</a>)}<a href="#example">{zh?'完整範例':'Complete example'}</a><a href="#pitfalls">{zh?'常見錯誤':'Common mistakes'}</a><a href="#error-prevention">{zh?"錯誤預防":"Error prevention"}</a><a href="#exercise">{zh?'課後練習':'Practice'}</a></nav>
        {ch.sections.map((section,i)=><section key={i} className="textbook-section" id={'section-'+(i+1)}><h2>{t(section.title)}</h2><p>{t(section.body)}</p>{section.code&&<CodeBlock code={section.code} title="SE"/>}</section>)}
        <section className="textbook-section" id="example"><h2>{zh?'完整範例與逐步解說':'Complete example and walkthrough'}</h2>
          <CodeBlock code={lesson.code} title={ch.env==='terminal'?'Terminal':ch.env==='web'?'app.se':'main.se'}/>
          {ch.stdin&&<><h3>{zh?'輸入測資':'Sample input'}</h3><pre className="textbook-output">{ch.stdin}</pre></>}
          <h3>{zh?'程式如何運作':'How it works'}</h3><ol className="textbook-steps">{ch.walkthrough.map((v,i)=><li key={i}>{t(v)}</li>)}</ol>
          {ch.output&&<><h3>{zh?'預期結果':'Expected result'}</h3><pre className="textbook-output">{t(ch.output)}</pre></>}
          {ch.env==='web'?<><p>{zh?'將程式存為 app.se，使用 Web 專用檢查及編譯指令，或在 Web Playground 編譯。':'Save as app.se and use Web-specific checking and compilation, or compile in Web Playground.'}</p><CodeBlock title="Terminal" code={'se web check app.se\nse web build app.se dist'}/><Link href="/web/playground">{zh?'開啟 Web Playground':'Open Web Playground'}</Link></>:ch.env==='native'&&lesson.slug!=='native-interop'?<p>{zh?'執行方法：將程式存為 main.se，先在終端機執行 se check main.se，再執行 se run main.se。網頁模擬器不支援全部原生功能。':'Save as main.se, run se check main.se, then se run main.se in a terminal. The browser simulator does not support every native feature.'}</p>:null}
        </section>
        <section className="textbook-section" id="pitfalls"><h2>{zh?'常見錯誤與注意事項':'Common mistakes and cautions'}</h2><div className="textbook-warning">{t(ch.pitfall)}</div>{lesson.notes?.length?<ul>{lesson.notes.map((v,i)=><li key={i}>{t(v)}</li>)}</ul>:null}</section>
        <section className="textbook-section" id="error-prevention"><h2>{zh?'錯誤預防與排查':'Error prevention and troubleshooting'}</h2><p>{ch.env==='web'?(zh?'先使用 se web check app.se 檢查網頁語法。':'Check Web syntax with se web check app.se first.'):ch.env==='terminal'?(zh?'核對指令、檔案路徑和執行環境，閱讀完整輸出。':'Verify commands, file paths and environment; read the full output.'):(zh?'先執行 se check main.se，再測試一般與邊界輸入。':'Run se check main.se first, then test normal and boundary inputs.')}</p>{errorReference.filter(e=>e.lessons.includes(lesson.slug)).map(e=><div className="lesson-error-note" key={e.code}><Link href={'/errors/'+e.code}><code>{e.code}</code> · {t(e.title)} →</Link><p>{t(e.prevent)}</p></div>)}<Link href="/errors">{zh?'查看完整錯誤百科 →':'Browse all diagnostic codes →'}</Link></section>
        <section className="textbook-section" id="exercise"><h2>{zh?'課後練習':'Practice exercise'}</h2><p>{t(ch.exercise)}</p><details className="textbook-answer"><summary>{zh?'查看參考解答':'Show suggested solution'}</summary><CodeBlock title={ch.env==='terminal'&&lesson.slug!=='developer-diagnostics'?'Terminal':'Reference'} code={t(ch.solution)}/></details></section>
        <section className="textbook-section textbook-review"><h2>{zh?'本章重點回顧':'Chapter review'}</h2><ul>{ch.goals.map((v,i)=><li key={i}>{t(v)}</li>)}</ul></section>
        <div className="lesson-nav"><div>{prev&&<Link href={'/learn/'+prev.slug}>← {zh?'上一章：':'Previous: '}{t(prev.title)}</Link>}</div><div>{next?<Link href={'/learn/'+next.slug}>{zh?'下一章：':'Next: '}{t(next.title)} →</Link>:<Link href="/modules">{zh?'繼續查閱模組 →':'Explore module reference →'}</Link>}</div></div>
      </article>
    </div>
  </div>;
}
