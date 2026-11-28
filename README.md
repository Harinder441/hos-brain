# hos-brain

The starter brain for [hos](https://github.com/Harinder441/hos). You don't clone this by hand: hos's installer copies
it into a new private repo you own.

A brain is the folder every hos chat works from: the rules your agents follow, their profiles and skills, the
decisions they keep, and one folder per piece of work. hos commits every change, so your agents' memory is plain
files with a git history.

![Starting a chat in hos: the profiles come from your brain](https://raw.githubusercontent.com/Harinder441/hos/main/docs/site/src/assets/shots/s4-profiles.png)

Questions and bugs: [hos Issues](https://github.com/Harinder441/hos/issues). Starter versions are
[tagged](https://github.com/Harinder441/hos-brain/tags) and merge into your brain with `hos brain update`.

## Adopt it by hand

1. Make it your own repo (`hos` below is `node <your hos checkout>/dist/daemon/main.js` until it is on your `PATH`):

   ```sh
   hos init --adopt ~/hos-brain --name "Your Name" --timezone Europe/Berlin --origin <your new private repo URL>
   ```

   This clones the starter into `~/hos-brain` with the remote `starter` (fetch only, so you can never push to it),
   adds your private repo as `origin`, writes your name and timezone into `hos/policy.yaml` and `shared/USER.md`,
   installs the hos skills and checks the result. Then commit and push to `origin`. Keep the repo private: a brain
   collects your decisions and notes. (A GitHub fork of a public repo is always public, and a template copy cannot
   merge later starter updates, so use neither.)
2. Finish `shared/USER.md` (your role, the words that mean something on your team).
3. Add your repos to `shared/LOCATIONS.md`, one row each.
4. Start hos on this folder (`HOS_BRAIN=~/hos-brain`, or `--brain ~/hos-brain`) and start a chat. The `generic` profile
   can use every hos feature and tool, so start there and make your own profiles when you know what you want.

## Commands

| Command | What it does |
|---|---|
| `hos validate` | Checks `hos/policy.yaml`, `hos/actions.yaml` and every profile (frontmatter, the four identity files, skill names) |
| `hos skills sync` | Refreshes the hos skills in `.claude/skills/` to your hos version; a file you edited is kept and reported |
| `hos brain update` | Fetches `starter`, shows what is new, merges it into your brain, then validates and syncs skills |
| `hos --version` | The running hos version; the `hos` skill's recipes say which versions they fit |

Each takes `--brain <dir>`; without it they use `HOS_BRAIN`, then `~/hos-brain`.

## What is inside

| Path | What it is |
|---|---|
| `AGENTS.md` | The rules every chat follows (numbered, harness-neutral) |
| `CLAUDE.md` | Three import lines: `AGENTS.md`, `shared/USER.md`, `shared/MEMORY.md` |
| `profiles/` | `generic`, `lead`, `engineer`, `product`, and the spawn-only `ritual`. See `profiles/README.md` |
| `shared/` | `USER.md` (fill in), `MEMORY.md` (decisions for every profile), `LOCATIONS.md` (key → repo path) |
| `.claude/skills/` | `work-in`, `ship`, `code-review-critical`, `audience-explain`, `tldr`, `rnd`, `explain-visually` |
| `.claude/settings.json` | The Stop hook below and a read-only command allow list |
| `.claude/hooks/auto-commit.sh` | Commits brain edits made outside hos (inside hos it exits at once; hos commits) |
| `hos/` | Example `policy.yaml`, `actions.yaml`, `schedules.yaml`, `workspace-rules.yaml`, each key commented |
| `scripts/` | `workspace-setup.sh` (copies `.env*` into new worktrees) and `secret.sh` (the secret lookup hos calls) |
| `learn/` | Visual lesson templates used by `explain-visually`, with a gallery (`learn/index.html`) |
| `work/` | One folder per piece of work; areas in `work/README.md` |
| `history/`, `diagrams/` | Empty; hos writes the daily log and boards here |

**The `hos` skill** (15 recipes: create a profile, add a skill, a schedule or an action, change approvals, phone
access, update from the starter, add a data source, add a harness, change hos, and more) ships with hos. `hos init`
and `hos skills sync` copy it into `.claude/skills/hos/`, so it always matches your hos version. They also install
the other skills that call hos's own tools: `handoff`, `fresh-chat`, `restart`, `lead-refresh`, `update-progress`,
`history`, `hos-schedule`, `diagram`, `canvas`, `quick-search`. `hos init` adds them to the `skills:` lists of
`lead`, `engineer`, `product` and `ritual`; it never removes a name you put there.

**Updates.** `hos brain update` merges new starter versions. The starter never changes `shared/USER.md`,
`shared/MEMORY.md` or any profile's `RULES.md` and `MEMORY.md` after the first release, so those stay yours.

## How it grows

- Tell a chat to remember a rule: it adds one numbered line to the profile's `RULES.md`, or to `AGENTS.md` for everyone.
- Decisions go to `shared/MEMORY.md`; each profile keeps its own `MEMORY.md` for decisions only it needs.
- Add a skill: a folder in `.claude/skills/<name>/` with a `SKILL.md`.
- Add a profile: copy a folder in `profiles/`, change `PROFILE.md`, and check it with `hos validate`.

## Licence

MIT, see `LICENSE`.
