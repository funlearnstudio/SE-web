'use client';
import Link from 'next/link';
import { chapterGroups,syntaxLessons } from '@/lib/lessons';
import { useLanguage } from './LanguageProvider';
export function TextbookSidebar({active}:{active?:string}) {
  const {language,t}=useLanguage();
  return <aside className="docs-sidebar textbook-sidebar" aria-label={language==='zh'?'教科書目錄':'Textbook contents'}>
    <Link href="/learn" className="sidebar-link textbook-home">{language==='zh'?'完整課程目錄':'Full table of contents'}</Link>
    {chapterGroups.map(group=><section key={group.id} className="textbook-sidebar-group"><strong>{t(group.title)}</strong>{syntaxLessons.filter(l=>l.group===group.id).map(l=><Link key={l.slug} href={'/learn/'+l.slug} className={'sidebar-link '+(l.slug===active?'textbook-active':'')} aria-current={l.slug===active?'page':undefined}>{String(l.order).padStart(2,'0')}. {t(l.title)}</Link>)}</section>)}
  </aside>;
}
