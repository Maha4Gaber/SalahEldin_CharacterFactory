# Batch Controller Implementation Report

**Date:** 2026-12-19  
**Batch:** `BATCH-20261219-001`  
**Result:** Controller implemented and fake-tested; current batch blocked by
preflight. No paid production or Git delivery was authorized or performed.

## Implementation

- Added `scripts/batch-production.mjs` for batch-bound preflight, cost
  calculation, exact-manifest authorization, sequential task checkpointing
  and resume, no-overwrite outputs, Blender QC, final acceptance, and separately
  gated Git/LFS delivery.
- Added `scripts/fake-meshy-runner.mjs` and
  `scripts/batch-production.test.mjs`. The suite covers multi-character runs,
  failure and uncertainty stops, resume, budgets, configuration changes,
  approval binding, QC/acceptance, and mocked delivery.
- Added `blender/scripts/batch_animation_qc.py` for Blender 3.6 animation
  mapping, sampled geometry checks, screenshots, contact sheets, overview,
  CSV, and Markdown evidence.
- Added batch commands to `package.json`; updated
  `project_config/3d-production.json` with the published standalone pricing
  snapshot and explicit `NEEDS_CONFIGURATION` profiles. No action IDs or rig
  types were inferred for the 16-character batch.
- Corrected source URL extraction for Markdown links containing balanced
  parentheses. Added a regression test.
- Git delivery now keeps approval and remote-verification records in targeted
  Git-ignored local paths. Post-push processing does not mutate the approved
  manifest or production authorization; a verified local report prevents
  duplicate delivery attempts.

## Validation

- `npm.cmd run test:batch`: **36 passed, 0 failed**.
- `npm.cmd run test:3d`: **9 passed, 0 failed**.
- JavaScript syntax, Python AST syntax, and JSON parsing checks passed.
- `git diff --check` passed. Git confirmed both local-only delivery record
  patterns are ignored.
- Blender `3.6.23` smoke test used a disposable animated GLB. The QC script
  mapped the imported `Idle_SmokeRig` clip, evaluated seven frames, rendered
  eight screenshots, and created a contact sheet, overview, and report. A
  second test with a missing action produced an explicit `FAIL` report without
  an exception. All temporary smoke-test files were removed.
- These fake-runner and Blender tests do **not** validate real Meshy CLI task
  compatibility, a live Meshy transaction, or a real Git push.

## Current 16-ID audit

The manifest contains the exact ordered IDs derived from
`characters/first.txt`; the male civilian reference override selects v002 and
preserves v001.

| # | Character ID | Preflight |
|---:|---|---|
| 1 | `EGY_1973_AIR_DEFENSE_CREW_A01` | `NEEDS_CONFIGURATION` |
| 2 | `EGY_1948_INFANTRY_NCO_A01` | `NEEDS_CONFIGURATION` |
| 3 | `EGY_1979_1989_INFANTRY_SOLDIER_A01` | `MISSING_SOURCE_REGISTER` |
| 4 | `EGY_1979_1989_FIELD_MEDIC_A01` | `NEEDS_CONFIGURATION` |
| 5 | `POL_EGY_1973_PATROL_OFFICER_A01` | `MISSING_SOURCE_REGISTER` |
| 6 | `GBR_1956_PARATROOPER_A01` | `NEEDS_CONFIGURATION` |
| 7 | `GBR_1956_INFANTRY_OFFICER_A01` | `NEEDS_CONFIGURATION` |
| 8 | `ISR_1948_INFANTRY_SOLDIER_A01` | `NEEDS_CONFIGURATION` |
| 9 | `ISR_1967_ARMORED_TANK_CREW_A01` | `NEEDS_CONFIGURATION` |
| 10 | `ISR_1973_SIGNAL_OPERATOR_A01` | `MISSING_SOURCE_REGISTER` |
| 11 | `ISR_1990_2011_INFANTRY_SOLDIER_A01` | `BLOCKED` |
| 12 | `CIV_EGY_1948_CHILD_A01` | `MISSING_SOURCE_REGISTER` |
| 13 | `CIV_EGY_1948_MALE_ADULT_A01` | `MISSING_SOURCE_REGISTER` |
| 14 | `CIV_EGY_1948_OLDER_ADULT_A01` | `MISSING_SOURCE_REGISTER` |
| 15 | `CIV_ISR_1967_FEMALE_ADULT_A01_HIJAB` | `BLOCKED` |
| 16 | `CIV_ISR_1967_OLDER_ADULT_A01` | `MISSING_SOURCE_REGISTER` |

Audit totals: Master Catalog **139**; supplied IDs **16**; approved references
with matching checksums **14**; active queue entries **14**; production-ready
**0**; missing source-register coverage **7**; existing GLBs within the 16
requested character folders **0**. Five previously recorded A01 GLBs elsewhere
in the workspace were left unchanged.

All 16 profiles still lack verified character-specific rig/action configuration.
The seven source-register gaps are:

- `EGY_1979_1989_INFANTRY_SOLDIER_A01`
- `POL_EGY_1973_PATROL_OFFICER_A01`
- `ISR_1973_SIGNAL_OPERATOR_A01`
- `CIV_EGY_1948_CHILD_A01`
- `CIV_EGY_1948_MALE_ADULT_A01`
- `CIV_EGY_1948_OLDER_ADULT_A01`
- `CIV_ISR_1967_OLDER_ADULT_A01`

`ISR_1990_2011_INFANTRY_SOLDIER_A01` is not active or deferred in the current
queue and has no approved reference. `CIV_ISR_1967_FEMALE_ADULT_A01_HIJAB` is
not a Master Catalog ID and has no brief. Neither was substituted or moved.

## Estimate and authorization state

Non-billable estimate request:
`BATCH-20261219-001-59addde371`.

- Every character has an unknown cost; no verified operations are configured.
- Aggregate estimate: `null` (unknown), not zero.
- Estimate blockers: `UNKNOWN_OR_UNVERIFIED_REQUIRED_COST`,
  `PREFLIGHT_BLOCKED`, and `LIVE_MESHY_BALANCE_NOT_CHECKED`.
- Manifest status: `PREFLIGHT_BLOCKED`.
- Production approval, live balance evidence, GitHub delivery approval, and
  final acceptance: none.

No Meshy authentication flow, live balance query, API/CLI task, image-to-3D,
rigging, animation, credit purchase, subscription change, Git fetch, commit,
push, or remote verification was performed.

## Next required work

1. Register and validate the seven missing source entries.
2. Resolve catalog, queue, and reference eligibility for the two blocked IDs
   without substituting a character.
3. Configure and verify the required rig type, Meshy settings, and compatible
   action IDs for each eligible character.
4. Re-run preflight and produce a complete estimate. Only then, if requested,
   perform a live balance check and seek separate explicit production approval.
