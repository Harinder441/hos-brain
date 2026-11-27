# Brain — the rules every agent chat here follows

This repo is your brain. hos runs every agent chat with this folder as its working directory, and commits every
change made here. It holds rules (this file), profiles, skills, shared memory and one folder per piece of work.

## What lives where

- `profiles/<id>/`: `PROFILE.md` (skills, limits, model) plus `SOUL`, `USER`, `MEMORY`, `RULES`, added to that profile's chats.
- `shared/USER.md` who you work for · `shared/MEMORY.md` decisions for every profile · `shared/LOCATIONS.md` key → path of your repos.
- `.claude/skills/` skills · `hos/` hos config (policy, actions, schedules, workspace rules) · `learn/` visual lesson templates.
- `work/<area>/<YYYY-MM-DD>-<slug>/` one folder per piece of work (areas: `work/README.md`) · `history/` the daily log hos writes · `diagrams/` boards hos writes.
- `.context/` scratch and attachments (gitignored, never commit it).

## Rules

Numbers are shared with `profiles/*/RULES.md`; a new rule takes the next free number and numbers never change.

- R1 This is not a code repo. Edit app code in its own repo: a workspace hos attached, or a path the user gave (`work-in`). No path → ask.
- R2 Plan non-trivial work first: write `PLAN.md` in the work folder (goal, steps small enough to check one by one, the files each touches, how each is verified) and wait for an explicit go.
- R3 Label claims `reproduced` · `code-inferred` · `data-inferred` · `unverified`; numbers first, then interpretation.
- R4 Number every finding, fix, decision and question (F1, Q1) and keep the numbers stable.
- R5 Ask decisions as plain numbered options with a recommendation, in the final message.
- R6 Replies open with a short verdict; depth goes in a file in the work folder. Edit the user's docs in place, no `-v2` copies.
- R7 Never print or commit secrets; a secret comes only from `scripts/secret.sh <NAME>`.
- R8 Confirm anything destructive or outward-facing: deleting, pushing to a default branch, deploying, messaging a person. The brain's own `main` is the exception: hos (or the Stop hook) pushes it to its private `origin` on its own.
- R9 Never `git commit` in the brain by hand (hos commits; outside hos the Stop hook does); the one exception is
  `git merge --continue` to finish a `hos brain update` merge. Never force-push or rewrite `main` anywhere.
- R10 Feedback that should last → the profile's `RULES.md` (one line, next free number); for every profile → here.
  Decisions → `shared/MEMORY.md`, or the profile's `MEMORY.md` when only one profile needs it.

## Routing

1. A named repo, folder or LOCATIONS key → `work-in`.
2. Wide or mechanical work → `rnd`: one artifact per helper, one owner of the synthesis.
3. Work for another chat → write a brief in the work folder and start the chat with hos's `spawn` tool; its prompt ends
   with "update PROGRESS.md via `progress_update` before `complete`". Continuing in a fresh context → bring PROGRESS.md
   up to date so its Next step is enough to resume, then hand off (`handoff_ready`).
4. A change to hos, its config or this brain's setup (a profile, a schedule, approvals, a harness, a data source, a bug
   in hos) → the `hos` skill: it picks the recipe and follows it. Config edits end with `hos validate`.
5. A step only the user can do (a password, a passkey, sudo, a console click) → stop and list it as a `[user]` item with
   the exact command.

## Every deliverable

Before the final message: bring the work folder's `PROGRESS.md` up to date (`progress_update`), then add today's history
entry (`history_append`). End with the absolute paths of what you wrote.
