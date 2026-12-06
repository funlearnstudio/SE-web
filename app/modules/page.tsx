'use client';

import { PageIntro } from '@/components/PageIntro';
import { moduleCount } from '@/lib/modules';
import { ModulesDirectory } from '@/components/ModulesDirectory';
import { useLanguage } from '@/components/LanguageProvider';

export default function ModulesPage() {
  const { language } = useLanguage();
  const zh = language === 'zh';
  return (
    <div className="container">
      <PageIntro
        eyebrow="SE STANDARD LIBRARY"
        title={zh ? `${moduleCount} 個 Built-in Modules` : `${moduleCount} built-in modules`}
        description={zh ? 'SE 0.10.1 模組參考、原生 AI 與科學運算 API。' : 'SE 0.10.1 module reference, native AI and scientific computing APIs.'}
      />
      <div style={{ paddingBottom: 72 }}>
        <ModulesDirectory />
      </div>
    </div>
  );
}
