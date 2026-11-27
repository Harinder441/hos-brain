---
name: rnd
description: Orchestrate R&D or research across repos — divide an unknown space into bounded work packets with output contracts and a dispatch manifest, hand them to helper agents that each write their own artifact, validate the deliverables, then fan in with contradiction checks and a single synthesis owner. Use when the user says "do R&D on", "fan out this research", "investigate across repos", "explore this space with subagents", "use subagents so you don't run out of context", "each agent writes its own file", "analyze each approach with an agent", or wants several independent perspectives merged. Resolves repos through shared/LOCATIONS.md.
---

Follow the playbook at `references/playbook.md` (next to this file). Define bounded packets
(brief for that step: `references/agents/work-packet-writer.md`), hand them out in parallel, each writing to
`$WORK_DIR/packet-<id>.md` (or the location the user names), and fan in with one helper agent briefed from
`references/agents/evidence-synthesizer.md` (or run that synthesis pass yourself by the same contract). For pure web
research, search and read primary sources directly. End with the synthesis path and an explicit unverified list.

Any packet or synthesis over 15 KB gets a ≤40-line `INDEX.md` next to it (decision ids / sections →
`file.md#anchor`); readers, including later sessions, start from `INDEX.md`.
