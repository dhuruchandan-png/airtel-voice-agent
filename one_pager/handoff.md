# Handoff

Handoff: 2-line summary, transfer line, call ends. Per the instructor, no live transfer in this exam.

- Triggers: the caller asks for a human; verification fails twice; a tool fails twice; or the caller accepts a human after the data-used-up or off-topic branch.
- Summary: who and the issue, then what was tried. No name or account detail if not verified.
- Transfer line, word for word: "I am transferring you to a human agent now. Thank you for calling Airtel."
- Then the agent says nothing more and Bolna ends the call using [hangup_prompt.txt](hangup_prompt.txt).
- No tool is called for the handoff, and `raise_ticket` is never called instead.
- Example summary: "This is Kiran Rao, with no internet since morning. There is no outage, the line test shows a fault, and the cable check did not help."
