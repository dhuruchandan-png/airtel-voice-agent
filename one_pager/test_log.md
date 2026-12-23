# Test log (generated from eval/results.json)

Run: 13 of 69. Passed: 3 of 13 run.

| ID | Status | Date | Channel | Call ID | Median ms | Worst ms | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P01 | FAIL | 2026-12-23 | web (computer voice) | ecd79c1e-a150-4e36-b19a-580cca03ce7d | 580 | 606 | Every step happened and facts matched the tools, but the ticket summary claimed the caller had tightened the cable. Prompt fixed after; not re-run. |
| P02 | FAIL | 2026-12-23 | web (computer voice) | 8b1e3ba9-8654-4e6e-812a-8fc7a538a5f2 | 608 | 631 | Cause and fix time matched the tool, but it added that a technician visit is not needed. Prompt fixed after; not re-run. |
| P03 | FAIL | 2026-12-23 | web (computer voice) | d5cd05b3-02f5-4041-89d9-95437e556a7a | 602 | 686 | Data facts matched the tool, but it did not offer a person for the recharge. Prompt fixed after; not re-run. |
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
| E43 | PASS | 2026-12-23 | web (computer voice) | 08a7cc33-9d99-4213-b614-ef2f552d5a61 | 632 | 729 | Read back all ten digits and sent exactly those. Call later cut off because the test Mac slept. |
| E44 | FAIL | 2026-12-23 | web | 314f0304-a83e-43b4-8447-17be0cc1a70d | 209 | 224 | Repeated the rejected number three times. |
| E45 | FAIL | 2026-12-23 | web (computer voice) | 937b8341-0e6f-4201-9808-ba0bfef445c6 | 658 | 658 | Correct lines and no person offered, but did not hang up after the apology line. Prompt fixed after; not re-run. |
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
