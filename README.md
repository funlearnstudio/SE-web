# SE Website

A multi-page Next.js documentation website for the SE programming language.

## Included

- Light-purple, documentation-first design inspired by the clarity of Python.org and modern product sites.
- English-first UI with a persistent Traditional Chinese toggle.
- Full core syntax curriculum with 33 bilingual lessons including SE 0.10.2 native AI.
- Built-in modules including the SE 0.10.2 scientific APIs, documented as standalone packages.
- A dedicated module page with API signatures and a quick-start example for every module, including collections helpers, numeric and data tools, network services, and focused game modules.
- SE Web 0.8 and Browser API guide.
- Browser-only SE core playground simulator.
- Browser simulator supports SE 0.8.0 typed `read` standard input (via a separate stdin field), typed/multidimensional zero-initialized Lists, and legacy multi-variable `ask`. The simulator is not the full SE runtime.
- Installation and CLI workflow pages.
- Responsive layout suitable for desktop and mobile.
- Vercel-ready Next.js App Router project.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework Preset: Next.js.
4. Build command: `npm run build`.
5. No environment variables are required for the documentation site.

## Playground scope

The `/playground` page is a browser simulator for core learning syntax. It does not execute the native C++ SE runtime inside Vercel. Native/platform APIs such as filesystem access, processes, sockets, SQLite, Node.js, and Next.js should be tested with the actual SE CLI.

## Source alignment

The built-in module list and API catalog track the `funlearnstudio/SE` repository and its VS Code `language-data.js` definitions. The site includes the SE 0.10.2 scientific module catalog. Core language lessons retain **SE 0.8.0** features, with installation and scientific workflows updated for **SE 0.10.2**; **SE Web 0.8** is the separate Web language and Browser API documentation version. The experimental SE-written compiler is suspended. Native AI, Autograd and GPU APIs require the installed CLI; Metal matmul is verified and CUDA hardware remains unverified. The browser Playground remains a learning simulator rather than an implementation of the complete production compiler.

## SE 0.10.4

The website documents native IntelliSense and diagnostics, links VSIX 0.11.3, and uses the release-pinned 0.10.4 WebAssembly compiler. The general Playground remains a teaching simulator.

## Textbook

The bilingual SE 0.10.4 textbook contains 37 ordered chapters in five parts. Existing lesson URLs are preserved. Each chapter has objectives, concepts, a complete example, a walkthrough, cautions and a practice solution. Expected results are instructional, not live execution logs. Native, terminal and Web examples are explicitly distinguished.

## Developer hub

Twelve tools under /lab: search, reference, cookbook, style, changelog, roadmap, templates, visualizer, judge, explorer, benchmarks and packages. Visualizer/judge/benchmark use a restricted parser/interpreter with no eval or I/O; full native semantics are not claimed. Explorer uses the existing official Web WASM compiler for Web source only. Packages and progress are browser-local. Public publishing and a native online judge are not provided.

## Practice

Dedicated /practice area: 160 bilingual problems, eight categories and five difficulty levels. /lab/judge redirects to /practice. Online AC is distinct from locally self-checked completion. CI validates reference solutions and test outputs against the released SE CLI.

Practice v2 test bank: every task has at least 20 distinct raw input cases with independently calculated expected answers. Finite input domains use whitespace variants after exercising distinct values. Invalid inputs are documented separately and ungraded because the original tasks do not define a required output for them. Judge regressions cover AC, WA, CE, RE and execution limits. Old passes require revalidation; old local data and source drafts are retained.

## Multi-language practice

SE, Python, C++ and C language selection, separate browser drafts and local verifier. Browser WASM integration for Python, C and C++; see [judge architecture](judge/README.md). The original SE C++ runtime has a pinned-source WASM build pipeline; unsupported modules retain local verification. The existing teaching judge is preserved.

Practice supports language-aware lexical highlighting for SE, Python, C, C++ and Java. Java is an experimental browser-only javac/TeaVM integration with local verifier fallback.

All practice, lab, SE and SE Web source editors share automatic closing pairs for parentheses, square brackets, braces and quotes, selection wrapping, closing-character skipping and paired Backspace. The helper respects comments, strings, IME composition and keyboard shortcuts; it is an editor aid, not a grammar change.

Practice now includes 200 bilingual tasks: 160 existing drills and 40 original scenario-based applications (5 per category), interleaved by prerequisite with stable existing IDs and display numbers. Each application has independently computed public test outputs, at least 20 cases, invalid-input examples, hints and an SE reference program. Applications require the original runtime rather than the limited teaching interpreter. The learning order is default; difficulty sorting and application-only filtering are available. Reference length is guidance only, not a grading requirement.

Practice curriculum: 240 problems (160 drills, 40 applications, 40 advanced challenges). Existing IDs and cases preserved. Every drill includes explicit Chinese variable/definition/output contracts; applications have expanded scenarios and formulas. Challenges follow each application and use independently generated public cases. Source requirements are checked lexically before grading, ignoring comments/literals, and all public cases must pass before a new v3 completion is recorded. This is not a full semantic proof of algorithm choice or reachability. SE-only library/construct exercises require SE for completion. Earlier progress remains in its original storage key; drafts are unchanged. Local self-marking is disabled for required-construct exercises.

Practice expansion: 380 tasks, including 140 new long-form scenario exercises in 28 problem families (five related variants each), each with bilingual contracts, explicit variables/formulas, sample explanation, at least 20 independent public tests, SE reference solution, and invalid-input examples. Original 240 IDs, progress and drafts remain. New tasks are placed after related challenge tasks. Detailed topic filtering spans legacy and expanded tasks. Route-shortcut expected outputs use exact integer square checks to avoid floating-point ceiling errors.


Practice quality audit: the current catalog contains 258 exercises (157 foundational drills, 40 applications, 40 challenges and 21 expanded problems). Removed 112 parameter/scenario-only variants, seven remaining expanded exercises that substantially duplicated existing applications or challenges, and three foundational duplicates. Remaining IDs and original display numbers are preserved; numbering intentionally has gaps. A new exercise must add a meaningful algorithmic, data-model, constraint, or language-feature requirement; a new scenario, constants, variable names, or extra output alone is not sufficient.
