#!/usr/bin/env bash
set -uo pipefail
EXPECTED="playwright loop review"
REPO="${GITHUB_REPOSITORY:-$(gh repo view --json nameWithOwner -q .nameWithOwner)}"
SHA="${GITHUB_SHA:-$(git rev-parse HEAD)}"
for i in $(seq 1 20); do
  gh api "repos/$REPO/commits/$SHA/check-runs" > /tmp/checks.json
  done_n=$(jq '[.check_runs[] | select(.status=="completed")] | length' /tmp/checks.json)
  total=$(jq '.check_runs | length' /tmp/checks.json)
  [ "$total" -ge 3 ] && [ "$done_n" -eq "$total" ] && break
  sleep 30
done
bash scripts/report-verdict.sh
