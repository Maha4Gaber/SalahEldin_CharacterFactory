# Batch Production Controller

## Readiness

**Controller: implemented and fake-tested. Current batch: blocked.**

The generalized controller is `scripts/batch-production.mjs`; it is separate
from the A01-specific `scripts/3d-production.mjs`. It supports read-only
preflight and costing, exact manifest-bound approval, sequential resumable
execution, non-overwriting versioned outputs, Blender 3.6 QC, final acceptance,
and separately authorized Git/LFS delivery.

The current 16-character manifest is not production-ready: the latest
preflight has 0 ready characters, all 16 profiles lack verified rig/action
configuration, seven source-register gaps remain, and two IDs fail
catalog/queue/reference checks. The non-billable estimate is unknown for every
character and has no total. No live balance, paid task, batch authorization, or
GitHub delivery authorization has been recorded.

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
for the existing A01 controller suite. Current results: 36/36 and 9/9 passed.
Blender 3.6.23 was smoke-tested with a disposable animated GLB. These checks do
not verify real Meshy CLI task compatibility or authorize paid work.

`npm.cmd run batch:preflight` and `npm.cmd run batch:estimate` are local
operations. Do not run `batch:balance`, `batch:authorize`, or `batch:produce`
until the blockers are resolved and the user explicitly approves the reviewed
estimate. Git delivery remains separately gated.
