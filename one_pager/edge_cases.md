# Edge-case coverage (generated)

A rule in the prompt is not a tested result. Status comes only from recorded calls.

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
