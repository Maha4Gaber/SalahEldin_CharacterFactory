# SALAH EL-DIN: THE UNTOLD GENERATION

## Project Plan v4.0 — Autonomous Batch Production Preparation

**Status:** Active production plan; batch execution remains gated by preflight
**Phase:** PHASE 5 — 3D CHARACTER PRODUCTION  
**Reference-image production:** PAUSED — RESUMABLE AT ANY TIME  
**Batch state:** Awaiting the user's exact Character ID list  
**Paid work:** Not authorized by this plan update

## 1. Scope and authority

This version governs the exact 16-ID batch recorded in
`Character_3D_Batch_Manifest.json`. The generalized controller and its
fake-runner suite are implemented, but this update does not start production,
spend credits, query the Meshy balance, modify character assets, or push to
GitHub. The batch is currently blocked by local eligibility and configuration
gaps.

The Master Character Catalog remains the source of truth. Preserve all 139
records, IDs, references, briefs, source registers, checksums, and historical
versions. Reference production remains paused; no image generation is allowed
unless the user explicitly resumes that phase.

## 2. Independent queues

1. **Master Catalog:** all 139 potential characters.
2. **Reference Approved:** 42 characters with approved references.
3. **Reference Production Paused:** 97 catalog characters without an approved
   reference; this is a reference-work count, not a 3D-deferred count.
4. **Active 3D:** 42 approved-reference candidates, subject to individual
   eligibility and explicit inclusion in a future batch.
5. **3D Deferred:** currently empty.
6. **3D Completed:** currently empty. A01 is not complete because animation QC
   still needs visual review.

Queue membership is not production authorization. Never enroll every catalog
record automatically.

## 3. Required batch workflow

For each supplied ID, independently verify catalog membership, approved
reference and checksum, Character Brief, Source Register, production
eligibility, output paths, existing files, rig type, and verified animation
package. Keep ineligible characters out of the authorized set and report why.

Before any paid work, produce one batch manifest and one cost report covering
all included IDs, exact operations, current verified prices, uncertainties,
maximum credit budget, retry exposure, and expected remaining balance. Wait
for one explicit batch authorization tied to that manifest and exact ID list.
Never infer approval from the previous A01 approval.

Process each authorized character in order. Persist its stage, task IDs,
outputs, costs, and QC result before moving to the next. A confirmed character
failure is isolated and recorded; an uncertain paid-task state pauses the
entire batch. Never retry a paid operation automatically. Never continue if
the approved budget may be exceeded.

Per character, retain immutable source files and version every generated,
rigged, animated, corrected, and approved output. Run technical QC and
evidence-based visual review. Only user-approved, QC-passed characters may
enter the Completed Queue.

## 4. Approval and execution gates

- The user's exact Character ID list defines scope; queue membership alone does
  not.
- The batch estimate must be complete before approval. Unknown costs block
  approval, not silently default to zero.
- One explicit approval covers only the exact manifest hash, IDs, operations,
  and maximum credits in that batch.
- A new paid operation, possible budget overrun, ambiguous task state, or
  changed manifest requires a stop and renewed user direction.
- No automatic paid retry, credit purchase, subscription change, or next-batch
  launch is permitted.
- The user retains final visual and acceptance authority.

## 5. Controller readiness and current batch gate

The generalized controller is `scripts/batch-production.mjs`; the existing
`scripts/3d-production.mjs` remains A01-specific. The batch controller supports
local preflight and estimates, operation-specific pricing, manifest-bound
approval, sequential checkpointed execution/resume, Blender 3.6 QC, and a
separately gated Git/LFS delivery flow. Its 36 tests use only a fake runner.

The current 16-ID preflight is **blocked: 0 of 16 are production-ready**. It
found 14 approved references with matching checksums and 14 active queue
entries, but every profile still lacks verified rig/action configuration;
seven entries have incomplete source-register coverage, and two IDs are
blocked by catalog/queue/reference issues. The estimate is `UNKNOWN` for all
16, with a null total. No balance evidence or production/delivery approval
exists. Do not run paid work until each blocker is resolved and a new complete
estimate, fresh balance record, and exact approvals are reviewed.

The Blender 3.6.23 QC script was smoke-tested against a disposable animated
GLB: it mapped one imported clip, sampled seven frames, rendered eight
screenshots, and emitted contact-sheet, overview, and report files. No real
character GLB was processed by the batch QC controller.

## 6. A01 benchmark and current state

`EGY_1990_2011_INFANTRY_SOLDIER_A01` is a completed Meshy-stage benchmark, not a
completed character. Its ten clips were found and structurally evaluated in
Blender 3.6.23. The latest status is
`ANIMATION_QC_NEEDS_VISUAL_REVIEW`: one clip passed without metric flags, nine
need visual review, and no hard structural failures were reported. Automated
edge-length flags are heuristics, not confirmed clothing defects. Clothing
fit, clipping, equipment attachment, and rifle/action alignment remain
unverified. Do not move A01 to the Completed Queue.

The earlier 51-credit approval and A01 outputs do not authorize any future
work. The reported 30-credit manual result remains a character/workflow
calibration example, not a universal price.

## 7. Runtime and delivery readiness

- Node.js `v26.15.0`, npm `10.8.2`; use `npm.cmd` in PowerShell.
- Meshy CLI `1.2.0`; `meshy.cmd doctor` passes local readiness checks. The
  doctor reports stored OAuth credentials but skips live OAuth/API checks;
  this update did not query the balance.
- Blender `3.6.23` is installed and is the supported automated QC runtime.
- No Git fetch, commit, push, or remote synchronization was performed for this
  implementation. The worktree contains the controller changes and generated
  local preflight artifacts.
- Git LFS `3.0.1` is installed. LFS tracking is configured for new binary
  assets by `.gitattributes`; existing objects are not retroactively migrated.
- No commit, push, or remote synchronization was performed.

## 8. Next action

Resolve source-register, queue/reference, and per-character rig/action
configuration blockers for the recorded batch. Re-run preflight and produce
complete verified costs before any live balance check or approval request.
Do not treat this plan, the fake-runner tests, or any previous A01 approval as
production authorization. Do not start production or Git delivery until their
separate gates pass.
