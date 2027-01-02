import { execFileSync } from 'node:child_process';
import { writeFileSync, rmSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
const d = mkdtempSync(join(tmpdir(), 'drift-'));
let code = 0;
try {
  execFileSync('node', ['scripts/drift.mjs'], { stdio: 'ignore' });
} catch (e) { code = e.status; }
if (code !== 0) { console.error('clean tree must pass'); process.exit(1); }
writeFileSync('.github/workflows/zz-unknown.yml', 'name: zz\n');
code = 0;
try {
  execFileSync('node', ['scripts/drift.mjs'], { stdio: 'ignore' });
} catch (e) { code = e.status; }
rmSync('.github/workflows/zz-unknown.yml');
if (code !== 1) { console.error('unknown workflow must fail'); process.exit(1); }
console.log('drift test passed');
