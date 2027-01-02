// drift.mjs - fails loud if the factory shape drifts.
import { existsSync, readdirSync } from 'node:fs';
const need = [
  '.github/workflows/factory-mini.yml',
  '.github/workflows/factory.yml',
  '.github/workflows/factory-playwright.yml',
  '.github/workflows/qa.yml',
  '.github/workflows/loop.yml',
  '.github/workflows/jira.yml',
  '.github/workflows/pr-gate.yml',
  '.github/workflows/review.yml',
  '.github/workflows/report.yml',
  'lock.mjs',
  'factory/RUNBOOK.md',
  'factory/guard.sh',
  'factory/heal-guard.sh',
  'factory/healer-rules.md',
];
let bad = 0;
for (const f of need) {
  if (existsSync(f)) console.log('ok   ' + f);
  else { console.log('MISS ' + f); bad = 1; }
}
for (const f of readdirSync('.github/workflows')) {
  if (!need.includes('.github/workflows/' + f)) {
    console.log('UNKNOWN .github/workflows/' + f); bad = 1;
  }
}
if (bad) { console.error('DRIFT DETECTED'); process.exit(1); }
console.log('factory shape intact');
