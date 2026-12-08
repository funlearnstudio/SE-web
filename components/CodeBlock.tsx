'use client';

import { useState } from 'react';
import { highlightSe } from '@/lib/highlight';

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };
  return (
    <div className="code-card">
      <div className="code-toolbar">
        <span>{title ?? 'SE'}</span>
        <button onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre><code dangerouslySetInnerHTML={{ __html: highlightSe(code) }} /></pre>
    </div>
  );
}
