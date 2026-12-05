#!/usr/bin/env node
// lock.mjs - claim a Jira ticket with an agent-running label, with a 2h stale expiry.
// commands: lock <KEY> | unlock <KEY> | check <KEY>
const [,, cmd, key] = process.argv;
const { JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN } = process.env;
const LOCK_MS = 2 * 60 * 60 * 1000; // a lock older than two hours counts as abandoned
const auth = 'Basic ' + Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');
const api = async (path, opts = {}) => {
  const r = await fetch(`${JIRA_BASE_URL}/rest/api/3${path}`, {
    ...opts,
    headers: { 'Authorization': auth, 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
  if (r.status === 204) return null;
  const t = await r.text();
  if (!r.ok) throw new Error(`Jira ${r.status}: ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
};
const lastLockAge = async () => {
  const d = await api(`/issue/${key}/comment?maxResults=50&orderBy=-created`);
  for (const c of d.comments || []) {
    const text = (c.body?.content || []).flatMap(p => p.content || []).map(n => n.text || '').join(' ');
    const m = text.match(/run-started (\S+)/);
    if (m) return Date.now() - new Date(m[1]).getTime();
  }
  return Infinity; // no lock comment found: nothing fresh holds it
};
const out = (o) => { console.log(JSON.stringify(o)); };
if (!cmd || !key || !JIRA_BASE_URL || !JIRA_EMAIL || !JIRA_API_TOKEN) {
  out({ ok: false, error: 'usage: lock|unlock|check <KEY> with JIRA_BASE_URL/JIRA_EMAIL/JIRA_API_TOKEN in env' });
  process.exit(1);
}
if (cmd === 'lock') {
  const issue = await api(`/issue/${key}?fields=labels`);
  const labels = issue.fields.labels || [];
  if (labels.includes('agent-running')) {
    const age = await lastLockAge();
    if (age < LOCK_MS) { out({ ok: false, locked: false, ticket: key, reason: 'locked', ageMinutes: Math.round(age / 60000) }); process.exit(0); }
    out({ ok: true, note: 'stale lock reclaimed', ageMinutes: Math.round(age / 60000) });
  }
  await api(`/issue/${key}`, { method: 'PUT', body: JSON.stringify({ update: { labels: [{ add: 'agent-running' }] } }) });
  await api(`/issue/${key}/comment`, { method: 'POST', body: JSON.stringify({ body: { type: 'doc', version: 1, content: [{ type: 'paragraph', content: [{ type: 'text', text: `run-started ${new Date().toISOString()}` }] }] } }) });
  out({ ok: true, locked: true, ticket: key });
} else if (cmd === 'unlock') {
  await api(`/issue/${key}`, { method: 'PUT', body: JSON.stringify({ update: { labels: [{ remove: 'agent-running' }] } }) });
  out({ ok: true, locked: false, ticket: key });
} else if (cmd === 'check') {
  const issue = await api(`/issue/${key}?fields=labels`);
  const has = (issue.fields.labels || []).includes('agent-running');
  const age = has ? await lastLockAge() : null;
  out({ ok: true, locked: has, ticket: key, ageMinutes: age === null ? null : Math.round(age / 60000) });
} else {
  out({ ok: false, error: `unknown command ${cmd}` });
  process.exit(1);
}
