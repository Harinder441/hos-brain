# work-in: routing decision table

Read this when the classification in SKILL.md §3 is not obvious, or the target is not a code repo.

## 1. Resolution order (stop at the first that succeeds)

| # | Test | Action |
|---|---|---|
| 1 | Prompt names a LOCATIONS key or a nickname LOCATIONS maps (`api`, `web`, `docs`, `downloads`) | use that path |
| 2 | Prompt contains an absolute or `~/...` path | `test -e` it; if it fails, say so and ask |
| 3 | Prompt names a repo not in LOCATIONS | `ls` the likely parent (e.g. `~/code`) and **ask** which folder |
| 4 | Repo exists remotely but is not checked out | say so; clone **only if asked** |

Ambiguity is resolved by asking, never by picking. LOCATIONS is the only source of truth for paths;
if it is wrong, fix LOCATIONS rather than working around it. Names that are easy to confuse (an
abbreviation that is also a cloud service, two repos with similar names) get a note in LOCATIONS.

## 2. What kind of work is it?

| Signal in the prompt | Mode | Route |
|---|---|---|
| "how does…", "where is…", "why does…", "explain", "trace", "find" | read-only | helper with the target as working directory |
| "compare", "audit", "which repos", "inventory", "consistent across" | read-only, fan out | one helper per repo; `rnd` for width |
| "fix", "add", "implement", "refactor", "make a PR" | edit | at the path the user gave; no path → ask; `ship` for commit and PR |
| "organise", "rename", "dedupe", "sort my Downloads" | propose-then-act | list planned moves, act only after approval |
| "read this PDF/doc/sheet in <folder>" | read-only | read the file with whatever document tools you have |
| "deploy", "env", "logs", "is staging healthy", "secret" | read-first | confirm every mutating call; never print secret values |
| "what did we do in <repo> last time" | read-only | the brain's `history/` and `work/`, not the target |

Two repos in one prompt → one resolution step per repo; edit only the paths the user gave.

## 3. Editing another repo

1. No path given → ask for it before any write. Never pick one yourself.
2. Confirm the branch at that path first; keep the change minimal and inside that path.
3. Helper prompts say either "read-only" or "edit only under this directory".
4. Commit, push or switch branches only when asked.
5. List the exact files touched in the history entry.

## 4. Non-repo targets

| Target | Notes |
|---|---|
| `~/Downloads` and similar | list before any move; never delete without showing the list |
| Cloud-synced drive folders | reads can be slow; files may be online-only placeholders |
| Folders a sandboxed shell cannot list ("Operation not permitted") | needs an interactive terminal with the right OS permission; say so |
| Your agent harness's global config (`~/.claude`, `~/.agents`, …) | not a work-in target; change it through the brain's own config flow |

## 5. Handing off instead of doing it

When the user wants the change made in another session, make the handoff complete in one message:
repo path, current branch, what was found (with file:line), the proposed change, and the artifact
path holding the detail. Inside hos, `spawn` can start that session with the target as its folder.
