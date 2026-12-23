# Bolna setup

1. Agent Studio: paste `welcome_message.txt` and `prompt.md`. The Canvas is one shared prompt for all languages (the Hindi tab is only a translated view), so `prompt.md` is bilingual: paste it once.
2. Tools tab > Write manually > paste one JSON > Save. Repeat for `tools/01` to `tools/04`.
3. Turn on "Hangup using a prompt" and paste `hangup_prompt.txt` (see `handoff.md`). Add no transfer tool.
4. Languages tab: English and Hindi.
5. Test 10: duplicate the agent and change the class key ONLY on the copy.
6. Engine tab: Response Rate Custom, Endpointing 500 ms, Linear Delay 800 ms, "Number of words to wait for before interrupting" 1 (at 2, a single digit said while the agent was talking is the likely reason it was lost).

## Models chosen
Read from the Bolna API (`GET /v2/agent/{agent_id}`) on 2026-12-23.

Agent ID: `0baed40f-9b1b-404e-9a95-b96e6d6aff41`

| Part | English (default) | Hindi |
|---|---|---|
| STT | Deepgram nova-3 (en) | Bolna syl (hi) |
| LLM | google/gemma-4-26B-A4B-it (provider: bolna) | same |
| TTS | ElevenLabs eleven_turbo_v2_5, voice "Sheps Rocky" | ElevenLabs eleven_turbo_v2_5, voice "Tripti - Soothing Customer Care Agent" |
