---
name: work-in
description: >-
  Entry point for working on a folder that is not the brain. Use whenever the target of the task
  is another repo, directory or LOCATIONS key: "work in the api repo", "open <repo>", "go to
  ~/Downloads", "in the web frontend, how does…", "look at ~/code/api", "compare the api and web
  repos", "add-dir <path>", or any prompt naming a path outside the brain. Resolves the path through
  shared/LOCATIONS.md (never guesses), orients on the target's AGENTS.md/CLAUDE.md/README and branch,
  reads or edits it (edits only at a path the user gave; ask if none), and hands wide work to helper
  agents with that folder as their working directory. Do NOT use it for work whose target is the
  brain itself (identity, history, plans, skills: just do it), or for deploys and cloud-account work
  (handle those read-first, with explicit confirmation per mutating call).
---

> Paths such as `work/`, `history/` and `shared/` are relative to the brain (`$HOS_BRAIN`), not to the folder you are working in. Write outputs to `$WORK_DIR`.

# work-in

The session opens in the brain; the work often lives somewhere else. Resolve the target, orient in
it, then read or edit it, fanning work out to helpers whose working directory is the target.

**Edit rule: edit another repo only at the exact path the user gives.** The user may keep several
checkouts or worktrees of one repo, so the canonical checkout is not necessarily where a change
belongs. Asked to edit with no path → ask for it; never pick a checkout yourself.

## Procedure

### 1. Resolve the target, never guess a path

- Read `shared/LOCATIONS.md` now (it is not preloaded) and match the prompt to a key or path. Rows
  look like `| api | \`~/code/api\` | backend service |`; keys are the contract.
- Nicknames map to keys in LOCATIONS, not in your head. Record any easy-to-confuse names there.
- No key match → accept an explicit path if given, else `ls` the likely parent and **ask which
  one**. Two plausible matches → ask. Never invent a folder name.
- Prefer the canonical checkout over a temporary worktree unless the task is about that worktree.
- Confirm reachability before promising anything: `test -d <path>`. Missing → say so and stop; do
  not clone unless asked.

### 2. Orient (read-only)

```bash
T=<resolved path>
sed -n '1,60p' "$T/AGENTS.md" 2>/dev/null || sed -n '1,60p' "$T/CLAUDE.md" 2>/dev/null || sed -n '1,60p' "$T/README.md"
git -C "$T" branch --show-current; git -C "$T" status --porcelain | wc -l
```

Report branch and dirty-file count before anything else. A dirty repo is someone's work in
progress: flag it, never stash or clean it. Read-only git only (no `add`/`commit`/`checkout`/`pull`)
unless asked. Per-stack read order: `references/repo-quickstart.md`.

### 3. Classify the request (full table: `references/routing.md`)

| Request | Mode |
|---|---|
| Question, explanation, trace of behaviour | read-only |
| Cross-repo comparison, audit, inventory | read-only, fan out |
| Files, documents, downloads (non-code folder) | list first; propose any move or rename |
| Development inside one repo (edit, fix, feature, PR) | edit at the path the user gave; no path → ask |
| Deploy, infra, env, secrets | read-first; confirm every mutating call |

When editing, stay inside the given path, keep the change minimal, and list the files touched in
the history entry.

### 4. Fan out with the target as working directory

Dispatch a helper agent (your harness's subagent tool) whose working directory is the resolved
path, one bounded question each, each returning file:line evidence. The detail stays in the helper;
you keep the conclusion. Read their outputs, then synthesise once. For wide work, use `rnd`.

- State the mode in every prompt: **read-only**, or **edit only under this directory** when the
  user gave the path.
- One packet per question; overlapping scopes are how parallel helpers corrupt a repo.
- Grade every claim `reproduced` / `code-inferred` / `data-inferred` / `unverified`.

### 5. Write in the brain, not the target

- Outputs: `$WORK_DIR/<name>.md` (extra parts beside it; raw dumps under `$WORK_DIR/raw/`).
- End with the absolute paths written.
- Inside hos: `progress_update`, then `history_append`. Never `git commit` unless the user asks.

## Worked example

> *"work in the api repo and tell me how rate limiting is computed"*

1. `api` is a LOCATIONS key → `~/code/api`; `test -d` passes.
2. Orient: read 60 lines of its `AGENTS.md`, report branch and dirty count.
3. Classify: a question, not a change → read-only. Say so.
4. Dispatch a helper with working directory `~/code/api`: "read-only; find where rate limits are
   computed (middleware, config, handlers); return file:line for each decision point". Add a second
   packet for config and feature flags if the first is broad.
5. Write `$WORK_DIR/rate-limiting.md`, answer with the chain plus file:line and evidence grades.

## Dev servers

- Anything long-running (dev servers, tunnels, watchers) → a detached tmux session named
  `<repo>-<app>-<port>` (e.g. `api-server-3000`), started with `-c <dir>`; print the name and the
  attach command. If your harness sandboxes shell commands, tmux may need the sandbox lifted.
- tmux is the registry: `tmux ls -F '#{session_name} #{session_path} #{session_created}'` before
  starting anything.
- Restart with `kill-session` + `new-session`, never `kill <pid>` (that pid can be the tmux server).
- Before a restart read the old env with `ps eww -p <pid>` so required variables (e.g. `PORT`,
  custom CA paths for local HTTPS) carry over.

## Failure modes

- Guessing a path because the name "looked obvious".
- Answering from the LOCATIONS table alone (branch and state drift) without reading the target.
- Editing at a path the user didn't give (e.g. the canonical checkout instead of their worktree).
- Silently working in a temporary worktree that may be torn down.
- Pulling the target's whole codebase into your context instead of delegating to helpers.
