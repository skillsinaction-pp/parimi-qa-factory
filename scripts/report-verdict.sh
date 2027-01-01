#!/usr/bin/env bash
set -uo pipefail
jq -r '.check_runs[] | "\(.name): \(.conclusion // "pending") \(.html_url)"' /tmp/checks.json > /tmp/lines.txt
cat /tmp/lines.txt
VERDICT=PASS
for n in playwright loop review; do
  c=$(jq -r --arg n "$n" '.check_runs[] | select(.name==$n) | .conclusion' /tmp/checks.json)
  [ "$c" = success ] || VERDICT="HOLD - $n is $c"
done
TOK="${JIRA_TOKEN:-$(cat ~/.jira-token)}"
OPEN=$(curl -sS -u "$JIRA_EMAIL:$TOK" "https://$JIRA_SITE/rest/api/3/search/jql?jql=project%3DPP%20AND%20statusCategory%20!%3DDone" | jq -r '.issues | length')
[ "${OPEN:-0}" -gt 0 ] && VERDICT="HOLD - an open defect blocks the release"
{ echo "Factory report - $VERDICT"; cat /tmp/lines.txt; } > /tmp/body.txt
echo "$VERDICT"
