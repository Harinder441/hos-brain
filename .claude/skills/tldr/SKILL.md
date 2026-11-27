---
name: tldr
description: >-
  Compress whatever is in front of the user — the last answer, a diff, a document, a PR,
  an error, a plan, a teammate's message — into N plain-English lines (default 10; "/tldr 3" for
  three). Use whenever the user asks for something "in simple lines", "in 3 lines", "in ten
  lines", "without jargon", "what is this saying", "just the crux", "tldr", "explain the
  feedback simply", or complains that an answer is too long or too technical. Also use
  when they paste someone else's text and ask what it means.
---

# TL;DR

The user reads many agent outputs a day, often on a phone or between meetings. The value is
not a shorter version of the same prose — it is the decision-relevant facts, in plain words,
in a number of lines they can actually finish. The line count is a contract, not a hint.

## Rules

1. **N is a hard limit.** Default 10. "/tldr 3" or "in 3 lines" means exactly that many; count before sending. Never add an intro, header, or closing line — they count.
2. **Line 1 is the answer.** Verdict, outcome, or the one thing that changed. If the source contains a decision or a bug, that is line 1.
3. **One idea per line, ≤ 20 words, plain words.** No file paths, function names, or acronyms unless the line is literally "go look here". Expand jargon or drop it.
4. **Keep the numbers.** Exact counts, percentages, timings, and limits survive compression; adjectives do not.
5. **Separate fact from guess.** Anything not verified in code or data ends with `(unverified)`. Earn every claim.
6. **Last line is the ask, when there is one.** What the user must decide, approve, or do next — or "nothing needed from you".
7. **Preserve meaning, not tone.** Someone else's feedback gets translated, not softened or sharpened. Neutral about other teams' work.

## Shapes by N

- **3 lines**: what it is · why it matters / what caused it · what to do or decide.
- **5–6 lines**: answer · 2–3 supporting facts with numbers · risk or gap · next step.
- **10 lines**: answer · the flow or change in 4–6 steps · what was verified vs assumed · open question · next step.

## Source selection

If the user does not say what to compress, use the most recent substantial thing on screen: the
previous assistant message, or the file / paste they just attached. If two candidates are
equally likely, compress the previous answer and say so in line 1's first three words
("Your last answer: …").

## Example

Request: "explain the design review feedback in simple 3 lines"

```
The reviewer says the onboarding screen lists features instead of telling a new user what to do first.
Drop the feature grid and the marketing copy; open with one action and why it matters.
Nothing to decide — the screen needs a rewrite before the next review.
```
