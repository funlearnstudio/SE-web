#!/usr/bin/env bash
# Run on a trusted Linux x86-64 build machine, not inside an untrusted submission.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$(pwd)/se-0.10.4-piston.tar.gz"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
base=https://github.com/funlearnstudio/SE/releases/download/v0.10.4
curl -fsSL "$base/se-0.10.4-linux-x64.tar.gz" -o se-0.10.4-linux-x64.tar.gz
curl -fsSL "$base/SHA256SUMS.txt" -o SHA256SUMS.txt
grep 'se-0.10.4-linux-x64.tar.gz$' SHA256SUMS.txt | sha256sum -c -
mkdir release package
tar -xzf se-0.10.4-linux-x64.tar.gz -C release
exe="$(find release -type f -name se -print -quit)"
test -n "$exe"
install -m 755 "$exe" package/se
install -m 755 "$here/run" "$here/compile" package/
install -m 644 "$here/environment" "$here/metadata.json" package/
tar -czf "$out" -C package .
sha256sum "$out"
