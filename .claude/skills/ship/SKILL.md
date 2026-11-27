---
name: ship
description: Commit the current changes on a feature branch, push it, and optionally open a pull request against the repo's default branch, refusing to commit secrets or .env files. Modes — `commit` (branch + commit + push) and `pr` (also opens the PR with a short body). Use when the user says "ship it", "ship this", "commit and push", "push this up", "open a PR", "raise a PR", "make a pull request for this", or "cherry-pick this commit onto <branch>". Do NOT use for reviewing code (code-review-critical), merging or deploying, release or promotion flows between long-lived branches, force-pushes or history rewrites, or committing straight to the default branch.
---

# Ship

Take changes that already exist in the working tree to a pushed feature branch, and in `pr` mode to an open pull request against the default branch. The job ends when the push or the PR exists: never merge, never watch CI or a deploy.

## Hard rules

- Never force-push. Never push to the default branch. Never merge a PR.
- Never commit secrets or `.env` files (Step 2).
- Commit with whatever identity git gives in this repo; add no trailers.
- Leave the `gh` account as it is; never `gh auth switch`.

## Parse the invocation

- **Mode:** `commit` = branch + commit + push. `pr` = the same, then open a PR. "Open a PR" / "raise a PR" → `pr`; "commit and push" → `commit`; plain "ship it" → `pr`. State how you read it and go on.
- **Scope:** default = only the files you created or edited this session; `all` = the whole working tree.
- **Cherry-pick** ("cherry-pick <sha> onto <branch>"): Step 0, then [references/cherry-pick.md](references/cherry-pick.md).
- **Several repos:** run Step 0 in each and show one table (`repo | branch | dirty | upstream | ahead/behind`) before changing any; then one repo at a time.

## Step 0 — Read state

```
git rev-parse --is-inside-work-tree && git branch --show-current && git status --short --branch
git remote get-url origin | grep -q '^https://[^/]*@' && echo "origin URL carries credentials"
gh repo view --json defaultBranchRef -q .defaultBranchRef.name \
  || git symbolic-ref --short refs/remotes/origin/HEAD | sed 's#^origin/##'
```

The last line gives the default branch (`BASE`). Stop and report if: not a git repo, detached HEAD, no `origin`, nothing to commit, or the origin URL carries credentials (say so; keep the URL out of the output).

## Step 1 — Select changes

Default scope: the session's files that `git status` shows as changed. Show the list and the plan (mode, branch, base) and get one confirmation. List other dirty files separately and include them only if the user says so. If you can't tell which files are yours, show all changes and ask. Stage by explicit path: `git add -- <file>...`. `all`: `git add -A`; the guard still runs.

## Step 2 — Secrets guard

Check the staged set (`git diff --cached --name-only`, `git diff --cached`):

- **Files:** `.env`, `.env.*` (a committed `.env.example` with placeholder values only is fine), `*.pem`, `*.key`, `*.p12`, `*.keystore`, `id_rsa*`, `id_ed25519*`, `credentials*`, `secrets*`, service-account JSON, anything under `secrets/`.
- **Content:** API keys, tokens, private-key blocks, passwords or connection strings with credentials.

Any match: unstage it (`git restore --staged -- <file>`), show what matched, and do not commit it. If the user insists, they can commit it by hand; this skill won't. If a file that should be ignored keeps showing up, suggest a `.gitignore` line.

Also show, and ask include/exclude for, non-secret config changes that look accidental: localhost or staging URLs, debug toggles, changed feature flags or ports.

## Step 3 — Branch

1. On `BASE` → `git switch -c <type>/<short-kebab-summary>` (types: `feat`, `fix`, `chore`, `refactor`, `docs`, `test`), named from the diff. The changes move with you.
2. On a branch with an open PR (`gh pr list --head <branch> --state open`) → keep the name; renaming closes the PR.
3. On a generic or stale name with no upstream yet → propose a name, confirm, `git branch -m <new>`. Never delete a pushed remote branch without explicit sign-off.

## Step 4 — Commit and push

- Message: `type(scope): summary`, imperative, ≤ 72 characters; a body only when the why isn't obvious.
- `git push -u origin <branch>`. If rejected because the remote moved: `git pull --rebase`, run Step 2 again on anything new, push. A rebase conflict in real logic → stop, show the hunks, ask (`git rebase --abort` to bail). Never `--force`.
- Confirm: `git rev-parse HEAD` equals `git rev-parse @{u}`.

`commit` mode ends here.

## Step 5 — Open the PR (`pr` mode)

```
gh repo view --json nameWithOwner,viewerPermission   # "Could not resolve" = wrong account: report `gh auth status`, stop
gh pr list --head <branch> --state open --json number,url   # reuse if one exists
gh pr create --base "$BASE" --head <branch> --title "<commit subject>" --body "<body>"
```

Body, short: one or two lines of what and why, the commit list (`git log --format='- %s' origin/$BASE..HEAD`), and how it was tested (or "not tested"). If the repo has a PR template, fill it instead. Do not merge, approve, or wait for checks.

## Step 6 — Report

```
mode:      <commit|pr>   scope: <session|all>
branch:    <branch>  (new | renamed from <old>)
committed: <sha> <subject>  (<n> files)
pushed:    yes
PR:        <url> | skipped (commit mode)
```

List anything the guard held back and any file left uncommitted. In `commit` mode, add one line saying `pr` mode would open the PR.
