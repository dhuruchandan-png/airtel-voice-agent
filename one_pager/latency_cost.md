# Latency and cost

## Latency
Model processing only (STT + LLM first token + TTS first token), from data/turn_latency.csv, 63 turns. It leaves out the end-of-turn silence, the linear delay and the network, so the caller waits noticeably longer than this:
- Median: 549 ms
- Worst: 1475 ms

From Bolna call logs, transcript received to reply audio (also without the silence wait and linear delay):
- ElevenLabs Turbo v2.5 calls: median 233 ms, worst 309 ms (19 replies)
- Sarvam bulbul:v3 calls: median 497 ms, worst 1103 ms (11 replies)
- ElevenLabs Flash v2.5 with the Gemma model: median 307 ms, worst 476 ms (14 replies)
- ElevenLabs Flash v2.5 with gpt-4.1-mini: median 722 ms, worst 811 ms (8 replies, one call)
- ElevenLabs Flash v2.5 with gpt-4.1 (current): median 594 ms, worst 729 ms (18 turns, computer-voice test calls)

Official figures are the ones in Bolna Call History:

| ID | Median ms | Worst ms |
| --- | --- | --- |
| P01 | 580 | 606 |
| P02 | 608 | 631 |
| P03 | 602 | 686 |
| P04 | 209 | 224 |
| P12 | 192 | 245 |
| E7 | 573 | 750 |
| E9 | 573 | 750 |
| E38 | 205 | 347 |
| E39 | 591 | 602 |
| E40 | 591 | 602 |
| E43 | 632 | 729 |
| E44 | 209 | 224 |
| E45 | 658 | 658 |

## Cost per call
Early test calls on earlier settings, some of which ended before the caller was verified, so a completed call costs more than this average.
Average of 27 calls from Bolna cost_breakdown (US cents), at Rs 92 per dollar (the rate implied by Bolna's price page: 4 cents = Rs 3.68).

| Part | Cost |
| --- | --- |
| STT | Rs 0.90 |
| LLM | Rs 1.56 |
| TTS | Rs 3.81 |
| Telephony | Rs 0.00 |
| Platform | Rs 2.59 |
| Total | Rs 7.29 |

## Against a human (estimate)
Human call: about ₹100 (**estimate**): vendor rate of ₹25–30 per productive minute × about 4 minutes per call (source: edesy, as used in the pitch deck; not independently checked). The deck's low case is ₹25.

| Human call costs (estimate) | Saving per call |
| --- | --- |
| ₹100 | Rs 92.71 |
| ₹25 | Rs 17.71 |
