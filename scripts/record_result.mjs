import { readFileSync, writeFileSync } from 'node:fs';
const [id, status, ...pairs] = process.argv.slice(2);
const file = new URL('../eval/results.json', import.meta.url);
const rows = JSON.parse(readFileSync(file, 'utf8'));
const row = rows.find((r) => r.id === id);
if (!row || !['PASS', 'FAIL', 'not_run'].includes(status)) {
  console.error('Usage: node scripts/record_result.mjs P01 PASS|FAIL|not_run call_id=.. channel=web|phone median_turn_ms=.. worst_turn_ms=.. notes=".."');
  process.exit(1);
}
row.status = status;
row.date = new Date().toLocaleDateString('en-CA');
for (const pair of pairs) {
  const [key, ...rest] = pair.split('=');
  const value = rest.join('=');
  if (!(key in row) || key === 'id' || key === 'status') { console.error(`Unknown field: ${key}`); process.exit(1); }
  if (key.endsWith('_ms')) {
    if (!(Number(value) > 0)) { console.error(`${key} must be a number`); process.exit(1); }
    row[key] = Number(value);
  } else row[key] = value;
}
writeFileSync(file, JSON.stringify(rows, null, 2) + '\n');
console.log(row);
