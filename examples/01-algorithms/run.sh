#!/usr/bin/env bash
# Builds and runs every program from installment 1.
#   ./run.sh            C++ programs, plus the MMIX programs if mmixal and mmix are on your PATH
# Needs g++ 13+ (or any compiler with C++23 <format>); set CXX to use another one.
set -euo pipefail
cd "$(dirname "$0")"
CXX="${CXX:-g++}"
out="$(mktemp -d)"
trap 'rm -rf "$out"' EXIT

for prog in euclid average_steps computational_method rewriting verify_claims; do
  echo "=== $prog.cpp"
  "$CXX" -std=c++23 -O2 -Wall -Wextra -pedantic "$prog.cpp" -o "$out/$prog"
  "$out/$prog"
  echo
done

if command -v mmixal >/dev/null 2>&1 && command -v mmix >/dev/null 2>&1; then
  for prog in gcd fib; do
    echo "=== $prog.mms"
    cp "$prog.mms" "$out/"
    (cd "$out" && mmixal "$prog.mms")
    echo "-- register \$1 (the answer) and the cost:"
    (cd "$out" && printf '$1\nq\n' | mmix -I "$prog.mmo")
    echo "-- profile (how many times each instruction ran):"
    (cd "$out" && mmix -P "$prog.mmo" | grep -E '^ +[0-9]+\.|instructions')
    echo
  done
else
  echo "(mmixal/mmix not found on PATH: skipped the MMIX programs. See README.txt.)"
fi
