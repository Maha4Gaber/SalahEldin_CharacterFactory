# SALAH EL-DIN: THE UNTOLD GENERATION

## Project Plan v4.0 — Autonomous Batch Production Preparation

**Status:** Active conditional production; authorized eligible subset is running
**Phase:** PHASE 5 — 3D CHARACTER PRODUCTION  
**Reference-image production:** PAUSED — RESUMABLE AT ANY TIME  
**Batch state:** `BATCH-20261219-001`; 14 Meshy workflows complete, awaiting visual review
**Paid work:** 483 credits spent under the 816-credit cap; authorization consumed; balance 921

## 1. Scope and authority

This version governs the exact 16-ID batch recorded in
`Character_3D_Batch_Manifest.json`. The user authorized autonomous execution
within an 816-credit ceiling, conditional on verified eligibility, costs, and
live balance. The controller preserves the exact manifest but estimates and
executes only individually eligible IDs; blocked IDs remain excluded.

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
package. Preserve the exact manifest; cost and execute only IDs that pass
preflight, and keep every other ID blocked with its reason recorded.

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
separately gated Git/LFS delivery flow. Its 40 tests use a fake runner; live
task reconciliation is separately recorded in the request checkpoint.

The current 16-ID preflight is **partial: 14 of 16 are eligible**. All 14
approved references have matching checksums; their briefs and source-register
coverage are present, and their biped profiles use verified Meshy library
actions. The two excluded IDs remain blocked: the ISR 1990–2011 candidate has
no approved reference or active/deferred queue entry, and the hijab variant is
not a Master Catalog ID and has no brief. Neither was substituted.

The verified published-standalone estimate for the 14 eligible IDs is **483
credits**: 14 Image-to-3D tasks, 14 Rigging Check tasks, 14 biped rigging tasks,
and 63 animation actions. One animation task per character stays below the
10-action limit. The pre-production live balance was **1,404 credits**; the
estimate expected 921 credits after production. The batch is authorized up to
**816 credits**, leaving 333 credits of unused ceiling above the estimate.

All 14 eligible Meshy workflows have completed for **483 credits**, matching
the published-price estimate and staying below the 816-credit cap. The
authorization is consumed. The original balance was 1,404 credits; the
post-production live balance is **921 credits**. The two blocked IDs remain
excluded.

Blender 3.6.23 QC is complete for all 14 animated outputs. The QC matched all
**63 expected action IDs** and sampled seven frames per action (441 action
samples). It produced 504 front/side screenshots, 63 per-action contact
sheets, and 14 overviews. All 63 action checks passed; no hard failures,
runtime errors, or geometry flags were recorded. Clothing appearance,
clipping, equipment semantics, and visual fidelity still require human review.
Every character remains `NEEDS_VISUAL_REVIEW`; none is accepted or completed.
The checkpoint contains task IDs, verified animation inputs, costs, QC
summaries, and per-character report paths. No further paid task is authorized
by the consumed approval.

The 30-credit A01 manual workflow remains a user-reported, character-specific
calibration with unavailable transaction details. It is not applied as a
generic discount. This batch submits separate API operations priced using the
published standalone API schedule; account-specific or bundled pricing was
not independently reconciled.

The Blender 3.6.23 QC script was smoke-tested against a disposable animated
GLB: it mapped one imported clip, sampled seven frames, rendered eight
screenshots, and emitted contact-sheet, overview, and report files. No real
character GLB has yet been processed by the batch QC controller.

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
- Meshy CLI `1.2.0`; a live official CLI balance GET succeeded at 1,404
  credits. No PowerShell execution-policy or authentication controls were
  bypassed.
- Blender `3.6.23` is installed and is the supported automated QC runtime.
- Git LFS `3.0.1` is installed. LFS tracking is configured for new binary
  assets by `.gitattributes`; existing objects are not retroactively migrated.
- Delivery was subsequently authorized by the user. Commit
  `390fbb558cdb2e48cc66a7c53035d5168cfd7312` is preserved locally and contains
  the production outputs, reports, manifest, and updated documentation.
  Git LFS reported 546 objects uploaded, but the Git ref update ended with an
  unexpected sideband disconnect; remote `main` remains at
  `4fd3dba4c0426ec390a160c1daa7383512adc9cb`. Remote LFS read-back is
  unverified, so delivery is incomplete.

## 8. Next action

Review the 14 per-character QC reports/contact sheets and record human visual
review and any corrections. Do not alter the Master Catalog or substitute
assets. No further paid production is authorized without a new estimate and
explicit approval. Do not mark characters completed without visual review
and user acceptance. Retry Git/LFS delivery only with a normal fast-forward
push after diagnosing the stalled Git smart-HTTP transfer; verify the remote
branch and LFS objects before reporting delivery complete.
