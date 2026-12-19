# 3D Production Controller

The controller is implemented in `scripts/3d-production.mjs`. It provides
local preflight, estimates, approval records, status, validation, and reports.
The paid executor is A01-specific; the controller is not ready for an
autonomous multi-character batch.

## Implemented and verified boundaries

- Existing controller tests and local preflight/estimate operations are
  non-billable.
- The controller does not install Meshy, create API keys, or intentionally
  display credentials.
- The existing paid executor is hardcoded to
  `EGY_1990_2011_INFANTRY_SOLDIER_A01`, its 51-credit package, biped rig, and
  its ten-action package.
- Multi-ID estimation is partial and is not sufficient for a future batch
  budget approval.
- There is no tested batch-level authorization binding, resumable batch
  executor, independent failure handling, or general batch resume.
- Failed or uncertain Meshy tasks must never be automatically retried.
- Existing GLBs and approved references must never be overwritten.

## Readiness gate

Do not run `3d:produce` for arbitrary IDs. Before batch production, implement
and test per-character profiles, complete operation pricing, manifest-bound
batch approval, a sequential checkpointing executor, and uncertainty/budget
stop conditions. See `BATCH_PRODUCTION_CONTROLLER.md`.

## Core data

- Master catalog: `00_Project_Control/Character_Master_List.json`
- Approved references: `00_Project_Control/Character_Reference_Completed_Queue.json`
- Active 3D queue: `00_Project_Control/Character_3D_Active_Queue.json`
- Deferred 3D queue: `00_Project_Control/Character_3D_Deferred_Queue.json`
- Completed 3D queue: `00_Project_Control/Character_3D_Completed_Queue.json`
- Batch manifest: `00_Project_Control/Character_3D_Batch_Manifest.json`
- Controller configuration: `project_config/3d-production.json`

Requests are stored under
`00_Project_Control/3D_Production_Requests/<REQUEST_ID>/`.
