#!/usr/bin/env bash
# Commits brain edits made outside hos (the Claude Code Stop hook). Inside hos it exits at once: hos commits itself.
# Always exits 0, never forces, never prints secret values; logs to <gitdir>/auto-commit.log.
# Usage: auto-commit.sh [stop|manual]   (hook JSON arrives on stdin and is drained)
MODE="${1:-stop}"
cat >/dev/null 2>&1 || true
[ "$MODE" = stop ] && [ -n "${HOS_CHAT:-}" ] && exit 0
ROOT="${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel 2>/dev/null)}"
[ -n "$ROOT" ] && cd "$ROOT" 2>/dev/null || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0
LOG="$(git rev-parse --git-dir)/auto-commit.log"
log() { printf '%s [%s] %s\n' "$(date '+%F %T')" "$MODE" "$*" >> "$LOG" 2>/dev/null; }
BRANCH="$(git branch --show-current 2>/dev/null)"
[ -z "$BRANCH" ] && { log "detached HEAD; skip"; exit 0; }
[ -f "$(git rev-parse --git-dir)/MERGE_HEAD" ] && { log "merge in progress; skip until it is finished"; exit 0; }
[ -z "$(git status --porcelain)" ] && exit 0

git add -A >/dev/null 2>&1
git diff --cached --name-only --diff-filter=AM | while IFS= read -r f; do
  [ -f "$f" ] || continue
  sz="$(wc -c < "$f" 2>/dev/null | tr -d ' ')"
  if [ "${sz:-0}" -gt 5242880 ]; then git reset -q -- "$f"; log "skipped >5MB: $f"; fi
done

if git diff --cached -U0 2>/dev/null | grep -Eq \
    -e 'AKIA[0-9A-Z]{16}' -e 'gh[pousr]_[A-Za-z0-9]{36}' -e 'github_pat_[A-Za-z0-9_]{22,}' \
    -e '(^|[^A-Za-z0-9-])sk-(ant-|proj-)?[A-Za-z0-9_-]{20,}' -e 'xox[baprs]-[A-Za-z0-9-]{10,}' \
    -e '-----BEGIN [A-Z ]*PRIVATE KEY' -e 'AGE-SECRET-KEY-1[0-9A-Z]{58}' \
    -e '(mongodb(\+srv)?|postgres(ql)?|mysql|redis|amqp)://[^/[:space:]:<]+:[^@[:space:]<]+@'; then
  git reset -q
  log "ABORT: secret-like content staged on $BRANCH; nothing committed"
  echo "auto-commit: secret-like content detected; nothing committed. Redact it and it will commit on the next turn." >&2
  exit 0
fi

if [ -n "$(git diff --cached --name-only)" ]; then
  N="$(git diff --cached --name-only | wc -l | tr -d ' ')"
  FILES="$(git diff --cached --name-only | sed -n '1,10p' | tr '\n' ' ')"
  if git commit -q -m "brain: $(date '+%F %H:%M') · $BRANCH · $N file(s)" -m "$FILES" >>"$LOG" 2>&1; then
    log "committed $N file(s) on $BRANCH"
  else
    log "commit failed"
  fi
fi

if git remote get-url origin >/dev/null 2>&1 && git rev-parse --abbrev-ref '@{u}' >/dev/null 2>&1; then
  push() { git push -q origin "$BRANCH" >>"$LOG" 2>&1 && log "pushed $BRANCH" || log "push failed (offline or not a fast-forward)"; }
  if [ "$MODE" = stop ]; then ( push ) >/dev/null 2>&1 & else push; fi
fi
exit 0
