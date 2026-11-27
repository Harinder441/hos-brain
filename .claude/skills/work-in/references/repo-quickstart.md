# work-in: orienting in a target folder

What to read first, per stack, so a helper starts with the right five files instead of a whole-repo
grep. Everything here is read-only.

## 0. Always, in this order

```bash
T=<resolved path>
sed -n '1,60p' "$T/AGENTS.md"           # or CLAUDE.md, or README.md
ls "$T"                                 # shape of the repo before any grep
git -C "$T" branch --show-current
git -C "$T" status --porcelain | wc -l  # dirty count: report it, never clean it
git -C "$T" log --oneline -5            # what was happening here recently
```

Check for map files the repo already ships before writing your own: `docs/`, `ARCHITECTURE.md`,
`CONTRIBUTING.md`, `folder-map.md`, `knowledge-base/`.

Exclude vendored and build folders from every search (`rg --glob '!node_modules' --glob '!dist'`,
`vendor/`, `target/`, `.venv/`) or the helper burns its context on code nobody wrote.

## 1. Node / Express backend

1. `package.json`: scripts, entry point, deps (database? queue? SDKs?).
2. Entry file (`server.js`, `src/index.ts`): router mounting order gives the URL → file map.
3. `routes/`: find the route that owns the behaviour, then follow into services or controllers.
4. `models/`: the fields the behaviour reads; field names are the best grep seeds.
5. `constants/`, `config/`: enums and thresholds; business rules often live here.
6. Cron jobs, schedulers, queue workers: behaviour that is not request-triggered.
7. Env files: **names only**. Never print values.
8. `Procfile`, CI and build specs: how it runs and deploys.

## 2. Next.js / React frontend

1. `package.json` + `next.config.*`: framework version, rewrites and proxies, build mode.
2. Config and env usage: where the backend base URL comes from (**resolve "prod" explicitly**).
3. `pages/` or `app/`: route → page component; `api/` routes if it has server routes.
4. `components/`, `src/`: the feature's UI; grep the visible label text to find it.
5. E2E tests (`playwright/`, `cypress/`): existing flows document expected behaviour well.

A frontend and its backend are often a pair. A question about a screen usually needs both; resolve
both and give each its own helper.

## 3. Laravel / PHP

`composer.json` → `routes/web.php` + `routes/api.php` → `app/Http/Controllers/` → `app/Models/` →
`database/migrations/` → `resources/views/`. `.env` names only.

## 4. Python service

`pyproject.toml` / `requirements.txt` → entry (`main.py`, `app.py`, `manage.py`) → router or app
factory → models and schemas → settings module. Anything touching a live service or production data
is read-only by default.

## 5. Rust

`Cargo.toml` (workspace members) → `src/main.rs` / `src/lib.rs` → module tree → `tests/`.

## 6. Not-a-repo folders

- Downloads and drive folders: `ls -lt | sed -n '1,40p'` (newest first), then group by extension;
  `du -sh */ | sort -h` for what is actually large. Propose, never move silently.
- Folders that are not git repos: skip every `git` step and say so rather than reporting an empty
  branch.

## 7. Writing helper prompts for a target repo

- One question per prompt, with the expected evidence form: "return file:line for each decision point".
- Seed the search: name the likely folder (`routes/`, `models/`) and two or three grep terms from the
  domain vocabulary instead of a bare question.
- Require the helper to state its uncertainty: what it could not find and where it looked.
- Forbid edits explicitly; forbid install and build commands (they mutate the checkout).
