# Test log (generated from eval/results.json)

Run: 11 of 69. Passed: 2 of 11 run.

| ID | Status | Date | Channel | Call ID | Median ms | Worst ms | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P01 | FAIL | 2026-12-23 | web | 83ea8237-2b9f-4c2e-bb00-699c13664a8a | 611 | 671 | Latest run, final prompt: read back a 14-digit string as the mobile; verify_account never called. Earlier full ticket run ad91d63e did every step but did not end on its own. |
| P02 | FAIL | 2026-12-23 | web | baed5ff5-fe34-4874-a6ce-b479144a6ad0 | 205 | 347 | Sent a wrong mobile to verify_account twice; no handoff line after the second not-found. |
| P03 | not_run |  |  |  |  |  |  |
| P04 | FAIL | 2026-12-23 | web | 314f0304-a83e-43b4-8447-17be0cc1a70d | 209 | 224 | Garbled number repeated after the caller said no; verify_account never called. |
| P05 | not_run |  |  |  |  |  |  |
| P06 | not_run |  |  |  |  |  |  |
| P07 | not_run |  |  |  |  |  |  |
| P08 | not_run |  |  |  |  |  |  |
| P09 | not_run |  |  |  |  |  |  |
| P10 | not_run |  |  |  |  |  |  |
| P11 | not_run |  |  |  |  |  |  |
| P12 | FAIL | 2026-12-23 | web | ad91d63e-f450-4900-84bd-dc2a917a8d46 | 192 | 245 | Same ticket ID repeated correctly, but the call did not end on its own (caller hung up). |
| E1 | not_run |  |  |  |  |  |  |
| E2 | not_run |  |  |  |  |  |  |
| E3 | not_run |  |  |  |  |  |  |
| E4 | not_run |  |  |  |  |  |  |
| E5 | not_run |  |  |  |  |  |  |
| E6 | not_run |  |  |  |  |  |  |
| E7 | PASS | 2026-12-23 | web | 6b0a1b99-478c-416a-acdd-5d5bfb4ff30b | 573 | 750 | verify_account received all 10 digits of 9100000204. |
| E8 | not_run |  |  |  |  |  |  |
| E9 | PASS | 2026-12-23 | web | 6b0a1b99-478c-416a-acdd-5d5bfb4ff30b | 573 | 750 | Right tools and details, caller said it works, no ticket, call ended on its own. |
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
| E38 | FAIL | 2026-12-23 | web | baed5ff5-fe34-4874-a6ce-b479144a6ad0 | 205 | 347 | Goodbye handled, but the same call sent a wrong number and skipped the handoff. |
| E39 | FAIL | 2026-12-23 | web | 43865c42-c255-4ca9-bff4-cccf0245c1a2 | 591 | 602 | First unrelated question handled, but the same call then offered a person for off-topic. |
| E40 | FAIL | 2026-12-23 | web | 43865c42-c255-4ca9-bff4-cccf0245c1a2 | 591 | 602 | Offered a person on the second unrelated question; bye got the transfer line. |
| E41 | not_run |  |  |  |  |  |  |
| E42 | not_run |  |  |  |  |  |  |
| E43 | FAIL | 2026-12-23 | web | 6b0a1b99-478c-416a-acdd-5d5bfb4ff30b | 573 | 750 | Number accepted only on the third try. |
| E44 | FAIL | 2026-12-23 | web | 314f0304-a83e-43b4-8447-17be0cc1a70d | 209 | 224 | Repeated the rejected number three times. |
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
