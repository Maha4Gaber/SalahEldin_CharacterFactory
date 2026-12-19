# SALAH EL-DIN: THE UNTOLD GENERATION

## Project Plan v3.0

**Status:** Active  
**Active phase:** PHASE 5 — 3D CHARACTER PRODUCTION  
**Reference-image production:** PAUSED — RESUMABLE AT ANY TIME  
**Effective date:** 2026-12-19

## 1. Phase transition

The user has paused reference-image production and selected the currently approved reference collection for 3D production. The pause is not cancellation: unapproved, unfinished, deferred, and unselected catalog records remain intact. Do not generate reference images unless the user explicitly resumes that phase.

The Master Character Catalog remains the source of truth. Do not delete, rename, or overwrite character records, approved references, briefs, source registers, checksums, prior versions, or historical files.

## 2. Workspace audit baseline

| Measure | Audited status |
| --- | ---: |
| Master Catalog records | 139 |
| Characters with approved reference images | 42 |
| Approved reference files present and SHA-256 verified | 42 / 42 |
| Eligible and selected for 3D production | 42 |
| Reference production paused | 97 (64 active + 33 deferred) |
| Existing GLB files in the workspace | 3 |
| Required animation preset/library files found | 0 |
| Meshy CLI | Not installed / not on PATH |
| Meshy API-key environment variable | Not set |
| Meshy stored-account authentication | Not verified; CLI unavailable |
| Paid Meshy tasks launched for this update | 0 |

Audit details and evidence are recorded in `Reference_Production_Status.md`, `Meshy_Integration_Status.md`, and `Character_3D_Production_Log.md`.

## 3. Independent production queues

The following v3 files are the operational queues:

1. **Master Catalog:** `Character_Master_List.json` — all 139 potential characters.
2. **Reference Approved:** `Character_Reference_Completed_Queue.json` — 42 characters with approved references.
3. **Reference Production Paused:** 97 remaining characters; 64 were in the active reference queue and 33 in the deferred reference queue when paused. Existing reference queues remain unchanged.
4. **3D Active:** `Character_3D_Active_Queue.json` — only the 42 approved-reference characters selected by the user. A01 is the first test; all others wait for the test to pass and the user's per-character approval workflow.
5. **3D Deferred:** `Character_3D_Deferred_Queue.json` — currently empty. Reference-deferred characters are not automatically 3D-deferred or 3D-active.
6. **3D Completed:** `Character_3D_Completed_Queue.json` — currently empty; a reference approval or generated model alone is not 3D completion.

The older `Character_3D_Production_Queue.json` is retained as a pre-v3 historical snapshot. Do not use its former LOCKED state as the active phase status.

## 4. First-character test

**Candidate:** `EGY_1990_2011_INFANTRY_SOLDIER_A01`
**Approved reference:** `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Reference/EGY_1990_2011_INFANTRY_SOLDIER_A01_REFERENCE_v001.png`
**Target:** `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Generation/EGY_1990_2011_INFANTRY_SOLDIER_A01_GENERATION_v001.glb`

The current Meshy documentation recommends `meshy-t2.5` geometry plus `meshy-n1` texturing for a game character to rig and animate. The estimated Image-to-3D cost is 15 credits; rigging is 5 credits and includes walking/running clips; each additional selected library animation is 3 credits. These are current published estimates, not an account balance or authorization to spend.

For `EGY_1990_2011_INFANTRY_SOLDIER_A01`, the live biped library provides a 10-action package using IDs `0,30,559,14,509,404,524,585,170,178`. Published standalone line-item totals are 50 credits for generation+rigging+10 animations, or 51 credits with Rigging Check. The user separately reported a manual complete-workflow total of 30 credits. The 30-credit result is character-specific calibration evidence only; task/transaction records are unavailable, so it does not replace published standalone prices or create approval.

