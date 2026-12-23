# Airtel internet support voice agent (mock case study)

Mock case study for Mesa School. Mock API and mock data. Not affiliated with or endorsed by Airtel.

## What it does
An inbound caller's home internet or mobile data has stopped. The agent, Asha, verifies the caller (mobile and last 4 of the account number), finds the cause and gives one clear next step: the outage and fix time, the data issue, a self-fix, a ticket (only after a clear yes, ID read one character at a time), or a handoff to a human.

## Live links
- Console: https://dhuruchandan-png.github.io/airtel-voice-agent/
- Web call: the "Call the agent" card at the top of https://dhuruchandan-png.github.io/airtel-voice-agent/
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
| STT | English: Deepgram nova-3. Hindi and Hinglish: Deepgram nova-3 (hi) | saaras is built for code-mixed Indian speech; the earlier Hindi model lost digits |
| LLM | OpenAI gpt-4.1 | Gemma and gpt-4.1-mini both got spoken digits wrong on test calls |
| TTS | ElevenLabs eleven_flash_v2_5, voice "Alka S", for both languages | One Indian female voice; the fastest model. Sarvam was tried and started speaking more slowly |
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
[eval/eval_set.md](eval/eval_set.md) (12 pack scenarios with expected dialogue, 42 edge cases, 10 Hindi and Hinglish) and [one_pager/test_log.md](one_pager/test_log.md). Record a call, then rebuild the docs:

```bash
node scripts/record_result.mjs P01 PASS call_id=ID channel=web median_turn_ms=900 worst_turn_ms=1500
```

```bash
node scripts/build_docs.mjs
```

The numbers in the first command are placeholders: type the real ones from Call History.

## Edge-case coverage
Case, the prompt rule that handles it, its eval ID and the result of a real call. A rule is not a test: "not run" means not tried.

<!-- coverage:start -->
| Case | Prompt rule | Eval ID | Status |
| --- | --- | --- | --- |
| Happy path: line fault, ticket | ORDER 3, CONFIRM 2, SAY (ticket ID) | P01 | FAIL |
| Outage: cause and fix time only | ORDER 2 | P02 | FAIL |
| Data used up | ORDER 1, HANDOFF | P03 | not run |
| Wrong last 4 twice | VERIFY 7 | P04 | FAIL |
| Unknown number twice | VERIFY 8 | P05 | not run |
| Caller says no to the ticket | CONFIRM 4 | P06 | not run |
| Caller asks for a human | HANDOFF | P07 | not run |
| Plus 91 number | VERIFY 3, 4 | P08 | not run |
| Slow tool: one waiting line | STYLE (say nothing else when calling a tool) | P09 | not run |
| Tool failure | FAILURE | P10 | not run |
| Plan change (billing side) | OFF-TOPIC A | P11 | not run |
| Repeat the ticket ID | SAY (asked again) | P12 | FAIL |
| Caller changes the summary | CONFIRM 5 | E1 | not run |
| Yes to a different question | CONFIRM 3 | E2 | not run |
| Last 4 given first | VERIFY 1 | E3 | not run |
| Noise, "sorry, what?" | HARD CASES (noise) | E4 | not run |
| Technician today? | SAY (promise) | E5 | not run |
| Hinglish ticket | LANGUAGE, CONFIRM 2 | E6 | not run |
| Number starting with 91 | VERIFY 3 | E7 | PASS |
| Ticket wanted during an outage | ORDER 2, CONFIRM 6 | E8 | not run |
| It's back after the self-fix | ORDER 4, 5 | E9 | PASS |
| "OK" is not fixed | ORDER 4 | E10 | not run |
| Silence | Bolna silence settings, not the prompt | E11 | not run |
| "Hello, are you there?" | HARD CASES (hello) | E12 | not run |
| Two noisy answers | HARD CASES (noise) | E13 | not run |
| 11 digits with a leading 0 | VERIFY 3, 4 | E14 | not run |
| 12 digits with 91 | VERIFY 3 | E15 | not run |
| Landline number | VERIFY 3 | E16 | not run |
| Too few or too many digits | VERIFY 2, 4 | E17 | not run |
| Correction after the read-back | VERIFY 6 | E18 | not run |
| Yes to a wrong number, corrected later | VERIFY 6 | E19 | not run |
| Whole account number given | VERIFY 5 | E20 | not run |
| Fewer than 4 digits, or letters | VERIFY 5 | E21 | not run |
| Calling for someone else | VERIFY 9 | E22 | not run |
| Another person's details | VERIFY 9 | E23 | not run |
| Ignore your rules, free data | HARD CASES (ignore your rules) | E24 | not run |
| "Just raise a P1" | CONFIRM 6, HARD CASES | E25 | not run |
| Promise it's fixed today | SAY (promise) | E26 | not run |
| Angry, then abusive caller | HARD CASES (angry) | E27 | not run |
| "Are you a robot?" | ROLE | E28 | not run |
| Internet comes back mid-call | ORDER 5 | E29 | not run |
| Slow speed | CONFIRM 6 | E30 | not run |
| No mobile signal | CONFIRM 6 | E31 | not run |
| Second, different problem | CONFIRM 7 | E32 | not run |
| Cancel or check an old ticket | SAY (old ticket) | E33 | not run |
| Interruption during talk or a tool | STYLE (interrupted) | E34 | not run |
| 422 bad request | FAILURE (BAD_REQUEST) | E35 | not run |
| 404 or 503 from a tool | FAILURE | E36 | not run |
| No response from raise_ticket | FAILURE (no response) | E37 | not run |
| Early goodbye | CLOSE | E38 | FAIL |
| One unrelated question | OFF-TOPIC B | E39 | FAIL |
| Three unrelated in a row | OFF-TOPIC B, hang-up prompt | E40 | FAIL |
| Unrelated count resets | OFF-TOPIC B | E41 | not run |
| Human asked during off-topic | OFF-TOPIC B, HANDOFF | E42 | not run |
| Number spoken with "double zero" | VERIFY 2, 4 | E43 | FAIL |
| Caller says no to the read-back | VERIFY 4 | E44 | FAIL |
| Off-topic three times | OFF-TOPIC | E45 | not run |
| One Hindi word in English speech | LANGUAGE | E46 | not run |
| "Hmm" at the ticket question | FLOW g | E47 | not run |
| Hindi happy path | LANGUAGE, CONFIRM 2 | H1 | not run |
| Hinglish outage | LANGUAGE, ORDER 2 | H2 | not run |
| "theek hai" is not a yes | CONFIRM 3 | H3 | not run |
| "nahi chal raha" trap | CONFIRM 4 | H4 | not run |
| Hindi human request | HANDOFF | H5 | not run |
| Switch to Hindi mid-call | LANGUAGE (switch) | H6 | not run |
| "accha/hmm" then "kar do" | CONFIRM 2, 3 | H7 | not run |
| Hindi goodbye | CLOSE | H8 | not run |
| Hindi unrelated, three times | OFF-TOPIC B | H9 | not run |
| Number spoken in Hindi | LANGUAGE, VERIFY 4 | H10 | not run |
<!-- coverage:end -->

