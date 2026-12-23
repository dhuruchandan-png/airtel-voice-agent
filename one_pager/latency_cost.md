# Latency and cost

## Latency
Model processing only (STT + LLM first token + TTS first token), from data/turn_latency.csv, 11 turns. It leaves out the end-of-turn silence, the linear delay and the network, so the caller waits noticeably longer than this:
- Median: 201 ms
- Worst: 249 ms

Official figures are the ones in Bolna Call History:

Not measured yet.

## Cost per call
Early test calls on the earlier voice settings, some of which ended before the caller was verified, so a completed call costs more than this average.
Average of 4 calls from Bolna cost_breakdown (US cents), at Rs 92 per dollar (the rate implied by Bolna's price page: 4 cents = Rs 3.68).

| Part | Cost |
| --- | --- |
| STT | Rs 0.92 |
| LLM | Rs 0.91 |
| TTS | Rs 4.95 |
| Telephony | Rs 0.00 |
| Platform | Rs 2.53 |
| Total | Rs 4.43 |

## Against a human (estimate)
Human call: about ₹100 (**estimate**): vendor rate of ₹25–30 per productive minute × about 4 minutes per call (source: edesy, as used in the pitch deck; not independently checked). The deck's low case is ₹25.

| Human call costs (estimate) | Saving per call |
| --- | --- |
| ₹100 | Rs 95.57 |
| ₹25 | Rs 20.57 |
