import { useEffect, useRef, useState, type ReactNode } from 'react';
import Call from './Call';
import config from './config.json';
import diagram from './diagram.mmd?raw';
import setup from '../../agent/bolna_setup.md?raw';
import { csv, evalSet, median, response, results, tools } from './data';

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-5xl px-4 py-10">
    <h2 id={`${id}-h`} className="mb-4 border-l-4 border-[#b3101f] pl-3 text-2xl font-bold">{title}</h2>
    {children}
  </section>
);
const Card = ({ children }: { children: ReactNode }) => <div className="min-w-0 rounded-xl border border-neutral-300 p-4">{children}</div>;
const Pre = ({ children }: { children: string }) => <pre tabIndex={0} className="max-h-72 overflow-auto rounded-lg bg-neutral-900 p-3 text-xs whitespace-pre-wrap break-words text-neutral-100">{children}</pre>;
const btn = 'rounded-lg border border-[#b3101f] px-3 py-1.5 text-sm font-semibold text-[#b3101f] disabled:border-neutral-400 disabled:text-neutral-500';
const on = 'rounded-lg border border-[#b3101f] bg-[#b3101f] px-3 py-1.5 text-sm font-semibold text-white';

function Copy({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return <button type="button" className={btn} onClick={() => navigator.clipboard.writeText(text).then(() => setDone(true))}>{done ? 'Copied' : label}</button>;
}

const accounts = [
  { mobile: '9100000201', last4: '4821', name: 'Rohit Kumar', tests: 'Area outage in Koramangala. No line test.', say: 'My internet is down.' },
  { mobile: '9100000202', last4: '1137', name: 'Sneha Patel', tests: 'Data used up. Plan valid till 31 December.', say: 'Mobile data stopped.' },
  { mobile: '9100000204', last4: '3388', name: 'Kiran Rao', tests: 'Line fault, self-fix, then a P2 ticket.', say: 'No internet since morning.' },
  { mobile: '9100000999', last4: 'any', name: 'Unknown number', tests: 'Account not found, asked again, then a human.', say: 'My number is 9100000999.' },
];

type Step = { title: string; request?: string; reply?: object; says: string };
const tool = (name: string, params: object, id: string): Step => {
  const t = tools.find((x) => x.name === name)!;
  const reply = response(id);
  return { title: name, request: `${t.value.method} ${t.value.url}\n${JSON.stringify(params, null, 2)}`, reply, says: `"${t.pre_call_message}" Then: ${reply ? String(reply.message) : 'response not captured'}` };
};
const say = (title: string, says: string): Step => ({ title, says });
const handoff = (summary: string) => say('Handoff, call ends', `"${summary}" Then: "I am transferring you to a human agent now. Thank you for calling Airtel." The call ends.`);
const unverified = handoff('A caller with an internet problem could not be verified. Two tries failed.');
const kiranVerify = tool('verify_account', { mobile: '9100000204', account_last4: '3388' }, '03');
const kiran = [kiranVerify, tool('check_outage', { pincode: '400076' }, '07a'), tool('run_line_test', { mobile: '9100000204' }, '10')];
const ask = say('Summary and yes', 'Reads the summary with priority P2 and asks: "Shall I raise this ticket?" Waits for a clear yes.');
const raise = tool('raise_ticket', { mobile: '9100000204', issue: 'no_internet', priority: 'P2', summary: 'No internet since morning. Line test shows ONT_LOS. Cable check did not help.' }, '13');
const wrong = tool('verify_account', { mobile: '9100000202', account_last4: '0000' }, '04');
const unknown = tool('verify_account', { mobile: '9100000999', account_last4: '1234' }, '05');

const flows: { label: string; id: string; steps: Step[] }[] = [
  { label: 'Outage', id: 'P02', steps: [tool('verify_account', { mobile: '9100000201', account_last4: '4821' }, '01'), tool('check_outage', { pincode: '560034' }, '06'), say('Close', 'No line test and no ticket offer.')] },
  { label: 'Data used up', id: 'P03', steps: [tool('verify_account', { mobile: '9100000202', account_last4: '1137' }, '02'), say('Offer a human', 'Offers a human for a recharge. No outage check and no line test. The caller says yes.'), handoff('This is Sneha Patel, whose mobile data stopped. All 50 GB is used.')] },
  { label: 'Line fault', id: 'P01', steps: [...kiran, say('Self-fix', 'Waits, then asks: "Is your internet working now?"'), ask, raise] },
  { label: 'Wrong last 4', id: 'P04', steps: [wrong, { ...wrong, title: 'verify_account, second try' }, unverified] },
  { label: 'Unknown number', id: 'P05', steps: [unknown, { ...unknown, title: 'verify_account, second try' }, unverified] },
  { label: 'No to the ticket', id: 'P06', steps: [...kiran, ask, say('Caller says no', 'No raise_ticket call. Asks what to change, or closes politely.')] },
  { label: 'Asks for a human', id: 'P07', steps: [kiranVerify, handoff('This is Kiran Rao, with no internet since morning. The account is verified; nothing else was tried yet.')] },
  { label: 'Tool fails', id: 'P10', steps: [{ title: 'verify_account with a wrong key', request: 'Copy of the agent with a wrong class key', reply: response('17'), says: '"Sorry, I can\'t check your account right now. I can connect you to a person. Would you like that?" (401 body captured on the outage endpoint.) The caller says yes.' }, handoff('A caller with an internet problem. The account check failed.')] },
  { label: 'Repeat the ID', id: 'P12', steps: [...kiran, ask, raise, say('Say it again', `Reads the same ID, slowly, with no new call: ${String(response('13')?.ticket_id ?? '').replace('-', '').split('').join(', ')}.`)] },
];

function Explorer() {
  const [flow, setFlow] = useState(0);
  const [shown, setShown] = useState(1);
  const { steps, id } = flows[flow];
  const lines = evalSet.find((c) => c.id === id)!.caller_lines;
  return (
    <>
      <p className="mb-3 font-semibold">Scripted replay, not a recording. Responses were captured from the mock API by the smoke suite.</p>
      <div className="flex flex-wrap gap-2">{flows.map((f, i) => <button type="button" key={f.id} aria-pressed={i === flow} className={i === flow ? on : btn} onClick={() => { setFlow(i); setShown(1); }}>{f.label}</button>)}</div>
      <p className="my-4"><strong>Caller lines:</strong> {lines.map((l) => `"${l}"`).join(' › ')}</p>
      <ol className="space-y-3" aria-live="polite">
        {steps.slice(0, shown).map((s, i) => (
          <li key={i}><Card>
            <h3 className="font-bold">{i + 1}. {s.title}</h3>
            {s.request && <div className="my-2 grid gap-2 md:grid-cols-2"><div><p className="text-sm font-semibold">Request</p><Pre>{s.request}</Pre></div><div><p className="text-sm font-semibold">Mock response</p><Pre>{s.reply ? JSON.stringify(s.reply, null, 2) : 'not captured'}</Pre></div></div>}
            <p><span className="font-semibold">Agent:</span> {s.says}</p>
          </Card></li>
        ))}
      </ol>
      <div className="mt-3 flex gap-2">
        <button type="button" className={btn} disabled={shown >= steps.length} onClick={() => setShown(shown + 1)}>Next step ({shown} of {steps.length})</button>
        <button type="button" className={btn} onClick={() => setShown(1)}>Restart</button>
      </div>
    </>
  );
}

const words: Record<string, [string, string]> = { PASS: ['PASS', 'bg-green-800 text-white'], FAIL: ['FAIL', 'bg-red-800 text-white'], not_run: ['Not run', 'bg-neutral-200 text-neutral-900'] };
function Dashboard() {
  const [cat, setCat] = useState('all');
  const cases = evalSet.filter((c) => cat === 'all' || c.category === cat);
  const byId = Object.fromEntries(results.map((r) => [r.id, r]));
  const ran = cases.filter((c) => byId[c.id].status !== 'not_run');
  const passed = ran.filter((c) => byId[c.id].status === 'PASS').length;
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {['all', 'pack', 'extra', 'hindi'].map((c) => <button type="button" key={c} aria-pressed={cat === c} className={cat === c ? on : btn} onClick={() => setCat(c)}>{c}</button>)}
        <p className="font-semibold">{ran.length ? `${passed} of ${ran.length} run cases passed (${Math.round((100 * passed) / ran.length)}%)` : 'No case run yet'}; {cases.length - ran.length} not run</p>
      </div>
      <div tabIndex={0} className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b-2 border-neutral-900">{['ID', 'Result', 'Expected', 'Median ms', 'Worst ms'].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
        <tbody>{cases.map((c) => { const r = byId[c.id]; const [word, style] = words[r.status]; return (
          <tr key={c.id} className="border-b border-neutral-200 align-top"><th scope="row" className="p-2">{c.id}</th><td className="p-2"><span className={`rounded px-2 py-0.5 font-semibold whitespace-nowrap ${style}`}>{word}</span></td><td className="p-2">{c.expected_behaviour}</td><td className="p-2">{r.median_turn_ms ?? '-'}</td><td className="p-2">{r.worst_turn_ms ?? '-'}</td></tr>); })}</tbody>
      </table></div>
    </>
  );
}

