'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function HomePage() {
  const { language } = useLanguage();
  const zh = language === 'zh';

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-logo-row">
            <Image src="/se-logo.png" alt="SE language logo" width={72} height={72} priority />
            <span>SE PROGRAMMING LANGUAGE · 0.10.4</span>
          </div>
          <h1>{zh ? 'SE 0.10.4：簡單，從第一行到更大的程式。' : 'SE 0.10.4: simple from the first line onward.'}</h1>
          <p>
            {zh
              ? 'SE 是一門低標點、重視安全性的程式語言。使用同一套清楚的語法進行直譯執行、Native build、Web 開發與多種生態系整合。'
              : 'SE is a low-punctuation, safety-first programming language with one readable model across interpreted code, native builds, Web development, and ecosystem bridges.'}
          </p>
          <div className="hero-actions">
            <Link className="button-primary" href="/learn">{zh ? '開始學 SE' : 'Start learning'}</Link>
            <Link className="button-secondary" href="/playground">{zh ? '開啟線上模擬器' : 'Open playground'}</Link>
            <Link className="button-quiet" href="/install">{zh ? '0.10.4 安裝與指令' : '0.10.4 installation and commands'}</Link>
          </div>
        </div>
        <div className="hero-panel" aria-label="SE code example">
          <div className="window-dots"><i /><i /><i /></div>
          <div className="hero-code">
            <span className="kw">use</span> statistics{`\n\n`}
            nums = [<span className="num">10</span>, <span className="num">20</span>, <span className="num">30</span>]{`\n\n`}
            <span className="kw">make</span> report values{`\n`}
            {'    '}average = statistics.mean values{`\n`}
            {'    '}<span className="kw">give</span> <span className="str">"Average: "</span> + average{`\n\n`}
            <span className="kw">say</span> report nums
          </div>
        </div>
      </section>

      <section className="section-tight"><div className="container install-band"><div><h2>{zh?'學習與開發中心':'Learning & developer hub'}</h2><p>{zh?'全站搜尋、程式練習、視覺化、語言參考、專案模板及更多工具。':'Global search, exercises, visualization, language reference, templates and more.'}</p></div><Link className="button-primary" href="/lab">{zh?'開啟開發中心':'Explore the hub'}</Link></div></section>
      <section className="section-tight">
        <div className="container stat-strip">
          <div className="stat"><strong>199</strong><span>{zh ? '科學與 AI 原生 API' : 'native scientific and AI APIs'}</span></div>
          <div className="stat"><strong>.se</strong><span>{zh ? '清楚、低標點的原始碼' : 'clean, low-punctuation source'}</span></div>
          <div className="stat"><strong>GPU</strong><span>{zh ? 'Metal / CUDA 後端' : 'Metal / CUDA backends'}</span></div>
          <div className="stat"><strong>Web</strong><span>{zh ? '輸出 HTML / CSS / JS / TS' : 'HTML / CSS / JS / TS output'}</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>{zh ? '一套語言模型，跨多種用途' : 'One language model, many workflows'}</h2>
              <p>{zh ? '功能可以增加，核心語法仍維持熟悉。' : 'Capability grows without forcing the core language to become noisy.'}</p>
            </div>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon">{'<>'}</div>
              <h3>{zh ? '低標點語法' : 'Low-punctuation syntax'}</h3>
              <p>{zh ? '使用 make、give、say、ask、use，減少不必要的括號、分號與樣板程式。' : 'Use make, give, say, ask and use with fewer parentheses, semicolons and boilerplate.'}</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>{zh ? '靜態檢查' : 'Static checking'}</h3>
              <p>{zh ? '編譯器提供彩色錯誤範圍、錯誤代碼、原因與拼字建議。VS Code 使用同一套 checker。' : 'Compiler diagnostics highlight error ranges, codes, reasons and spelling suggestions. VS Code uses the same checker.'}</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon">→</div>
              <h3>{zh ? '科學運算與 AI' : 'Scientific computing & AI'}</h3>
              <p>{zh ? '原生 C++ 提供數值運算、CNN、RNN、LSTM、Transformer 與 Autograd；Metal 已實測，CUDA 尚待硬體驗證。' : 'Native C++ numerical operations, CNN, RNN, LSTM, Transformer and autodiff. Metal tested; CUDA hardware verification pending.'}</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon">W</div>
              <h3>{zh ? 'SE Web' : 'SE Web'}</h3>
              <p>{zh ? '以 SE component 語法描述 HTML、CSS 與 browser behavior，輸出標準 Web 檔案。' : 'Describe components, HTML, CSS and browser behavior in SE and emit standard Web files.'}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container install-band">
          <div>
            <h2>{zh?'SE 0.10.4 · 智慧開發工具':'SE 0.10.4 · Developer experience'}</h2>
            <p>{zh?'原生 SE 函式簽名、型別提示、50 項語法說明、彩色錯誤與快速修正。':'Native SE signatures, type hover, 50 reference topics, colored diagnostics and quick fixes.'}</p>
          </div>
          <Link className="button-primary" href="/tools">{zh?'探索 IntelliSense 與診斷':'Explore IntelliSense and diagnostics'}</Link>
        </div>
      </section>
      <section className="section-tight">
        <div className="container install-band">
          <div>
            <h2>{zh ? '幾秒鐘開始' : 'Start in a few seconds'}</h2>
            <p>{zh ? 'macOS / Linux 可用安裝腳本取得正式版 SE。' : 'Install the released SE CLI on macOS or Linux, then verify with se doctor.'}</p>
          </div>
          <div className="install-command">curl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | sh{`\n`}se --version{`\n`}se doctor</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>{zh ? '從語法一路學到完整應用' : 'Learn from syntax to complete workflows'}</h2>
              <p>{zh ? '文件依主題拆頁，各個 module 也各自有 API 與使用範例。' : 'The documentation is split into focused lessons, with a dedicated API guide and example for every built-in module.'}</p>
            </div>
            <Link href="/learn">{zh ? '查看完整教學 →' : 'Read the full guide →'}</Link>
          </div>
          <div className="feature-grid">
            <article className="feature-card"><div className="feature-icon">01</div><h3>{zh ? '語法基礎' : 'Language basics'}</h3><p>{zh ? '值、變數、if、loop、function、collection。' : 'Values, variables, conditions, loops, functions and collections.'}</p></article>
            <article className="feature-card"><div className="feature-icon">02</div><h3>{zh ? '安全模型' : 'Safety model'}</h3><p>{zh ? 'try、fallible operation、Option、Result 與型別檢查。' : 'try, fallible operations, Option, Result and type checking.'}</p></article>
            <article className="feature-card"><div className="feature-icon">03</div><h3>{zh ? '標準函式庫' : 'Built-in modules'}</h3><p>{zh ? 'numeric、ai、ml、autograd、tensor、device 與其他工具。' : 'numeric, ai, ml, autograd, tensor, device and other tools.'}</p></article>
            <article className="feature-card"><div className="feature-icon">04</div><h3>{zh ? 'Web 與 Bridge' : 'Web & bridges'}</h3><p>{zh ? 'SE Web、Browser API、JavaScript、TypeScript、Node 與 Next。' : 'SE Web, Browser API, JavaScript, TypeScript, Node and Next bridges.'}</p></article>
          </div>
        </div>
      </section>
    </>
  );
}
