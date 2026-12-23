import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert';

const INR_PER_CENT = 0.92;
const SEEDS = ['9100000201', '9100000202', '9100000204', '9100000999'];
const PARTS = ['transcriber', 'llm', 'synthesizer', 'network', 'platform'];
const CALL_HEAD = ['execution_id', 'created_at', 'status', 'channel', 'duration_s', 'seed_mobile', ...PARTS.map((p) => `${p}_inr`), 'total_inr', 'time_to_first_audio_ms'];
const TURN_HEAD = ['execution_id', 'turn', 'stt_ms', 'llm_ms', 'tts_ms', 'sum_ms_approx'];

const inr = (cents) => (typeof cents === 'number' ? (cents * INR_PER_CENT).toFixed(4) : '');

export function toRows(x) {
  const t = x.telephony_data ?? {};
  const numbers = [x.user_number, t.from_number, t.to_number].map((n) => String(n ?? '').replace(/\D/g, '').slice(-10));
  const call = [x.id, x.created_at, x.status, t.provider ?? '', x.conversation_duration ?? '', numbers.find((n) => SEEDS.includes(n)) ?? '',
    ...PARTS.map((p) => inr(x.cost_breakdown?.[p])), inr(x.total_cost), x.latency_data?.time_to_first_audio ?? ''];
  const l = x.latency_data ?? {};
  const byTurn = (part) => new Map((l[part]?.turns ?? []).map((u) => [u.turn, part === 'transcriber' ? u.turn_latency?.at(-1)?.audio_to_text_latency : u.time_to_first_token]));
  const [stt, llm, tts] = ['transcriber', 'llm', 'synthesizer'].map(byTurn);
  const turns = [...llm.keys()].map((n) => {
    const parts = [stt.get(n), llm.get(n), tts.get(n)];
    const sum = parts.every((v) => typeof v === 'number') ? Math.round(parts[0] + parts[1] + parts[2]) : '';
    return [x.id, n, ...parts.map((v) => v ?? ''), sum];
  });
  return { call, turns };
}

function selftest() {
  const { call, turns } = toRows({ id: 'a', user_number: '+919100000204', total_cost: 4, cost_breakdown: { llm: 1 },
    latency_data: { transcriber: { turns: [{ turn: 1, turn_latency: [{ audio_to_text_latency: 9 }, { audio_to_text_latency: 10 }] }] }, llm: { turns: [{ turn: 1, time_to_first_token: 100 }, { turn: 2, time_to_first_token: 5 }] }, synthesizer: { turns: [{ turn: 1, time_to_first_token: 20 }] } } });
  assert.equal(call[5], '9100000204');
  assert.equal(call[CALL_HEAD.indexOf('total_inr')], '3.6800');
  assert.equal(call[CALL_HEAD.indexOf('llm_inr')], '0.9200');
  assert.deepEqual(turns, [['a', 1, 10, 100, 20, 130], ['a', 2, '', 5, '', '']]);
  assert.equal(toRows({ id: 'b', user_number: '+919812345678' }).call[5], '');
  console.log('selftest ok');
}

async function main() {
  const env = Object.fromEntries(readFileSync('.env', 'utf8').split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]));
  const key = env.BOLNA_API_KEY;
  const agent = process.env.BOLNA_AGENT_ID || env.BOLNA_AGENT_ID;
  if (!key || !agent) throw new Error('Set BOLNA_API_KEY and BOLNA_AGENT_ID in .env');
  const get = async (path) => {
    const res = await fetch(`https://api.bolna.ai${path}`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`Bolna HTTP ${res.status} on ${path.split('?')[0]}`);
    return res.json();
  };
  const to = new Date();
  const from = new Date(to - 7 * 864e5);
  const list = [];
  for (let page = 1; ; page++) {
    const body = await get(`/v2/agent/${agent}/executions?from=${from.toISOString()}&to=${to.toISOString()}&page_number=${page}&page_size=50`);
    list.push(...body.data);
    if (!body.has_more) break;
  }
  const rows = [];
  // the list may omit latency_data, so read each call on its own
  for (const item of list) rows.push(toRows(await get(`/executions/${item.id}`)));
  const write = (file, head, body) => writeFileSync(file, [head, ...body].map((r) => r.map((v) => String(v ?? '').replace(/[,\n]/g, ' ')).join(',')).join('\n') + '\n');
  mkdirSync('data', { recursive: true });
  write('data/calls.csv', CALL_HEAD, rows.map((r) => r.call));
  write('data/turn_latency.csv', TURN_HEAD, rows.flatMap((r) => r.turns));
  console.log(`${list.length} calls, ${rows.flatMap((r) => r.turns).length} turns written`);
}

if (process.argv.includes('--selftest')) selftest();
else main().catch((e) => { console.error(e.message); process.exit(1); });