function Cost() {
  const calls = csv('calls').filter((c) => Number(c.total_inr) > 0);
  const turns = csv('turn_latency').map((t) => Number(t.sum_ms_approx)).filter((n) => n > 0);
  const avg = (key: string) => calls.length ? `Rs ${(calls.reduce((s, c) => s + Number(c[key]), 0) / calls.length).toFixed(2)}` : 'not measured yet';
  const med = median(turns);
  const rows: [string, string, string][] = [
    ['Median model latency per turn', med === null ? 'not measured yet' : `${Math.round(med)} ms`, 'estimate: model processing only, excludes end-of-turn silence, linear delay and network; data/turn_latency.csv'],
    ['Worst model latency per turn', turns.length ? `${Math.round(Math.max(...turns))} ms` : 'not measured yet', 'estimate: same sum; Bolna Call History is the official figure'],
    ...([['Speech to text', 'transcriber_inr'], ['LLM', 'llm_inr'], ['Text to speech', 'synthesizer_inr'], ['Telephony', 'network_inr'], ['Platform', 'platform_inr'], ['Total per call', 'total_inr']] as const).map(([label, key]): [string, string, string] => [label, avg(key), `Bolna cost_breakdown, average of ${calls.length} early test calls on the earlier voice settings, at Rs 92 per US dollar`]),
    ['Human agent, per call', `Rs ${config.humanCostPerCallInr} (estimate)`, config.humanCostSource],
    ...[config.humanCostPerCallInr, config.humanCostLowInr].map((human): [string, string, string] => [
      `Saving per call if a human call costs Rs ${human}`,
      calls.length ? `Rs ${(human - calls.reduce((s, c) => s + Number(c.total_inr), 0) / calls.length).toFixed(2)}` : `Rs ${human} minus agent cost (not measured yet)`,
      `estimate: Rs ${human} human cost minus the average Bolna total`,
    ]),
  ];
  return (
    <div tabIndex={0} className="overflow-x-auto"><table className="w-full text-left text-sm">
      <thead><tr className="border-b-2 border-neutral-900"><th className="p-2">Measure</th><th className="p-2">Value</th><th className="p-2">Source</th></tr></thead>
      <tbody>{rows.map(([a, b, c]) => <tr key={a} className="border-b border-neutral-200"><th scope="row" className="p-2">{a}</th><td className="p-2 whitespace-nowrap">{b}</td><td className="p-2">{c}</td></tr>)}</tbody>
    </table></div>
  );
}

