---
name: audience-explain
description: Produce audience-calibrated explanations, handover (knowledge-transfer) documents, and summaries with hard format constraints honored literally. Use whenever the user wants to explain or document work for a specific audience — "share this with the product team", "explain to PM/CS/marketing", "they are senior techies", "non-technical summary", a handover doc, "10 bullet points under 15 words", "a doc I can go through in five minutes", "keep it crisp but don't miss anything" — or complains that a draft's tone or depth doesn't fit its readers.
---

# Audience Explain

The same corrections recur across unrelated work: too much code for a PM audience, too much hand-holding for senior engineers, bullet/word limits ignored, and comparisons that sound dismissive of another team's product. This skill is the response contract that prevents those corrections.

## 1. Pin the audience and time budget

Identify both before writing. If the user named them, use exactly that; if not, infer from context and state the assumption in one line ("Writing this for PM/CS, ~5-minute read") so a wrong guess costs one correction, not a rewrite.

| Audience | They need | Include | Exclude |
|---|---|---|---|
| Senior engineers | mechanism and edge cases | precise terms, code/paths where they carry weight, tradeoffs | basics, motivational padding |
| Colleague taking over the work | how to operate and extend it | flow overview, where things live, gotchas, likely questions with answers | exhaustive internals |
| PM / CS | capabilities and constraints | what it does, exact limits and numbers, user-visible behavior, examples | code, file names, internal jargon |
| Marketing / non-technical | outcomes and meaning | plain-language benefits, analogies, concrete examples | implementation entirely |

The time budget sets total length: a "5-minute doc" is roughly 600–800 words — budget sections before writing rather than trimming after.

## 2. Honor hard constraints literally

"10 bullet points, each under 15 words" means count them — exactly 10 bullets, and verify each is under 15 words before delivering. Explicit formatting instructions from the user override everything in this skill. When a constraint forces omission, append one line offering the layer below ("Detail on X available if useful") instead of silently exceeding the limit.

## 3. Exhaustive evidence, compressed delivery

Research fully, then compress — "keep it crisp but don't miss anything" means completeness of coverage with economy of words, not shallow coverage. When both depth and brevity genuinely matter, deliver two layers: the short executive artifact, plus a pointer to the deep artifact (file path or appendix). Never make the reader choose between trusting you and checking you.

## 4. Neutral comparative tone

When the material compares apps, teams, approaches, or past work, describe different goals and constraints — never better/worse framing that belittles one side ("the tone here seems negative for the other app" is a real correction to avoid). Test: would the team that owns the other thing read this and nod? Numbers and constraints are neutral; adjectives usually aren't.

## 5. Format defaults by artifact type

- **Handover doc**: purpose (2–3 lines) → how it works at the audience's altitude → where things live → gotchas/limits → likely questions with answers. Skimmable headers; a diagram when flow beats prose.
- **Status/summary for stakeholders**: outcome first, numbers with plain-English definitions, then detail. No burying the headline.
- **API usage doc**: every endpoint gets a real request example (curl or equivalent), a real success response, and at least one error response with its meaning. Placeholder tokens like `<YOUR_TOKEN>` — never real credentials.
- Bullets state facts with numbers where they exist; one idea per bullet; parallel grammar.

## 6. Verify before delivering

Re-read as the target reader: every term they wouldn't know is either removed or explained, constraints are met (count the bullets, count the words), tone is neutral, and the first three lines answer "what is this and why do I care".
