# <topic> review — shared brief for reviewer agents

Goal: find **Critical** and **High** issues in <change> before it merges to <base>. Every finding quotes file:line and
the lines. What you can't prove goes under "Unproven", unrated.

## Bar
<paste the Severity bar from SKILL.md>

## Code under review (read-only: never edit, stash, commit, checkout or push)
- <repo>: `<abs path>`, branch `<branch>` @ `<sha>`, PR <url> → `<base>`. Diff: `git diff origin/<base>...HEAD`.
- Generated files (skip): <list from the scope table>.
- Reference implementation (read-only): <path, if any>.

## Intent
- I1 …
- I2 …

## Ledger (already decided, don't report)
- <D-/F-id or "colleague: …">: <one line>

## Your area
<area name and the questions it answers>

## Output
Write ONE file at `<artifact path>`:

    # <area> — findings
    ## Critical
    ### <id> <title>
    - Where / Evidence (command + output) / Failure scenario / Fix (smallest)
    ## High
    ## Unproven
    ## Checked and fine (one line each)

Reply with ≤ 5 lines: counts per severity and the artifact path.
