# Autonomous Batch 3D Production Workflow

**Version:** 4.0  
**Current state:** Design documented; paid batch execution blocked pending
controller generalization and tests.

## Batch lifecycle

1. Accept only the exact Character IDs supplied by the user. Create a stable
   batch ID and immutable manifest; record each ID independently.
2. Run read-only preflight per ID. Verify approved reference and hash, brief,
   source register, queue eligibility, output paths, and no-overwrite rules.
   Record `ELIGIBLE`, `BLOCKED`, or `DEFERRED`; do not silently substitute.
3. Build a character-specific operation plan. Verify Meshy settings, current
   operation prices, rig type, verified action IDs, and action limits. Unknown
   prices or unsupported actions block that character's paid plan.
4. Produce a complete batch estimate and explicit exclusions. Include
   operation costs, confirmed versus uncertain amounts, current balance when
   checked, expected remainder, and retry exposure.
5. Stop for one explicit user approval bound to the exact batch manifest,
   character list, operation list, and maximum credit amount.
6. Execute one character at a time. Persist every task ID, status, cost, output
   version, and failure before starting another character.
7. Download to a new versioned path, validate GLB/rig/animation, run Blender
   3.6 QC, generate evidence, and present review results.
8. Continue after a confirmed isolated failure only when budget and task state
   remain certain. Pause the batch on uncertain paid-task state, possible
   budget overrun, or a request for a new paid operation.
9. Move only accepted, QC-passed characters to Completed. Never automatically
   start a subsequent batch.
10. Prepare Git/LFS changes and a delivery report. Push only when the separate
    batch authorization explicitly covers the exact delivery action.

## Resume behavior

Resume from the manifest and per-character status. Never infer task success
from a missing local file or repeat a submission when the remote task state is
uncertain. Reconcile remote task IDs first; stop for user direction if a task
cannot be reconciled without a new paid request.

## Current limitation

The existing controller's paid executor is A01-only. This workflow is not an
executable authorization and must not be used to launch a batch until a
generalized executor, explicit batch-approval binding, and fake-runner tests
are implemented.
