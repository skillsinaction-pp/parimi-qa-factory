// drift.mjs - fails loud if the factory shape drifts.
import { existsSync } from 'node:fs';
const need = [
  '.github/workflows/factory-mini.yml',
  '.github/workflows/qa.yml',
  '.github/workflows/loop.yml',
  '.github/workflows/jira.yml',
  'lock.mjs',
  'factory/RUNBOOK.md',
];
let bad = 0;
for (const f of need) {
  if (existsSync(f)) console.log('ok   ' + f);
  else { console.log('MISS ' + f); bad = 1; }
}
if (bad) { console.error('DRIFT DETECTED'); process.exit(1); }
console.log('factory shape intact');
