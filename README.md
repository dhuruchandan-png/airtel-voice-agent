# Airtel internet support voice agent (mock case study)

Mock case study for Mesa School. Mock API and mock data. Not affiliated with or endorsed by Airtel.

## What it does
An inbound caller's home internet or mobile data has stopped. The agent, Asha, verifies the caller (mobile and last 4 of the account number), finds the cause and gives one clear next step: the outage and fix time, the data issue, a self-fix, a ticket (only after a clear yes, ID read one character at a time), or a handoff to a human.

## Live links
- Console: https://dhuruchandan-png.github.io/airtel-voice-agent/
- Web call: not set yet
- Test phone number: not set yet
- One-pager: [one_pager/](one_pager/)
- Bolna agent ID: `0baed40f-9b1b-404e-9a95-b96e6d6aff41`

## Components
```mermaid
flowchart LR
  C([Caller]) --> B[Bolna phone or web call]
  B --> S[STT]
  S --> L[LLM and prompt]
  L --> V[TTS]
  V --> B
  L --> T[Bolna tool layer]
  subgraph API[Mesa mock API]
    A1[verify_account]
    A2[check_outage]
    A3[run_line_test]
    A4[raise_ticket]
  end
  T --> A1
  T --> A2
  T --> A3
  L --> G{Clear yes from caller?}
  G -- yes --> A4
  G -- no --> L
  API -- response --> L
  L -- asked, or two failures --> X[2-line summary, transfer line, call ends]
  X --> H([Human handoff, no live transfer in this exam])
  B -. after the call .-> R[Bolna Call History]
  R -. after the call .-> P[GitHub Pages console]
  P -.-> D([Reviewer decides])
```

## Stack and why
| Part | Choice | Why |
|---|---|---|
| Voice | Bolna | Required by the case; runs STT, LLM, TTS, tools and call hang-up |
| STT | English: Deepgram nova-3. Hindi and Hinglish: Sarvam saaras:v4 | saaras is built for code-mixed Indian speech; the earlier Hindi model lost digits |
| LLM | google/gemma-4-26B-A4B-it (provider: bolna) | As configured on the agent |
| TTS | Sarvam bulbul:v3, voice "Priya", for both languages | One voice across a language switch, built for Indian English and Hindi |
| Languages | English (default), Hindi, Hinglish | Switches when the caller does |
| Data | Mesa mock API | Required by the case |
| Console | Vite, React, TypeScript, Tailwind on GitHub Pages | Static, no backend; outside the live call path |
| Scripts | Node and Bash | Validation, smoke tests, eval log, data pull |

## Prompt
One bilingual prompt (English and Hindi): [agent/prompt.md](agent/prompt.md). Welcome line: [agent/welcome_message.txt](agent/welcome_message.txt).

## Tools
| Tool | Call | When | JSON |
|---|---|---|---|
| verify_account | GET /telecom/accounts | First, after the number is read back | [01](agent/tools/01_verify_account.json) |
| check_outage | GET /telecom/outages | Verified and data left | [02](agent/tools/02_check_outage.json) |
| run_line_test | POST /telecom/line-test | No outage, still down | [03](agent/tools/03_run_line_test.json) |
| raise_ticket | POST /telecom/tickets | Only after a clear yes | [04](agent/tools/04_raise_ticket.json) |

The Bearer value in the tool files is the shared class key from the case pack, not a Bolna API key.

## Handoff rule
Handoff: 2-line summary, transfer line, call ends. Per the instructor, no live transfer in this exam.

Triggers: the caller asks, verification fails twice, a tool fails twice, or the caller accepts an offered human. Details: [agent/handoff.md](agent/handoff.md), [agent/hangup_prompt.txt](agent/hangup_prompt.txt).

## Eval set and test log
[eval/eval_set.md](eval/eval_set.md) (12 pack scenarios, 10 extra, 6 Hindi and Hinglish) and [one_pager/test_log.md](one_pager/test_log.md). Record a call, then rebuild the docs:

```bash
node scripts/record_result.mjs P01 PASS call_id=ID channel=web median_turn_ms=900 worst_turn_ms=1500
```

```bash
node scripts/build_docs.mjs
```

The numbers in the first command are placeholders: type the real ones from Call History.

## Latency and cost
[one_pager/latency_cost.md](one_pager/latency_cost.md). Four web calls were measured on 2026-12-23, all on the earlier voice settings: 3.5 US cents a minute. The Sarvam voice is a higher Bolna price tier, expected about 5.5 cents a minute on web calls; not yet measured.

Human cost per call (**estimate**): about ₹100, from a vendor rate of ₹25–30 per productive minute × about 4 minutes per call (source: edesy, as used in the pitch deck; not independently checked).

| Human call costs (estimate) | Saving per call |
|---|---|
| ₹100 | ₹100 minus the measured agent cost |
| ₹25 (the deck's low case) | ₹25 minus the measured agent cost |

If the agent costs more per call than the human figure, there is no saving.

## Limits
- Mock data only.
- Cases not yet tested on a call show as "not run" in the test log.
- Handoff: 2-line summary, transfer line, call ends. Per the instructor, no live transfer in this exam.
- The case pack asks for Bolna Transfer Call; the instructor's instruction replaces it.
- The "line test ok" branch can't be reached live with the seed accounts: 201 has an outage and 202 has no data left, so both stop before the line test.
- No slow record in the pack.
- The call-flow explorer is a scripted replay, not a recording. Its 401 response was captured on the outage endpoint.
- Per-turn latency from `pull_calls.mjs` is an approximate sum; Call History is official.
- `pull_calls.mjs` reads the last 7 days only. Web calls carry no caller number, so `seed_mobile` is empty.
- The new voice, speech-to-text and end-call settings are saved on the agent but not yet tested on a call.
- None of the four recorded calls ended by itself, and Bolna's call logs show no hang-up check, so automatic hang-up is unproven. After 30 seconds of silence Bolna ends the call anyway.
- Delete the Bolna API key on Bolna's API Keys page after grading.
- Assumption: the widget uses v3.2.0, the snippet in Bolna's current docs (the build brief said v3.1.0).

## 5-minute setup
1. Clone the repo and copy `.env.example` to `.env`. Fill `BOLNA_API_KEY` and `BOLNA_AGENT_ID`.
2. Follow [agent/bolna_setup.md](agent/bolna_setup.md).
3. Check the tools and the API:

```bash
node scripts/validate_tools.mjs && scripts/smoke_api.sh
```

4. Pull call data:

```bash
node scripts/pull_calls.mjs
```

5. Call buttons: put `agentId`, the `pk_` widget key and the phone number in `web/src/config.json`, then push. In Bolna (Developers > Web widget) allow the domains `dhuruchandan-png.github.io` and `localhost`. Never put the `bn-` API key there.

Delete the Bolna API key on Bolna's API Keys page after grading.
