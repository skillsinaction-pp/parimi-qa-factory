#!/usr/bin/env bash
# Usage: guard.sh <changed-file>...
set -uo pipefail
for f in "$@"; do
  case "$f" in
    tests/*) ;;
    *) echo "GUARD REJECT: $f is outside tests/"; exit 1 ;;
  esac
  if git diff -- "$f" | grep -E '^[+-].*BR-[A-Z]+-[0-9]+' | grep -q .; then
    echo "GUARD REJECT: $f touches a line naming a business rule"; exit 1
  fi
done
echo "GUARD OK"
