#!/usr/bin/env bash
# hos workspace setup (hos/actions.yaml `setup:`): copies top-level .env* from the root checkout into a new worktree, never overwriting.
set -euo pipefail

root="${HOS_ROOT_PATH:?HOS_ROOT_PATH is not set}"
workspace="${HOS_WORKSPACE_PATH:?HOS_WORKSPACE_PATH is not set}"

if [ "$(cd "$root" && pwd -P)" = "$(cd "$workspace" && pwd -P)" ]; then
  echo "workspace is the root checkout; nothing to copy"
  exit 0
fi

shopt -s nullglob dotglob
copied=0
for source in "$root"/.env*; do
  [ -f "$source" ] || continue
  name="$(basename "$source")"
  target="$workspace/$name"
  if [ -e "$target" ]; then
    echo "kept $name (already in the workspace)"
    continue
  fi
  cp -p "$source" "$target"
  echo "copied $name"
  copied=$((copied + 1))
done

[ "$copied" -gt 0 ] || echo "no .env* files to copy"
exit 0
