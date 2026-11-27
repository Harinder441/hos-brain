# Playbook: rnd

Divide an unknown space across bounded subagents (optionally across multiple repos), collect
independent evidence, and fan in with contradiction checks. Fanning out is easy; the recurring
failure is the fan-in — incomplete artifacts, unverifiable claims, and a merge that papers over
disagreements. So delegation is contract-driven: every agent gets a bounded packet, every packet
produces a file at a known path, and a separate synthesis pass checks completeness and
contradictions before anything is presented as a conclusion.

## Steps

1. **Frame.** State the question, the decision it feeds, scope, and explicit exclusions. For pure
   web research, search and read primary sources directly. For a multi-agent codebase/data
   fan-out, continue here.
2. **Map the space → work packets.** Split into 3–5 independent packets. Independence is the design
   constraint — two packets that need each other's findings should be one packet or sequential
   phases. For each, produce the contract below (a helper agent briefed from
   `agents/work-packet-writer.md` can write them; sources resolved via the brain's
   `shared/LOCATIONS.md`). Probe 1–2 sources first if the structure is unknown.

   ```
   packet: 02-rendering-pipeline
   scope: <exactly what to investigate>
   exclusions: <adjacent topics other packets own — prevents overlap and gaps>
   sources: <files/dirs/URLs to read; what counts as ground truth>
   output: $WORK_DIR/packet-02-rendering-pipeline.md
   schema: findings (each with an evidence grade) → open questions → sources consulted
   done when: <completion criteria, e.g. "every route in X covered or listed as skipped">
   ```

   Evidence grades: `reproduced` / `code-inferred` / `data-inferred` / `unverified` — synthesis
   needs them to weigh disagreements.
3. **Write the dispatch manifest first.** Before launching anything, write `$WORK_DIR/packet-00-manifest.md`:
   the question, the packet list with scopes and output paths, and a status line per packet. Update
   it as agents complete; it makes the run resumable and shows what was dispatched vs delivered.
4. **Dispatch.** Run the packets as bounded helper agents in parallel (respect context limits); without
   subagents, process them sequentially, one focused pass per packet. Give each agent only its own
   packet contract, not the other packets' content, so its report is genuinely independent. Each
   subagent writes ONLY its own artifact file and returns structured results; agents never edit
   shared files.
5. **Validate deliverables.** For each packet check: the file exists, follows the schema, covers the
   scope or lists what was skipped, and carries evidence grades. An agent that returns prose but no
   file, or coverage claims without sources, gets one redispatch with the gap named. Don't
   synthesize over holes silently.
6. **Fan in.** Use one helper agent briefed from `agents/evidence-synthesizer.md` (or a distinct pass after all packets land) to
   merge the packet artifacts:
   - Preserve provenance: every claim cites the packet(s) it came from.
   - Flag contradictions instead of averaging them: name the disagreement, spot-check it against the
     primary source (code, data) and record which report was right. A synthesis with zero
     contradictions from 4 agents deserves suspicion.
   - Record gaps: surfaces no packet covered, questions no report answered, claims stuck at `unverified`.
7. **Synthesize.** Produce a two-layer output: a short executive answer (conclusions first, then the
   contradiction/gap list) over a deeper evidence artifact at `$WORK_DIR/rnd-<slug>.md`.
   Numbers/definitions first.
8. **End with the artifact paths** and an explicit list of what remains unverified.

## Guardrails
- More agents ≠ better answer — require provenance, contradiction checks, and a single synthesis
  owner (the synthesizer), never a naive concatenation.
- Match packet count to genuine independent surfaces: 3 well-scoped packets beat 8 overlapping ones.
  Spend extra agents on verification (a skeptic packet that tries to refute the emerging answer)
  before more breadth.
- Read-only against data/prod by default; before any live call resolve the target to an explicit
  base URL + deploy state and confirm you can reach internal hosts.
- Never print secrets surfaced during research.
