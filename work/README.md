# work/ — one folder per piece of work

Everything a piece of work makes sits in one folder: `work/<area>/<YYYY-MM-DD>-<slug>/` (date = the day the work started).
`PLAN.md`, `PROGRESS.md`, reports, images and briefs (`BRIEF-<slug>.md`) all go inside it; raw dumps go in its `raw/`
(gitignored). Inside hos the folder is the briefing's `Work folder:` line (`$WORK_DIR`); outside hos pick it from the
table below. `_meta/` holds files hos appends to (moved paths, path misses).

## Areas

hos reads this table (first column) when it names a topic. An area not listed here falls back to `misc`. Add a row per
product, team or repo group you work on; the last column names the `shared/LOCATIONS.md` keys that belong to it.

| Area | Folder | What belongs | LOCATIONS keys |
|---|---|---|---|
| `code` | `work/code/` | building, fixing and reviewing code in your repos | — |
| `research` | `work/research/` | questions, comparisons, R&D, learning | — |
| `misc` | `work/misc/` | anything that fits no area | — |