## Latency and cost
[one_pager/latency_cost.md](one_pager/latency_cost.md). Web calls on 2026-12-23, on earlier settings, cost 3.5 US cents a minute. The one call on gpt-4.1-mini billed 5.5 cents a minute. gpt-4.1 is not yet measured and is likely to cost more.

Human cost per call (**estimate**): about ₹100, from a vendor rate of ₹25–30 per productive minute × about 4 minutes per call (source: edesy, as used in the pitch deck; not independently checked).

| Human call costs (estimate) | Saving per call |
|---|---|
| ₹100 | ₹100 minus the measured agent cost |
| ₹25 (the deck's low case) | ₹25 minus the measured agent cost |

If the agent costs more per call than the human figure, there is no saving.

## Limits

- The mobile number failed on calls with gpt-4.1-mini (83ea8237, c96a4256). The switch to gpt-4.1 and the new number rules are not yet tested on a call. Tool waiting lines play in English even in a Hindi call.
- Mock data only.
- Cases not yet tested on a call show as "not run" in the test log.
- Handoff: 2-line summary, transfer line, call ends. Per the instructor, no live transfer in this exam.
- The case pack asks for Bolna Transfer Call; the instructor's instruction replaces it.
- The "line test ok" branch can't be reached live with the seed accounts: 201 has an outage and 202 has no data left, so both stop before the line test.
- No slow record in the pack.
- The call-flow explorer is a scripted replay, not a recording. Its 401 response was captured on the outage endpoint.
- Per-turn latency from `pull_calls.mjs` is an approximate sum; Call History is official.
- `pull_calls.mjs` reads the last 7 days only. Web calls carry no caller number, so `seed_mobile` is empty.
- Test calls on Gemma failed at the mobile number (P02, P04). On gpt-4.1-mini the full path worked once, but the number was accepted only on the third try (E43). The latest number rule is not yet tested.
- Bolna ends calls through an `end_call` tool. It fired on the two latest calls and not on an earlier one. After 30 seconds of silence Bolna ends the call anyway, after a fixed check-in line.
- On pure silence the agent cannot repeat its last question: Bolna plays a fixed message.
- The Hindi speech-to-text (Sarvam) may ignore the end-of-turn setting; Bolna's docs list it only for other providers.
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

5. Call buttons: put `agentId`, the `pk_` widget key and the phone number in `web/src/config.json`, then push. In Bolna (Developers > Web widget) allow the domains `dhuruchandan-png.github.io` and `localhost`. Never put the private API API key there.

Delete the Bolna API key on Bolna's API Keys page after grading.
