---
name: explain-visually
description: Make the user a visual lesson page that puts a concept into their head fast, built from the template library in the brain's learn/ (journey, sequence, comic, zoom, exploded view, map, split, transform, playable model, scale, pile-up, myth flip, decision path, picture proof, recall sheet, PM feature review). Use when the user says "help me understand X", "explain X visually", "teach me X", "I want to learn X", "make a visual / lesson / explainer for X", "how does X work, show me", "walk me through X as a trip", "make me a recall sheet", or asks to add, edit or remove a learn template. NOT for a whiteboard diagram, a data chart, a message to another person (audience-explain), or a one-line answer that fits in chat.
---

# Explain visually

Paths here are relative to the brain (`$HOS_BRAIN`). The library is `learn/`. Each file in `learn/templates/` is one
visual form, shown as a finished lesson. Its `<meta name="lesson:*">` tags say what the form is for and what to edit.
The format contract is `learn/README.md`, and the gallery is `learn/index.html`.

## Make a lesson

1. **Get the facts right first.** Read the real code, docs or data (file:line, real payloads, real numbers).
   - Label anything you didn't verify.
   - If the user gave their own understanding, note it: the lesson should confirm or correct it.
2. **Pick the form** by the job the user's head has to do. List what's available with
   `rg -o 'lesson:(form|job|use-for|edit)" content="[^"]*"' learn/templates`.

   | What they asked | Job |
   |---|---|
   | "what happens when…", a request or message path | Follow it |
   | "what is this made of", a payload or format | Look inside |
   | "where does each piece live", a new domain | See the whole |
   | "X vs Y", old vs new | Compare |
   | "why does this number matter", limits, costs, cause → effect | Feel it |
   | "is my understanding right?", a common confusion | Fix my model |
   | "which one should I use when…" | Choose |
   | a maths fact | Prove it |
   | "help me remember", revision | Remember |

   - One page = one form.
   - A big topic gets 2–3 pages at most: usually Follow it or Look inside first, then Remember.
3. **Copy, then edit only the data.** Copy `learn/templates/<form>.html` to `$WORK_DIR/<YYYY-MM-DD>-learn-<slug>.html`.
   - Rewrite `const LESSON = {…}`, plus the `<svg id="scene">` block if `lesson:edit` says to.
   - Update the `lesson:concept` meta.
   - Leave the drawing code alone unless the lesson truly needs a change.
4. **Write it the house way:**
   - The picture teaches; the caption is ≤ 2 lines per step.
   - One change per step, most important first.
   - A real example before any definition, and a one-line real-life analogy.
   - Exact payloads and edge cases go in collapsed `<details>`.
   - End with a recall card: the exact statement + 3–5 hint steps.
   - No preambles, no option menus, dark only.
5. **Check it:** run `node learn/check.mjs <page> --shots <scratch dir>` from the brain (it needs Playwright).
   - It must print `ok`: no errors, not blank in a sandboxed viewer, no phone overflow.
   - Open the screenshots and fix anything cramped, clipped or overlapping before you hand it over.
6. **Hand it over.** Give the absolute path (it opens in hos) and one line on what the page teaches.

## A PM feature review

When a PM needs to see everything a feature can do (screenshot by screenshot, what it can't do, what's open before launch),
copy `learn/templates/pm-review.html` to `$WORK_DIR/<YYYY-MM-DD>-pm-review-<slug>.html` and rewrite only `const LESSON`.
Screenshots go in `$WORK_DIR/screenshots/pm-*.jpg` (JPEG); plain PM words, engineering detail only in the footer.

## Add, edit or remove a template

- **No form fits:** build a new one only when the user asks, or when no existing form can carry the idea.
  - Follow `learn/README.md`: self-contained, 5 meta tags, content in `LESSON`, no `localStorage`, downloads or clipboard.
  - Save it as `learn/templates/<form-id>.html`.
- **Remove a form:** delete its file.
- **After any change:** run `node learn/build.mjs --thumbs` to regenerate the gallery and thumbnails, and run `check.mjs` on the changed file.
- **Improving a template:** edit the template file itself (git keeps history). Lessons already made are copies, so they don't change.
