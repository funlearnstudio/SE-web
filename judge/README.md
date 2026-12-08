# SE Practice native judge (private beta)

The website uses a Piston-compatible HTTPS execution endpoint, not child_process or eval. See https://github.com/engineer-man/piston and https://piston.readthedocs.io/en/latest/api-v2/. Piston is MIT licensed; no upstream engine code is copied here.

Provision a separate disposable Linux x86-64 VM with cgroup v2. Follow upstream self-host installation and install C, C++, Python and Java packages using Piston's package manager. Check GET /api/v2/runtimes for exact installed versions. Use a patched, reviewed Piston revision; do not run a privileged Piston container on the web server or a machine with private files. The engine is not a security guarantee.

SE custom runtime: run bash judge/piston-se/build-package.sh on a trusted Linux build host. It downloads the official 0.10.4 release and checks SHA256SUMS. Host the generated tarball on your private package repository and append se,0.10.4,<sha256>,<HTTPS tarball URL> to a copy of the Piston package index, then configure PISTON_REPO_URL and install se=0.10.4 via the Piston package manager. The package contains metadata, environment, compile (se check) and run (se run). This package is a candidate integration; verify runtime paths, dynamic libraries and package installation against your pinned Piston build. Never install untrusted packages. Test with the smoke cases below before enabling SE. Do not use public Piston endpoints or embed API tokens in client code.

Set PISTON_DISABLE_NETWORKING=true, PISTON_MAX_CONCURRENT_JOBS=2, PISTON_OUTPUT_MAX_SIZE=8192, PISTON_MAX_PROCESS_COUNT=64, PISTON_MAX_FILE_SIZE=1048576, PISTON_MAX_OPEN_FILES=128. Set CPU, wall-time and memory limits, restrict outbound networking at VM level, restrict disk and network resources and review Java-specific requirements. Put a private authenticated HTTPS gateway in front of /execute only. Do not expose package management, Docker, Isolate, or raw Piston to the internet. Enforce global rate limits and concurrency at the gateway; website instance limits are not distributed. No account system or public admission control exists yet.

Next.js server-only environment variables:
- SE_JUDGE_PISTON_URL=https://your-private-gateway.example/api/v2
- SE_JUDGE_RUNNER_TOKEN=server-to-gateway secret
- SE_JUDGE_ACCESS_TOKEN=at least 32 random characters (private beta users only)
- SE_JUDGE_VERSION_PYTHON=exact installed version
- SE_JUDGE_VERSION_CPP=exact installed version
- SE_JUDGE_VERSION_C=exact installed version
- SE_JUDGE_VERSION_JAVA=exact installed version

No configuration = no remote execution. Never use NEXT_PUBLIC_ for secrets. Set only after checking the isolation service and gateway. The code is sent to the configured executor; inform users. The adapter uses one sandbox execution per public test, so compiled languages recompile each case. No hidden cases, authenticated accounts, ranking, or authoritative submission history yet. The current site remains an educational judge, not a public contest service.

Smoke test: submit each language to a+b with 2 3 => 5; compile error; divide by zero/exception; infinite loop; excessive output; missing runtime; unavailable gateway. Test SE-specific module use and network denial. No user-submitted code may execute outside the sandbox. Local verifier is only for trusted code.