The candidate preparation is in its existing Generation checklist. No generation, rigging, animation, or other paid task may be submitted until the user explicitly approves the first paid generation. Do not begin batch production until this test completes technical checks and is approved by the user.

## 5. Production workflow and gates

For each active character:

1. Read the approved reference, Character Brief, and source register; preserve historical uncertainty.
2. Prepare Image-to-3D options using current official Meshy CLI/API v2 documentation.
3. Confirm the current geometry, texture, format, rig, and animation options and estimate credits.
4. Present the first paid task settings and estimate; wait for explicit user approval.
5. Submit and monitor the task only after approval. Record task ID, settings, model version, and costs.
6. Download the GLB to a new versioned path. Never overwrite an existing asset.
7. Check integrity, geometry, scale, textures, topology, and visual fidelity; retain the original.
8. Check rig eligibility. Get approval before any separately chargeable rigging task.
9. Inspect skeleton and weights. Assign only verified animations compatible with `rig_type`; get approval before paid animation tasks.
10. Download and inspect animated output, skeleton, clips, and visual quality.
11. Present the result and QC report to the user. Record approval or requested corrections.
12. Advance only according to the user's approval workflow.

Never automatically retry or submit another paid task after failure, timeout, or uncertain task status. First reconcile the task's state; ask the user before any retry or additional paid operation.

## 6. Meshy and animation requirements

- Use the official Meshy CLI and API v2. Installing the web app does not connect the CLI or Copilot.
- Check CLI installation separately from authentication. The supported browser device-code login does not require the user's password; never request it.
- The Meshy CLI `1.2.0` is installed and `meshy doctor` passes locally. OAuth authentication is valid and the live balance is 1,455 credits.
- The four named animation catalog/preset files were not present at audit. Live biped action IDs were queried and the 1990–2011 package uses actions 0, 30, 559, 14, 509, 404, 524, 585, 170, and 178.
- The standalone published line-item estimate is 51 credits with a Rigging Check: 15 generation + 5 rigging + 30 animations + 1 check. A user-reported manual 30-credit complete workflow for this character is retained only as a character-specific calibration sample, pending task/transaction reconciliation; it is not a universal price or automatic approval.
- Match animation `rig_type` to the character rig. Each `action_ids` request is limited to 10 distinct IDs; split larger sets into separate, approved tasks and estimate their combined cost.
- Use humanoid/biped or quadruped rigs as appropriate; verify eligibility rather than assuming it.

## 7. Asset/version rules

Preserve the established folder structure and use stable character IDs. For A01, the first GLB target is exactly:

`characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Generation/EGY_1990_2011_INFANTRY_SOLDIER_A01_GENERATION_v001.glb`

Use the corresponding `<CHARACTER_ID>_GENERATION_vNNN.glb` convention for other originals. Keep original, rigged, animated, clips/combined animation, task metadata, QC reports, and final-approved deliverables as separate versioned files. Check the target path before saving; increment the version instead of replacing any existing file.

Use stable role suffixes for additional deliverables, for example `<CHARACTER_ID>_RIGGED_v001.glb`, `<CHARACTER_ID>_ANIMATED_v001.glb`, `<CHARACTER_ID>_ANIMATION_CLIPS_v001.glb`, and `<CHARACTER_ID>_FINAL_APPROVED_v001.glb`. Keep task metadata and QC reports under the character's `Reports/` folder, also versioned. These are naming conventions, not permission to create or overwrite an asset.

## 8. Documentation and historical plans

`Production_Progress.md`, the three v3 3D queue files, `Reference_Production_Status.md`, `Meshy_Integration_Status.md`, and `Character_3D_Production_Log.md` track this phase. The user guide is updated for the gated workflow.

The previous plan and pre-v3 3D queue have been copied to `archive/Project_Plan_v2_ARCHIVE.md` and `archive/Character_3D_Production_Queue_PRE_V3.json`. Original files and prior approved assets are retained.
