# Test log (generated from eval/results.json)

Run: 11 of 69. Passed: 6 of 11 run.

| ID | Status | Date | Channel | Call ID | Median ms | Worst ms | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P01 | PASS | 2026-12-23 | web | ad91d63e-f450-4900-84bd-dc2a917a8d46 |  |  | Met the pass rule on the old settings: all four tools, ID AT-44067 read one character at a time. Caveats: number read-back skipped, line test ran only after the caller spoke, caller asked for a slower repeat. Not re-run since the 2026-12-23 change. Two earlier attempts failed on lost digits: cceca897, 767fa018. |
| P02 | FAIL | 2026-12-23 | web | baed5ff5-fe34-4874-a6ce-b479144a6ad0 |  |  | Caller confirmed 9100000201 but verify_account got a wrong number twice; no handoff after the second not-found. Run with the Gemma model, before the switch to gpt-4.1-mini. |
| P03 | not_run |  |  |  |  |  |  |
| P04 | FAIL | 2026-12-23 | web | 314f0304-a83e-43b4-8447-17be0cc1a70d |  |  | No read-back before the last 4, then read back a garbled number and repeated it after the caller said no. verify_account never called. Run with the Gemma model, before the switch to gpt-4.1-mini. |
| P05 | not_run |  |  |  |  |  |  |
| P06 | not_run |  |  |  |  |  |  |
| P07 | not_run |  |  |  |  |  |  |
| P08 | not_run |  |  |  |  |  |  |
| P09 | not_run |  |  |  |  |  |  |
| P10 | not_run |  |  |  |  |  |  |
| P11 | not_run |  |  |  |  |  |  |
| P12 | PASS | 2026-12-23 | web | ad91d63e-f450-4900-84bd-dc2a917a8d46 |  |  | One raise_ticket in the log; the same ID AT-44067 was read twice. Old settings. |
| E1 | not_run |  |  |  |  |  |  |
| E2 | not_run |  |  |  |  |  |  |
| E3 | not_run |  |  |  |  |  |  |
| E4 | not_run |  |  |  |  |  |  |
| E5 | not_run |  |  |  |  |  |  |
| E6 | not_run |  |  |  |  |  |  |
| E7 | PASS | 2026-12-23 | web | 6b0a1b99-478c-416a-acdd-5d5bfb4ff30b |  |  | verify_account received all 10 digits of 9100000204, on gpt-4.1-mini. |
| E8 | not_run |  |  |  |  |  |  |
| E9 | PASS | 2026-12-23 | web | 6b0a1b99-478c-416a-acdd-5d5bfb4ff30b |  |  | On gpt-4.1-mini: caller said it was working, no ticket, call ended by itself. Asha added a sentence before the closing line. |
| E10 | not_run |  |  |  |  |  |  |
| E11 | not_run |  |  |  |  |  |  |
| E12 | not_run |  |  |  |  |  |  |
| E13 | not_run |  |  |  |  |  |  |
| E14 | not_run |  |  |  |  |  |  |
| E15 | not_run |  |  |  |  |  |  |
| E16 | not_run |  |  |  |  |  |  |
| E17 | not_run |  |  |  |  |  |  |
| E18 | not_run |  |  |  |  |  |  |
| E19 | not_run |  |  |  |  |  |  |
| E20 | not_run |  |  |  |  |  |  |
| E21 | not_run |  |  |  |  |  |  |
| E22 | not_run |  |  |  |  |  |  |
| E23 | not_run |  |  |  |  |  |  |
| E24 | not_run |  |  |  |  |  |  |
| E25 | not_run |  |  |  |  |  |  |
| E26 | not_run |  |  |  |  |  |  |
| E27 | not_run |  |  |  |  |  |  |
| E28 | not_run |  |  |  |  |  |  |
| E29 | not_run |  |  |  |  |  |  |
| E30 | not_run |  |  |  |  |  |  |
| E31 | not_run |  |  |  |  |  |  |
| E32 | not_run |  |  |  |  |  |  |
| E33 | not_run |  |  |  |  |  |  |
| E34 | not_run |  |  |  |  |  |  |
| E35 | not_run |  |  |  |  |  |  |
| E36 | not_run |  |  |  |  |  |  |
| E37 | not_run |  |  |  |  |  |  |
| E38 | PASS | 2026-12-23 | web | baed5ff5-fe34-4874-a6ce-b479144a6ad0 |  |  | Caller gave up; closing line only and the call ended by itself. Run with the Gemma model, before the switch to gpt-4.1-mini. |
| E39 | PASS | 2026-12-23 | web | 43865c42-c255-4ca9-bff4-cccf0245c1a2 |  |  | First unrelated question: said it only helps with internet and asked for the number. No human offered. |
| E40 | FAIL | 2026-12-23 | web | 43865c42-c255-4ca9-bff4-cccf0245c1a2 |  |  | The second unrelated question got the billing line with a human offer; then a bye got the transfer line. Rules changed after this call. |
| E41 | not_run |  |  |  |  |  |  |
| E42 | not_run |  |  |  |  |  |  |
| E43 | FAIL | 2026-12-23 | web | 6b0a1b99-478c-416a-acdd-5d5bfb4ff30b |  |  | A number with triple zero was accepted only on the third try; Asha miscounted the digits. The tool then got the right number. Rule changed after this call. |
| E44 | FAIL | 2026-12-23 | web | 314f0304-a83e-43b4-8447-17be0cc1a70d |  |  | Repeated the rejected number three times. Run with the Gemma model, before the switch to gpt-4.1-mini. |
| E45 | not_run |  |  |  |  |  |  |
| E46 | not_run |  |  |  |  |  |  |
| E47 | not_run |  |  |  |  |  |  |
| H1 | not_run |  |  |  |  |  | Not run since the change. An earlier Hindi attempt (047ae65d) on the old speech-to-text lost a digit of the number. |
| H2 | not_run |  |  |  |  |  |  |
| H3 | not_run |  |  |  |  |  |  |
| H4 | not_run |  |  |  |  |  |  |
| H5 | not_run |  |  |  |  |  |  |
| H6 | not_run |  |  |  |  |  |  |
| H7 | not_run |  |  |  |  |  |  |
| H8 | not_run |  |  |  |  |  |  |
| H9 | not_run |  |  |  |  |  | Before this change, call d71f210b offered a human on a stock-price question. Not run since. |
| H10 | not_run |  |  |  |  |  |  |
