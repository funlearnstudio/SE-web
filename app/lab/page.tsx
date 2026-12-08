'use client';
import Link from 'next/link';
import {PageIntro} from '@/components/PageIntro';
import {useLanguage} from '@/components/LanguageProvider';
import {labSections} from '@/lib/lab-content';
export default function LabHome(){
 const {language,t}=useLanguage();const zh=language==='zh';
 return <div className="container lab-page"><PageIntro eyebrow="SE · DEVELOPER HUB" title={zh?'學習與開發中心':'Learning & developer hub'} description={zh?'十二項工具，從查詢語法、練習解題到編譯與專案管理。':'Twelve tools for reference, practice, compilation and project workflows.'}/>
 <div className="lab-grid">{labSections.map((s,i)=><Link key={s.id} href={s.id==='judge'?'/practice':'/lab/'+s.id} className="error-card"><code>{String(i+1).padStart(2,'0')}</code><h2>{t(s.title)}</h2><p>{t(s.description)}</p><span>{zh?'開啟 →':'Open →'}</span></Link>)}</div></div>;
}