function Diagram() {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: 'neutral' });
      const { svg } = await mermaid.render('components', diagram);
      if (ref.current) ref.current.innerHTML = svg;
    }).catch(() => setFailed(true));
  }, []);
  return failed ? <Pre>{diagram}</Pre> : <div ref={ref} tabIndex={0} role="img" aria-label="Components: caller, Bolna speech to text, LLM, text to speech, tool layer, mock API, handoff and reviewer" className="overflow-x-auto [&>svg]:min-w-[640px]" />;
}

export default function App() {
  const nav = [['try', 'Test accounts'], ['replay', 'Call flows'], ['evals', 'Eval results'], ['cost', 'Latency and cost'], ['hood', 'Under the hood']];
  const models = setup.split('\n').filter((l) => /^\| (STT|LLM|TTS) /.test(l)).map((l) => l.split('|').map((s) => s.trim()).filter(Boolean));
  const agentModels = models.map(([part, en, hi]) => [part, hi === 'same' ? en : `English: ${en}. Hindi: ${hi}`]);
  return (
    <>
      <header className="bg-[#b3101f] text-white">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <h1 className="text-3xl font-bold md:text-4xl">Talk to the Airtel internet support agent</h1>
          <p className="mt-2">Asha checks your account, outages and your line, then gives one clear next step. Mock data only.</p>
          <Call />
          <nav aria-label="Sections" className="mt-6 flex flex-wrap gap-4 text-sm underline">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        </div>
      </header>
      <main>
        <Section id="try" title="Grader console">
          <div className="grid gap-3 md:grid-cols-2">{accounts.map((a) => (
            <Card key={a.mobile}>
              <h3 className="font-bold">{a.name}</h3>
              <p>Mobile {a.mobile} · last 4: {a.last4}</p>
              <p className="my-1">{a.tests}</p>
              <p className="mb-2"><strong>Say:</strong> "{a.say}"</p>
              <div className="flex flex-wrap gap-2"><Copy label="Copy mobile" text={a.mobile} />{a.last4 !== 'any' && <Copy label="Copy last 4" text={a.last4} />}</div>
            </Card>))}
          </div>
        </Section>
        <Section id="replay" title="Call-flow explorer"><Explorer /></Section>
        <Section id="evals" title="Eval dashboard"><Dashboard /></Section>
        <Section id="cost" title="Latency and cost"><Cost /></Section>
        <Section id="hood" title="Under the hood">
          <ul className="mb-4">{agentModels.map(([part, name]) => <li key={part}><strong>{part}:</strong> {name}</li>)}<li><strong>Languages:</strong> English (default), Hindi</li><li className="break-all"><strong>Agent ID:</strong> {config.agentId}</li><li><strong>API:</strong> Mesa mock API, four tools</li><li><strong>Handoff:</strong> 2-line summary, transfer line, call ends. Per the instructor, no live transfer in this exam.</li></ul>
          <Diagram />
          <div className="mt-4 space-y-2">{tools.map((t) => (
            <details key={t.name} className="rounded-xl border border-neutral-300 p-4">
              <summary className="cursor-pointer font-bold">{t.name}</summary>
              <p className="my-1"><strong>Filler:</strong> {t.pre_call_message}</p>
              <p className="my-1"><strong>Failure line:</strong> {t.description.match(/say: "(.+?)"/)?.[1] ?? 'NOT GIVEN'}</p>
              <Copy label="Copy JSON" text={JSON.stringify(t, null, 2)} />
              <div className="mt-2"><Pre>{JSON.stringify(t, null, 2)}</Pre></div>
            </details>))}
          </div>
        </Section>
      </main>
      <footer className="border-t border-neutral-300 px-4 py-6 text-center text-sm">Mock case study, not affiliated with Airtel</footer>
    </>
  );
}
