# Factory runbook

How the unattended QA factory runs, and what to do when it does not.

## What runs when

| Workflow | Trigger | What it does |
|---|---|---|
| mini-factory | manual dispatch (ticket input) | Runs the loop for one Jira ticket, opens a PR |
| qa | pull request to main | Static gates: README, drift check |
| loop | pull request to main | Runs the suite, heals up to 3 rounds |
| jira | pull request to main | Comments the result back on the ticket |
| pr-gate | pull request to main | Runs the whole Playwright suite |
| review | pull request to main | Checks ticket, branch and diff, then approves or requests changes |
| report | pull request to main | Waits for the checks, writes the verdict on the PR |
| factory-playwright | manual dispatch (ticket input) | The generator: claim, plan, write, heal, open the PR |

lock.mjs: one ticket per run, one run per ticket. A lock older than 2 hours is stale and is reclaimed.

## Secrets

| Name | Lives in | Scope | Used by |
|---|---|---|---|
| JIRA_BASE_URL | repo secret | site URL | jira.yml |
| JIRA_EMAIL | repo secret | account email | jira.yml |
| JIRA_API_TOKEN | repo secret | API token | jira.yml |
| CODEX_AUTH_JSON | repo secret | Codex login | factory.yml, factory-playwright.yml |
| GH push token | local git credentials | repo + workflow | you, at push time |
| GITHUB_TOKEN | built in | per run | every workflow |

Names only, never values. Rotate tokens on a schedule and on any leak.

## Budgets and failure playbook

- One ticket per run. One run per ticket. Two-hour stale lock.
- Symptom: Jira API answers 404 "issue does not exist" with a scoped token.
  Fix: call the gateway, api.atlassian.com/ex/jira/<cloudId>/rest/api/3/...
  Cloud id comes from /_edge/tenant_info. Scoped tokens never work on the site URL.
- Symptom: run never starts. Fix: check the lock file and the Actions tab.
- Symptom: healer loops forever. Fix: it does not - 3 rounds, then it stops red.
- Symptom: schedules skipped. Fix: GitHub disables schedules in idle repos;
  dispatch manually to wake them.
- Symptom: token expired. Fix: rotation playbook - create the replacement,
  prove it writes, then revoke the old one.
