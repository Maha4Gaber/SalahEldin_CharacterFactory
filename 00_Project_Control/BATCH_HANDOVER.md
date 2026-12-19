# Batch Production Handover

## Current state

- Project phase: PHASE 5 — 3D CHARACTER PRODUCTION.
- Reference production: PAUSED and resumable.
- Active manifest: `BATCH-20261219-001`, containing the exact 16 IDs sourced
  from `characters/first.txt`.
- Batch status: `PREFLIGHT_BLOCKED`; no production or delivery authorization
  exists.
- A01 is not complete; its animation QC needs visual review.
- The generalized controller is implemented and fake-tested, but the batch
  remains blocked: 0/16 production-ready, unknown total cost, and no live
  balance evidence.

## Before the next batch

1. Preserve the Master Catalog and all approved assets.
2. Resolve seven source-register gaps, all per-character rig/action
   configuration, and catalog/queue/reference blockers.
3. Re-run local preflight and produce a complete verified estimate.
4. Only after the user reviews the estimate, separately check live balance and
   obtain explicit production authorization.
5. Require a distinct plan-hash approval for any Git/LFS delivery.
6. Do not launch paid work or push to GitHub while blockers remain.

## Files to consult

- `Project_Plan_v4.md`
- `AUTONOMOUS_BATCH_PRODUCTION_WORKFLOW.md`
- `BATCH_AUTHORIZATION_POLICY.md`
- `BATCH_PRODUCTION_CONTROLLER.md`
- `BATCH_RECOVERY_AND_RESUME.md`
- `BATCH_PRODUCTION_QC_CHECKLIST.md`
- `Character_3D_Batch_Manifest.json`
