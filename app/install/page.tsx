'use client';

import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { PageIntro } from '@/components/PageIntro';
import { useLanguage } from '@/components/LanguageProvider';

export default function InstallPage() {
  const { language } = useLanguage();
  const zh = language === 'zh';
  return (
    <div className="container" style={{ paddingBottom: 72 }}>
      <PageIntro
        eyebrow="INSTALL SE 0.10.4"
        title={zh ? '安裝與核心工作流程' : 'Install and start building'}
        description={zh ? '預編譯版本可直接使用 REPL、run、check、check-all、test 與 web build。Native `se build` 另外需要 C++20 compiler。' : 'The prebuilt release supports the REPL, run, check, check-all, test, and web build. Native `se build` additionally requires a C++20 compiler.'}
      />
      <div className="install-grid">
        <section className="install-card">
          <h2>macOS / Linux</h2>
          <p>{zh ? '使用正式安裝腳本，完成後執行 se doctor 檢查環境。' : 'Use the release installer, then verify the environment with se doctor.'}</p>
          <CodeBlock title="Terminal" code={'curl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | sh\n\nse --version\nse doctor'} />
        </section>
        <section className="install-card">
          <h2>Windows PowerShell</h2>
          <p>{zh ? '在 PowerShell 執行安裝指令並驗證 CLI。' : 'Run the installer in PowerShell, then verify the CLI.'}</p>
          <CodeBlock title="PowerShell" code={'irm https://raw.githubusercontent.com/funlearnstudio/SE/main/install.ps1 | iex\n\nse --version\nse doctor'} />
        </section>
      </div>

      <section className="section-tight">
        <div className="section-heading"><div><h2>{zh ? '每天會用到的指令' : 'The core workflow'}</h2><p>{zh ? '檢查、執行、測試、Native build 和 Web build 使用同一個 `se` CLI。' : 'Check, run, test, build native programs, and compile Web projects through one `se` CLI.'}</p></div></div>
        <CodeBlock title="Terminal" code={'se --version                 # 0.10.4\nse check app.se              # C++ static checking\nse check-all .                # project checks\nse run app.se                # C++ implementation\nse test .                    # tests\nse fmt app.se                # format\nse fmt --check app.se        # format CI check\nse trace app.se              # executed statements\nse debug app.se              # step debugger\nse pkg init                  # local package setup\nse explain make              # keyword help\nse symbols app.se            # resolved symbol types\nse lsp                       # Node.js language server\nse build app.se              # C++20 native build\nse new web mysite            # Web project\nse web check app.se          # Web syntax check\nse web build app.se dist     # Web compiler'} />
      </section>

      <section className="section-tight">
        <div className="section-heading"><div><h2>{zh ? 'VS Code 0.11.3 擴充套件' : 'VS Code 0.11.3 extension'}</h2><p>{zh ? '從 GitHub Release 下載 se-language-0.11.3.vsix，使用 VS Code 的 Extensions → … → Install from VSIX 安裝；擴充套件不會自動更新 CLI。' : 'Download se-language-0.11.3.vsix from the GitHub Release, then select Extensions → … → Install from VSIX. Installing the extension does not update your CLI.'}</p></div></div>
        <p><a href="https://github.com/funlearnstudio/SE/releases/tag/v0.10.4" target="_blank" rel="noreferrer">{zh ? 'SE 0.10.4 正式下載頁' : 'Download SE 0.10.4 release'}</a> · <a href="https://github.com/funlearnstudio/SE/releases/download/v0.10.4/se-language-0.11.3.vsix">{zh ? "下載 VSIX" : "Download VSIX"}</a></p>
      </section>

      <div className="notice">{zh?'請同時更新 CLI 0.10.4 與 VSIX 0.11.3，才能使用編譯器型別資訊及新版錯誤建議。':'Update both CLI 0.10.4 and VSIX 0.11.3 for compiler-backed types and new diagnostic suggestions.'} <Link href="/tools">{zh?'查看 IntelliSense 與診斷教學':'Read the IntelliSense and diagnostics guide'}</Link></div>

      <section className="section-tight">
        <div className="section-heading"><div><h2>{zh ? '從原始碼編譯 SE' : 'Build SE from source'}</h2><p>{zh ? '適合要開發 compiler/runtime 或使用 main 最新 source 的情況。' : 'Use this path when developing the compiler/runtime or testing the latest main source.'}</p></div></div>
        <CodeBlock title="Terminal" code={'git clone https://github.com/funlearnstudio/SE.git\ncd SE\ncmake -S . -B build -DCMAKE_BUILD_TYPE=Release\ncmake --build build --parallel\nctest --test-dir build --output-on-failure\n./build/se --version'} />
      </section>
      <div className="notice warning">
        {zh ? '`se build` 目前的 Native backend 會產生 C++20，因此即使 SE CLI 是用預編譯安裝包安裝，Native build 仍需要系統 C++20 compiler。SE 自編譯器已暫停並不再打包；請使用 run/build/check 或 c 前綴。Metal 支援 Apple GPU；CUDA 需要 NVIDIA Driver，尚未實機驗證。' : '`se build` currently emits C++20. Even when the SE CLI comes from a prebuilt package, native builds still require a system C++20 compiler. The selfhost compiler is suspended and no longer packaged. Use run/build/check or c-prefixed aliases. Metal supports Apple GPUs; CUDA requires an NVIDIA driver and hardware execution is unverified.'}
      </div>
    </div>
  );
}
