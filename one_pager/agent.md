# Bolna setup

1. Agent Studio: paste `welcome_message.txt` and `prompt.md`. One bilingual prompt serves all languages. Reload the page before saving anything, so an old tab cannot overwrite a newer version.
2. Tools tab > Write manually > paste one JSON > Save. Repeat for `tools/01` to `tools/04`.
3. Turn on "Hangup using a prompt" and paste `hangup_prompt.txt` (see `handoff.md`). Add no transfer tool.
4. Languages tab: English and Hindi.
5. Test 10: duplicate the agent and change the class key ONLY on the copy.
6. Engine tab: Response Rate Custom, Endpointing 500 ms, Linear Delay 300 ms, words before interrupting 2 (at 1, line noise can cut the agent off; the count-first rule catches a lost digit).
7. Noise cancellation on, level 85. LLM temperature 0.1.
8. User online check after 10 s with the check-in lines in English and Hindi; hang up after 30 s of silence; leave the final call message empty, or every goodbye is said twice.

## Models chosen
Read from the Bolna API (`GET /v2/agent/{agent_id}`) on 2026-12-23.

Agent ID: `0baed40f-9b1b-404e-9a95-b96e6d6aff41`

| Part | English (default) | Hindi |
|---|---|---|
| STT | Deepgram nova-3 (en) | Deepgram nova-3 (hi) (hi) |
| LLM | OpenAI gpt-4.1-mini | same |
| TTS | ElevenLabs eleven_flash_v2_5, voice "Alka S", speed 0.9, stability 0.45 | same |
Language switch trigger: caller asks only (`language_switch_trigger: caller_requested`). Transcriber: Deepgram nova-3, `en` and `hi` (Bolna rejects `multi` for this model). Hang-up prompt: `agent/hangup_prompt.txt`.
