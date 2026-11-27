# Profiles

Every hos chat runs one profile; `generic` is the default. It can use every skill and every hos feature and tool, so a
new user can try everything before making profiles of their own.

1. **Layout:** one folder per profile, `profiles/<id>/` (lowercase id: letters, digits, `-`), holding `PROFILE.md` plus
   the four identity files `SOUL.md`, `USER.md`, `MEMORY.md` and `RULES.md`. hos appends the four identity files, then
   the PROFILE.md body, to the chat's system prompt. `CLAUDE.md` and the files it imports (`AGENTS.md`,
   `shared/USER.md`, `shared/MEMORY.md`) are what every profile shares; `shared/LOCATIONS.md` is shared and read on demand.
2. **PROFILE.md** frontmatter needs `description`. Optional keys:
   - `skills`: `all` (the default when the key is left out) or the only skills the chat is offered; it also sets the
     composer's `/` menu for that chat.
   - `can_start`: `all` or the profile ids this profile may spawn.
   - `write_scope`: `any`, or `work_dir` (edits outside the work folder and scratch are refused).
   - `turn_context`: blocks hos adds each turn when they change (`roster`, `tasks`, `workspaces`, `waiting`, `other_topics`).
   - `context_refresh: true`: adds the Refresh context button, which refreshes the chat in place.
   - `handoff_skill`, `handoff_at`: what a handoff runs and when it starts by itself.
   - `color` (hex): tints the chat tab and the composer border.
   - `harness`, `models` (`<harness>: { model, effort }`): defaults for its chats; an explicit pick or spawn argument
     wins, then the profile, then hos's default. The starter sets neither, so hos's default applies.
   - `hide_tools`: hos tools its chats never get. `browser: true`: the Browser starts on. `picker: false`: spawn only.
3. **Where feedback goes:** a durable rule for one profile → its `RULES.md`; a rule for every profile → `AGENTS.md`.
   Rule numbers are shared across all of them (next free number, never renumber). Decisions → `shared/MEMORY.md` when
   they hold for every profile, else that profile's `MEMORY.md`.
4. **Check:** `hos validate` (frontmatter, the four identity files, and every skill name installed). A broken profile is
   skipped by hos and a missing identity file leaves it out; a doctor row says why, chat starts never break.
5. **Use:** the Profile chip in the composer and new-topic form, or `spawn` with `profile: <id>`. No hos restart needed.
6. **Remove:** delete the folder. Chats that ran it continue as `generic`.
7. **Profiles here:** `generic`, `lead` (runs a topic, never builds), `engineer` (builds and ships), `product` (problem
   → options → spec), and the spawn-only `ritual` (runs a `hos/schedules.yaml` row unattended).
