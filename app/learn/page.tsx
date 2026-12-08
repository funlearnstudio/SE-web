'use client';
import Link from 'next/link';
import { PageIntro } from '@/components/PageIntro';
import { useLanguage } from '@/components/LanguageProvider';
import { syntaxLessons,chapterGroups } from '@/lib/lessons';
import { TextbookSidebar } from '@/components/TextbookSidebar';

export default function LearnPage(){
  const {language,t}=useLanguage();
  const zh=language==='zh';
  return <div className="container">
    <PageIntro eyebrow="SE TEXTBOOK · 0.10.4" title={zh?'SE 程式設計教科書':'The SE programming textbook'} description={zh?'從零開始，依先修順序學習 SE。每章都有學習目標、語法概念、完整範例、逐步解說、常見錯誤與課後練習。':'Learn SE from the beginning in prerequisite order. Each chapter contains objectives, concepts, a complete example, a walkthrough, common mistakes and practice.'}/>
    <div className="docs-layout"><TextbookSidebar/><section className="docs-main textbook-index">
      <div className="notice">{zh?'適用 SE 0.10.4。建議第一次學習依章節順序閱讀；已有經驗者可直接選擇主題。一般 Playground 是教學模擬器，Web Playground 使用正式 Web 編譯器的 WASM 版本。原生及系統功能請使用本機 CLI。':'For SE 0.10.4. Read in order if new to programming, or jump to a topic. The general Playground is a teaching simulator; Web Playground uses the official Web compiler WASM. Native and system features require the local CLI.'}</div>
      <div className="hero-actions"><Link className="button-primary" href="/learn/hello-se">{zh?'從第一章開始':'Start chapter one'}</Link><Link className="button-secondary" href="/install">{zh?'安裝環境':'Set up SE'}</Link><Link className="button-quiet" href="/errors">{zh?"錯誤百科":"Error reference"}</Link><Link className="button-quiet" href="/tools">{zh?'開發工具':'Developer tools'}</Link></div>
      {chapterGroups.map(group=>{const lessons=syntaxLessons.filter(l=>l.group===group.id);return <section key={group.id} id={group.id} className="textbook-part"><div className="section-heading"><div><h2>{t(group.title)}</h2><p>{zh?'第 '+lessons[0].order+'–'+lessons[lessons.length-1].order+' 章':'Chapters '+lessons[0].order+'–'+lessons[lessons.length-1].order}</p></div></div><div className="lesson-list">{lessons.map(l=><Link key={l.slug} className="lesson-card" href={'/learn/'+l.slug}><span className="lesson-number">{String(l.order).padStart(2,'0')}</span><h3>{t(l.title)}</h3><p>{t(l.summary)}</p></Link>)}</div></section>})}
    </section></div>
  </div>;
}
