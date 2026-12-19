# Batch Production Controller

## Readiness

**Status: BLOCKED — no general paid batch executor is implemented.**

The controller is `scripts/3d-production.mjs`. It has useful local preflight,
estimate, approval, status, validation, and report commands, but the paid
production path and package approval remain hardcoded to
`EGY_1990_2011_INFANTRY_SOLDIER_A01`, its 51-credit package, biped rigging, and
its ten-action package. Multi-ID estimation is partial; it does not calculate
a fully verified arbitrary-character batch.

Do not run `3d:produce` for other IDs or treat batch documentation as a
production-ready controller.

## Required implementation before paid batch work

1. Per-character profiles that require verified references, rig type,
   operations, and animation IDs; no inferred defaults.
2. Batch manifest creation with stable ID, immutable ordered IDs, configuration
   versions, and content hash.
3. Complete per-character and aggregate operation pricing. Separate confirmed,
   estimated, optional, and unknown charges; unknown required cost blocks
   authorization.
4. A batch-specific approval parser and persistent record tied to exact
   manifest hash, IDs, operations, and maximum credits.
5. A resumable sequential executor that checkpoints each task before
   continuing, isolates confirmed character failures, and pauses on uncertain
   task status or budget risk.
6. No-overwrite output versioning, task reconciliation, local metadata, and
   auditable progress.
7. Fake-runner tests for multi-character success, independent failure,
   uncertain task pause, approval mismatch, budget limit, and resume. Tests
   must not make Meshy API requests.
8. A dry-run acceptance review before any real batch authorization.

## Current non-billable verification

Use `npm.cmd run test:3d` for the controller's existing tests. The project
update must not install, authenticate, query balance, or launch Meshy tasks.
Current Meshy/Blender runtime observations are recorded in
`3D_AUTOMATION_SETUP.md`.
