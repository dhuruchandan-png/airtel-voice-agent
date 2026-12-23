import { readFileSync, writeFileSync, cpSync, mkdirSync } from 'node:fs';
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const set = read('eval/eval_set.json');
const results = Object.fromEntries(read('eval/results.json').map((r) => [r.id, r]));
const cell = (s) => String(s ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n');

writeFileSync('eval/eval_set.md', '# Eval set (generated from eval_set.json)\n\n' + table(
  ['ID', 'Account', 'Caller says', 'Expected tools', 'Expected', 'Must not', 'Pass rule'],
  set.map((c) => [c.id, c.seed_account, c.caller_lines.join(' / '), c.expected_tool_calls.map((t) => t.tool).join(' > ') || 'none', c.expected_behaviour, c.must_not, c.pass_rule])) + '\n');

mkdirSync('one_pager', { recursive: true });
cpSync('agent/prompt.md', 'one_pager/prompt.md');
cpSync('agent/transfer.md', 'one_pager/transfer.md');
cpSync('agent/tools', 'one_pager/tools', { recursive: true });
const ran = set.filter((c) => results[c.id].status !== 'not_run');
const passed = ran.filter((c) => results[c.id].status === 'PASS').length;
writeFileSync('one_pager/test_log.md', `# Test log (generated from eval/results.json)\n\nRun: ${ran.length} of ${set.length}. Passed: ${passed} of ${ran.length} run.\n\n` + table(
  ['ID', 'Status', 'Date', 'Channel', 'Call ID', 'Median ms', 'Worst ms', 'Notes'],
  set.map(({ id }) => { const r = results[id]; return [id, r.status, r.date, r.channel, r.call_id, r.median_turn_ms, r.worst_turn_ms, r.notes]; })) + '\n');
console.log('docs built');
