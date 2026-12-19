# 3D Production Controller

The existing A01 controller remains in `scripts/3d-production.mjs`. The
generalized batch controller is `scripts/batch-production.mjs`; it is
implemented and fake-tested, but the current 16-character batch is blocked by
its preflight and incomplete character configuration.

## Implemented and verified boundaries

- Existing controller tests and local preflight/estimate operations are
  non-billable.
- The controller does not install Meshy, create API keys, or intentionally
  display credentials.
- The A01 paid executor is hardcoded to
  `EGY_1990_2011_INFANTRY_SOLDIER_A01`, its 51-credit package, biped rig, and
  its ten-action package.
- The batch controller supports multi-ID costing, manifest-bound approval,
  sequential checkpointed execution/resume, independent failure handling,
  Blender 3.6 QC, and separately authorized Git/LFS delivery.
- Its 36 fake-runner tests and the existing 9 A01 tests pass. No real Meshy
  batch task or Git push has been run.
- Current preflight: 0/16 ready; 14 references have matching approved
  checksums, seven source-register gaps remain, all 16 profiles lack verified
  rig/action configuration, and the total estimate is unknown.
- Failed or uncertain Meshy tasks must never be automatically retried.
- Existing GLBs and approved references must never be overwritten.

## Readiness gate

Do not run `3d:produce` for arbitrary IDs. Do not run `batch:produce` for the
current manifest until all eligibility, source, configuration, and cost
blockers are resolved and the user explicitly authorizes the reviewed estimate.
See `BATCH_PRODUCTION_CONTROLLER.md`.

## Core data

- Master catalog: `00_Project_Control/Character_Master_List.json`
- Approved references: `00_Project_Control/Character_Reference_Completed_Queue.json`
- Active 3D queue: `00_Project_Control/Character_3D_Active_Queue.json`
- Deferred 3D queue: `00_Project_Control/Character_3D_Deferred_Queue.json`
- Completed 3D queue: `00_Project_Control/Character_3D_Completed_Queue.json`
- Batch manifest: `00_Project_Control/Character_3D_Batch_Manifest.json`
- Controller configuration: `project_config/3d-production.json`
- Batch preflight: `00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.md`
- Batch manifest: `00_Project_Control/Character_3D_Batch_Manifest.json`

Requests are stored under
`00_Project_Control/3D_Production_Requests/<REQUEST_ID>/`.
