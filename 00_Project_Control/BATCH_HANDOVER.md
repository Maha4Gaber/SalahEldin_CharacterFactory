# Batch Production Handover

## Current state

- Project phase: PHASE 5 — 3D CHARACTER PRODUCTION.
- Reference production: PAUSED and resumable.
- No active batch or authorization exists.
- Wait for the user's exact Character ID list.
- A01 is not complete; its animation QC needs visual review.
- Batch paid execution is blocked because `scripts/3d-production.mjs` is
  A01-specific and lacks a tested batch executor.

## Before the next batch

1. Preserve the Master Catalog and all approved assets.
2. Generalize and test the controller without Meshy API calls.
3. Receive the exact Character ID list; do not infer IDs from queue membership.
4. Perform per-character preflight and show a complete estimate.
5. Obtain explicit batch authorization only after the user reviews the estimate.
6. Do not launch paid work or push to GitHub during planning.

## Files to consult

- `Project_Plan_v4.md`
- `AUTONOMOUS_BATCH_PRODUCTION_WORKFLOW.md`
- `BATCH_AUTHORIZATION_POLICY.md`
- `BATCH_PRODUCTION_CONTROLLER.md`
- `BATCH_RECOVERY_AND_RESUME.md`
- `BATCH_PRODUCTION_QC_CHECKLIST.md`
- `Character_3D_Batch_Manifest.json`
