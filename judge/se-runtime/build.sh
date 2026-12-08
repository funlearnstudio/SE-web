#!/usr/bin/env bash
set -euo pipefail
src="$(cd "$1" && pwd)"
out="$(realpath -m "$2")"
here="$(cd "$(dirname "$0")" && pwd)"
test "$(git -C "$src" rev-parse HEAD)" = "3058055dbebe6f762a3d76de5bb51b898180bba2"
mkdir -p "$(dirname "$out")"
cd "$src"
# Reuse the native s_core implementation, excluding code generation and platform CLI.
em++ -std=c++20 -O1 -fexceptions -Iinclude \
 "$here/bridge.cpp" src/lexer/token.cpp src/lexer/lexer.cpp src/parser/parser.cpp \
 src/runtime/error.cpp src/runtime/value.cpp src/runtime/platform_base.cpp src/runtime/advanced.cpp \
 src/runtime/database.cpp src/runtime/expansion.cpp src/runtime/formats.cpp \
 src/modules/modules.cpp src/ffi/ffi.cpp src/interpreter/interpreter.cpp src/type/checker.cpp \
 --no-entry -sMODULARIZE=1 -sEXPORT_ES6=1 -sSINGLE_FILE=1 \
 -sENVIRONMENT=web,node,worker -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=33554432 \
 -sMAXIMUM_MEMORY=268435456 -sSTACK_SIZE=4194304 -sEXPORTED_RUNTIME_METHODS=ccall \
 -o "$out"
