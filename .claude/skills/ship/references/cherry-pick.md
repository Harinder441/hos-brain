# Cherry-pick onto another branch

Carries one or more existing commits onto a target branch (`TARGET`, e.g. a release branch) through a new branch and a PR. Never pushes to `TARGET` directly, never merges. Runs in a temp worktree so the working tree stays on its branch.

## 1. Confirm the commits

```
git fetch origin
git log --reverse --no-merges --cherry-pick --right-only --format='%h%x09%an%x09%s' origin/$TARGET...<source-ref>
```

`--cherry-pick --right-only` hides commits whose patch is already on `TARGET`. Show the commits you will pick (the ones the user named, oldest first) with their authors and get confirmation.

## 2. Branch, pick, push

```
WT=$(mktemp -d)/ship-cp
git worktree add -b cherrypick/<kebab-summary> "$WT" origin/$TARGET
git -C "$WT" cherry-pick -x <sha>...          # oldest first
git -C "$WT" push -u origin cherrypick/<kebab-summary>
git worktree remove --force "$WT"
```

Run the SKILL.md secrets guard on the picked diff (`git -C "$WT" diff origin/$TARGET`) before pushing. Conflicts: resolve only trivial ones (regenerated lockfiles, whitespace, non-overlapping additions); anything touching logic → stop, show the hunks, ask, or `git -C "$WT" cherry-pick --abort`. Remove the worktree on every exit, including failure.

## 3. PR

`gh pr create --base $TARGET --head cherrypick/<kebab-summary>`, body = the picked list (original sha → subject). Report the PR URL; do not merge.
