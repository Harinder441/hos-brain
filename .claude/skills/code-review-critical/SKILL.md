---
name: code-review-critical
description: A code review of a PR, branch or diff that reports Critical and High findings only, each one verified, judged against the user's stated intent and the topic's decisions, as a short verdict plus a numbered table. Use whenever the user asks to review code or PRs before staging or production — "review this PR", "review for the critical things", "final review of the PRs", "did we merge anything critical", "is this ready for prod", a PR link with "review" — even when they don't say "critical". Not for fixing review-bot comments alone, an over-engineering-only pass, or reviewing prompts, plans or test transcripts.
---

Paths such as `work/`, `history/`, `shared/` and `profiles/` are relative to the brain (`$HOS_BRAIN`), not to the repo
you are reviewing. Write outputs to `$WORK_DIR`.

A review gives the user a **verdict** they can act on in one read. The **bar** is Critical and High: what would hurt in
staging or production. Anything below it gets one line or nothing. A finding called critical must be really critical,
so every finding above the bar is **verified** before it reaches the user.

## Steps

1. **Pin the diff.** Resolve each repo at the exact path the user gave (none → ask). For each PR or branch record base,
   head SHA, `git diff <base>...<head> --stat` and `git log <base>..<head> --format='%h %an %s'`. Build a scope table:
   - every changed file → `hand-edited` / `generated` (build output, lockfiles, minified bundles) / `foreign`;
   - every commit not by the user or this session → `foreign commit`; on a release or cherry-pick PR that's a High;
   - added comment lines when the repo's rules limit comments: `git diff <base>...<head> | rg -n '^\+\s*(//|/\*|\*\s)'`
     → one line per hit, under Convention.
   Done when every file and commit has a label.

2. **Load the intent and the ledger.** Intent = what the user said the change must do, rewritten as 3–6 checkable
   bullets (I1…). Ledger = the Decisions section of the topic's `PROGRESS.md`, the topic's decision files and the
   `Decisions` sections of earlier reviews (`work/*/*/REVIEW-*.md`). Answers from teammates that the user relays count
   as decisions. Ledger items are cited by id and left out of the findings, so a settled point is never raised again.
   Done when every ledger item touching this diff is listed.

3. **Review.** Diff ≤ ~300 hand-edited lines → review it yourself. Larger → write `REVIEW-BRIEF.md` from
   [brief-template.md](brief-template.md) and hand it to read-only helper agents in parallel, one artifact each, so your
   own context stays free for verification:
   - one per intent bullet or area (correctness, security, deploy order, data);
   - one **simplicity + convention** reviewer: indirection with one caller, temporary aliases, wrappers, and "does this
     match the sibling files?" (controllers, export style, hand-maintained client files);
   - review-bot comments on the PR, when there are any: one helper checks each claim against the code (real, false
     positive or already decided).

4. **Verify.** Re-check every Critical and High yourself: run the code path, a one-liner or the test, or a read-only
   probe against a resolved base URL. Label each `reproduced` / `code-inferred`. Downgrade what you can't show and say so
   in one line; drop what the ledger already decided. Done when every finding above the bar has a label and a file:line.

5. **Report.** Chat, ≤ 25 lines; the user reads the verdict first and answers per id:
   - verdict line: `Ship` / `Ship after R1–Rn` / `Don't ship`, plus intent coverage (I1 ✓, I2 ✗ …);
   - Must-fix table `| R# | Sev | Finding | Label |`, Critical first, each with a one-line smallest fix;
   - `Below the bar` (L#), `Convention` (C#), `Bot comments` (B# → real / false positive / already decided), one line each.
   Full detail goes to `$WORK_DIR/REVIEW-<slug>.md`. Ids stay stable for the whole session.

6. **Record the answers.** The user replies per id. Append them to the review file under `## Decisions (<date>)` and to
   PROGRESS.md Decisions as `R2: no fix — <reason>` (`progress_update`), so the next review reads them in step 2. Fixes
   start only on an explicit go; when the user is testing in the current workspace, fix in a separate one. Low-impact
   items get the smallest fix or `no fix`: skipping a fix beats making the code more complex.

## Severity bar

- **Critical:** one tenant or customer reading another's data, auth bypass, secret or token leak, backend crash or hang,
  a live production path broken, data corruption, numbers a customer will act on that contradict a recorded decision.
- **High:** a common input gives wrong output, an intent bullet or ledger decision missing or wrong, an unhandled error
  reachable by normal input, failing tests, a foreign commit headed to the release branch, a deploy order that breaks
  production.
- **Below the bar:** everything else. Style and naming go under Convention only when they break a sibling-file pattern.
