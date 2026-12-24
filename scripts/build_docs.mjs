import { readFileSync, writeFileSync, cpSync, mkdirSync, existsSync } from 'node:fs';
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const set = read('eval/eval_set.json');
const results = Object.fromEntries(read('eval/results.json').map((r) => [r.id, r]));
const cell = (s) => String(s ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n');

writeFileSync('eval/eval_set.md', '# Eval set (generated from eval_set.json)\n\n' + table(
  ['ID', 'Account', 'Caller says', 'Expected tools', 'Expected', 'Must not', 'Pass rule'],
  set.map((c) => [c.id, c.seed_account, c.caller_lines.join(' / '), c.expected_tool_calls.map((t) => t.tool).join(' > ') || 'none', c.expected_behaviour, c.must_not, c.pass_rule])) + '\n');

const coverage = table(['Case', 'Prompt rule', 'Eval ID', 'Status'], set.map((c) => [c.title, c.prompt_rule, c.id, results[c.id].status === 'not_run' ? 'not run' : results[c.id].status]));
writeFileSync('eval/eval_set.md', readFileSync('eval/eval_set.md', 'utf8') + '\n## Expected dialogue, pack scenarios\n\nWording outside the exact lines in the prompt is an example. Ticket IDs differ on every call.\n' + set.filter((c) => c.expected_dialogue).map((c) => `\n### ${c.id} ${c.title}\nRule: ${c.prompt_rule}\n\n${c.expected_dialogue.map((l) => `- ${l}`).join('\n')}\n`).join(''));
writeFileSync('README.md', readFileSync('README.md', 'utf8').replace(/(<!-- coverage:start -->)[\s\S]*(<!-- coverage:end -->)/, (_, a, b) => `${a}\n${coverage}\n${b}`));

mkdirSync('one_pager', { recursive: true });
writeFileSync('one_pager/edge_cases.md', `# Edge-case coverage (generated)\n\nA rule in the prompt is not a tested result. Status comes only from recorded calls.\n\n${coverage}\n`);
cpSync('agent/prompt.md', 'one_pager/prompt.md');
cpSync('agent/handoff.md', 'one_pager/handoff.md');
cpSync('agent/hangup_prompt.txt', 'one_pager/hangup_prompt.txt');
cpSync('agent/bolna_setup.md', 'one_pager/agent.md');
cpSync('agent/tools', 'one_pager/tools', { recursive: true });
const ran = set.filter((c) => results[c.id].status !== 'not_run');
const passed = ran.filter((c) => results[c.id].status === 'PASS').length;
writeFileSync('one_pager/test_log.md', `# Test log (generated from eval/results.json)\n\nRun: ${ran.length} of ${set.length}. Passed: ${passed} of ${ran.length} run.\n\n` + table(
  ['ID', 'Status', 'Date', 'Channel', 'Call ID', 'Median ms', 'Worst ms', 'Notes'],
  set.map(({ id }) => { const r = results[id]; return [id, r.status, r.date, r.channel, r.call_id, r.median_turn_ms, r.worst_turn_ms, r.notes]; })) + '\n');
console.log('docs built');

const csv = (p) => {
  if (!existsSync(p)) return [];
  const [head, ...rows] = readFileSync(p, 'utf8').trim().split('\n').map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
};
const calls = csv('data/calls.csv').filter((c) => Number(c.total_inr) > 0);
const turns = csv('data/turn_latency.csv').map((t) => Number(t.sum_ms_approx)).filter((n) => n > 0).sort((a, b) => a - b);
const median = turns.length ? Math.round((turns[(turns.length - 1) >> 1] + turns[turns.length >> 1]) / 2) : null;
const official = Object.values(results).filter((r) => r.median_turn_ms || r.worst_turn_ms);
const cost = (key) => (calls.length ? `Rs ${(calls.reduce((s, c) => s + Number(c[key]), 0) / calls.length).toFixed(2)}` : 'not measured yet');
const { humanCostPerCallInr: human, humanCostLowInr: low } = read('web/src/config.json');
const saving = (h) => (calls.length ? `Rs ${(h - calls.reduce((s, c) => s + Number(c.total_inr), 0) / calls.length).toFixed(2)}` : `₹${h} minus agent cost (not measured yet)`);
writeFileSync('one_pager/latency_cost.md', `# Latency and cost

## Latency
Model processing only (STT + LLM first token + TTS first token), from data/turn_latency.csv, ${turns.length} turns. It leaves out the end-of-turn silence, the linear delay and the network, so the caller waits noticeably longer than this:
- Median: ${median === null ? 'not measured yet' : `${median} ms`}
- Worst: ${turns.length ? `${Math.round(turns.at(-1))} ms` : 'not measured yet'}

From Bolna call logs, transcript received to reply audio (also without the silence wait and linear delay):
- ElevenLabs Turbo v2.5 calls: median 233 ms, worst 309 ms (19 replies)
- Sarvam bulbul:v3 calls: median 497 ms, worst 1103 ms (11 replies)
- ElevenLabs Flash v2.5 with the Gemma model: median 307 ms, worst 476 ms (14 replies)
- ElevenLabs Flash v2.5 with gpt-4.1-mini: median 722 ms, worst 811 ms (8 replies, one call)\n- ElevenLabs Flash v2.5 with gpt-4.1 (current): median 588 ms, worst 1050 ms (57 turns, computer-voice test calls)

Official figures are the ones in Bolna Call History:

${official.length ? table(['ID', 'Median ms', 'Worst ms'], official.map((r) => [r.id, r.median_turn_ms, r.worst_turn_ms])) : 'Not measured yet.'}

## Cost per call
Early test calls on earlier settings, some of which ended before the caller was verified, so a completed call costs more than this average.
Average of ${calls.length} calls from Bolna cost_breakdown (US cents), at Rs 92 per dollar (the rate implied by Bolna's price page: 4 cents = Rs 3.68).

${table(['Part', 'Cost'], [['STT', cost('transcriber_inr')], ['LLM', cost('llm_inr')], ['TTS', cost('synthesizer_inr')], ['Telephony', cost('network_inr')], ['Platform', cost('platform_inr')], ['Total', cost('total_inr')]])}

## Against a human (estimate)
Human call: about ₹${human} (**estimate**): vendor rate of ₹25–30 per productive minute × about 4 minutes per call (source: edesy, as used in the pitch deck; not independently checked). The deck's low case is ₹${low}.

${table(['Human call costs (estimate)', 'Saving per call'], [human, low].map((h) => [`₹${h}`, saving(h)]))}
`);
console.log('latency_cost built');
