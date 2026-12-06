#!/usr/bin/env bash
# heal-guard.sh <test file> <before copy>
# A heal may touch locators and waits. It must not weaken the checks.
# Fails if: any other file changed, the number of checks dropped, or an expected value changed.
set -e
T="$1"; B="$2"
CHANGED=$(git status --porcelain | grep -v -E '^\?\? (heals/|work/|factory/plans/)' | awk '{print $2}' | grep -v -x "$T" || true)
[ -z "$CHANGED" ] || { echo "GUARD: heal touched other files: $CHANGED"; exit 1; }
count() { grep -c -E "process\.exit\(1\)|assert|expect|throw new Error" "$1" || true; }
[ "$(count "$T")" -ge "$(count "$B")" ] || { echo "GUARD: heal removed a check ($(count "$B") -> $(count "$T"))"; exit 1; }
exp() { grep -o -E "(expected|EXPECT)[^;]*|toBe\([^)]*\)|=== *[0-9a-z'\"]+" "$1" | sort; }
[ "$(exp "$T")" = "$(exp "$B")" ] || { echo "GUARD: heal changed an expected value"; exit 1; }
echo "GUARD ok: checks kept, expected values unchanged"
