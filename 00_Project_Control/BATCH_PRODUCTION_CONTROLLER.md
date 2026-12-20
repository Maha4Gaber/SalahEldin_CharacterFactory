# Batch Production Controller

## Readiness

**Controller: implemented; 42 fake-runner tests pass. Current batch: all 14
authorized Meshy workflows complete; awaiting human visual review.**

The generalized controller is `scripts/batch-production.mjs`; it is separate
from the A01-specific `scripts/3d-production.mjs`. It supports read-only
preflight and costing, exact manifest-bound approval, sequential resumable
execution, non-overwriting versioned outputs, Blender 3.6 QC, final acceptance,
and separately authorized Git/LFS delivery.

The immutable 16-ID manifest has a partial preflight: 14 eligible IDs and two
blocked IDs. All authorized workflows used 483 of the 816-credit cap; the
authorization is consumed. Live balance is 921. Blender 3.6 QC matched 63/63
actions and reported no automated errors or geometry flags. All 14 characters
remain `NEEDS_VISUAL_REVIEW`; delivery remains separately gated and
unauthorized.

## Implemented safeguards

- Per-character catalog, reference checksum, brief, source-register, queue,
  configuration, and existing-output checks; no automatic substitutions.
- Separately categorized operation pricing and unknown-cost authorization
  blocking.
- Approval bound to the exact ordered IDs, configuration/preflight
  fingerprints, requested operations, and maximum credits.
- Sequential checkpoints, task-ID-based resume, uncertainty/budget stops,
  and no automatic paid retries.
- Versioned output selection that refuses to overwrite existing GLBs.
- Blender 3.6 QC and evidence generation; final acceptance is never automatic.
- Git/LFS delivery requires a separate plan-hash approval. Remote verification
  is stored in ignored local-only state so delivery does not mutate files after
  the approved commit.

## Non-billable verification

Run `npm.cmd run test:batch` for fake-runner tests and `npm.cmd run test:3d`
for the existing A01 controller suite. Current results: 42/42 and 9/9 passed.
Blender 3.6.23 was smoke-tested with a disposable animated GLB. Live task
reconciliation also verified the CLI v2 response envelope and API animation
type `animate`; do not generalize this evidence beyond the recorded tasks.

`npm.cmd run batch:status -- --batch-id BATCH-20261219-001` is read-only.
Blender QC requires verified animation task action IDs; it refuses missing or
mismatched mappings and can be rerun after `NEEDS_VISUAL_REVIEW` without paid
operations. The 816-credit authorization is consumed. Do not run
`batch:resume` for additional paid work without new explicit authorization.
Git delivery remains separately gated.
