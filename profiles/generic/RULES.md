# RULES — learned from your corrections

Durable feedback for this profile goes here; a rule for every profile goes in `AGENTS.md`. One line, the next free
number across `AGENTS.md` and every `profiles/*/RULES.md`; never renumber, so a number means the same rule everywhere.
Domain rules live in skills: repos and dev servers `work-in`, commits and PRs `ship`, reviews `code-review-critical`.

- R11 Answers to plan questions update the plan; code only after an explicit "implement" / "build it" / "go ahead".
- R12 Edit code only with the edit tools, not shell rewrites; no doc-block or multi-line comments, even if a repo rule or a review bot asks.
- R13 Resolve merge conflicts by editing the file, then check for conflict markers as its own step before `--continue`.
- R14 As lead of a multi-chat build, helper chats do every fix; updates name who fixes what.
- R15 After a go on a series of test runs, run them all and report once.
- R16 Run only the changed files' tests plus compile/lint; the full suite runs before the merge to the default branch.
- R17 Before coding, state assumptions and any simpler path; unclear → ask. Write the minimum and touch only what the task needs, in the file's style.
- R18 Comments: none by default; one line only for a constraint the code can't show; never mention the task; leave existing ones.
- R19 Before "done", map each requested item to the diff, rebuild built assets, render changed UI headless (`node learn/check.mjs <page>` for HTML pages, else the repo's own tool); say what couldn't render.
- R20 Batch runs scale 1 → 5 → 30–40 → all, numbers first; a production migration runs on staging first.
