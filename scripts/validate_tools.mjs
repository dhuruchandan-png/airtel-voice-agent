import { readFileSync, readdirSync } from 'node:fs';
const dir = new URL('../agent/tools/', import.meta.url);
const base = 'https://api-production-ace1b4c4.up.railway.app/v1/telecom/';
const paths = { verify_account: 'accounts', check_outage: 'outages', run_line_test: 'line-test', raise_ticket: 'tickets' };
const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
let bad = files.length === 4 ? 0 : 1;
for (const file of files) {
  const errors = [];
  try {
    const t = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    const v = t.value;
    const props = Object.keys(t.parameters.properties).sort().join();
    const used = [...JSON.stringify(v.param).matchAll(/%\((\w+)\)s/g)].map((m) => m[1]).sort().join();
    if (t.key !== 'custom_task') errors.push('key');
    if (!['GET', 'POST'].includes(v.method)) errors.push('method');
    if (!paths[t.name] || v.url !== base + paths[t.name]) errors.push('url');
    if (!v.api_token.startsWith('Bearer ')) errors.push('api_token');
    if (v.headers['X-Mesa-Soft-Errors'] !== '1') errors.push('soft errors header');
    if ([...t.parameters.required].sort().join() !== props) errors.push('required');
    if (used !== props) errors.push('%(name)s');
    if (!t.pre_call_message) errors.push('pre_call_message');
    if (!t.description.includes('Sorry, I c')) errors.push('failure line');
  } catch (e) {
    errors.push(e.message);
  }
  if (errors.length) bad = 1;
  console.log(file, errors.length ? `FAIL: ${errors.join(', ')}` : 'ok');
}
console.log(bad ? 'NOT OK' : 'ALL OK');
process.exit(bad);
