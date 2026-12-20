# Production Progress

## Latest authorized batch execution and QC update (2026-12-19)

- Batch `BATCH-20261219-001`: exact 16-ID manifest unchanged; 14 eligible and
  two blocked/excluded. Estimate 483 credits; actual spend 483; authorization
  ceiling 816, now consumed. No character substitution.
- Live balance: 1,404 before production and 921 after production. No purchase
  or subscription change.
- All 14 eligible characters completed Image-to-3D, rigging check, rigging,
  and their configured animation packages. All 56 paid task IDs and 14
  animation input action lists are recorded in the request checkpoint. The two
  accepted tasks whose CLI responses were not initially parsed were recovered
  from the local operation journal and remote task API; neither was
  resubmitted.
- All 14 outputs passed structural GLB validation. Blender `3.6.23` QC matched
  63/63 expected action IDs and tested seven frames per action (441 action
  samples). All actions passed automated frame checks; there were no hard
  failures, exceptions, or geometry flags.
- Evidence generated: 63 contact sheets, 14 overviews, and 504 PNG
  screenshots (front at all seven sampled frames, plus a side view at the
  midpoint). All 14 characters remain `NEEDS_VISUAL_REVIEW`; automated checks
  do not prove clothing appearance, absence of clipping, equipment semantics,
  or final visual fidelity.
- Corrected QC handoff to require verified task action IDs and match the full
  package before running; a zero-action package now fails instead of producing
  a success-shaped automated result. QC may be rerun after visual-review
  status without creating any paid tasks.
- Batch tests: 42/42 passed; A01 regression tests: 9/9 passed. The first
  character's earlier empty-action QC report remains preserved in the initial
  report directory; the corrected report is the checkpoint's `_attempt_01`
  path.
- No paid task was retried. The blocked IDs remain excluded. No reference,
  catalog, or pre-existing A01 GLB was changed.

## Delivery update (2026-12-20)

- The user authorized delivery of the completed batch. Local commit
  `390fbb558cdb2e48cc66a7c53035d5168cfd7312` contains the production outputs,
  reports, manifest, and documentation; the worktree is clean.
- The normal push uploaded 546 Git LFS objects (824 MB), then stalled during
  the Git ref update and ended with `send-pack: unexpected disconnect while
  reading sideband packet`. Repeated remote checks show `origin/main` remains
  at `4fd3dba4c0426ec390a160c1daa7383512adc9cb`.
- Local `git lfs fsck --objects HEAD` passes, and all 546 delivered GLB/PNG
  files match their committed LFS pointer hashes. Remote LFS read-back and
  commit accessibility are not verified; delivery remains incomplete.
- The two excluded IDs remain blocked. All 14 eligible characters remain
  `NEEDS_VISUAL_REVIEW`; no production asset was changed or removed.

The earlier sections below are historical snapshots; the task checkpoint at
`00_Project_Control/3D_Batch_Requests/BATCH-20261219-001/` is authoritative
for task IDs and report paths.

## Historical — Project Plan v4.0 batch production preparation (2026-12-19)

- Phase: `PHASE 5 — 3D CHARACTER PRODUCTION`; reference production remains
  `PAUSED — RESUMABLE AT ANY TIME`.
- Audit totals: Master Catalog 139; approved-reference queue 42; active 3D
  queue 42; 97 catalog records without approved references; 3D deferred 0;
  3D completed 0.
- Five GLBs exist in the workspace, all under A01: one each in Generation,
  Rigging, and Animation, plus two Approved versions. No production files were
  modified.
- None of the five requested project-wide animation catalog/preset files is
  present in `00_Project_Control`; A01's imported clips and per-character
  records remain separate.
- Meshy CLI `1.2.0`; `meshy.cmd doctor` passed local checks. The doctor skipped
  live OAuth/API checks, and no balance was queried. Node `v26.15.0`, npm
  `10.8.2`, Blender `3.6.23`, Git LFS `3.0.1`.
- The existing paid executor in `scripts/3d-production.mjs` is A01-only.
  Multi-ID estimation is partial; a general batch approval/executor and
  resumable fake-runner tests are not implemented. Batch paid work is blocked.
- Batch manifest state: `WAITING_FOR_CHARACTER_ID_LIST`; no active batch,
  payment approval, or GitHub push.
- Repository audit: clean worktree on `main`; no fetch was performed, so the
  remote's current state is unverified. `.gitattributes` now declares LFS for
  future binary assets; existing files/history were not migrated.
- A01 remains `ANIMATION_QC_NEEDS_VISUAL_REVIEW` and is not in Completed.
- No Meshy task, credit expenditure, balance query, purchase, subscription
  change, commit, or push was performed during this plan update.

## A01 animation QC — needs visual review (2026-12-19)

- Primary QC target: `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Approved/EGY_1990_2011_INFANTRY_SOLDIER_A01_FINAL_v002.glb`; inspected with Blender 3.6.23.
- All 10 expected animation actions were mapped to the Meshy animation task's action IDs and found in the imported GLB. Seven percentage-based frames were evaluated per clip.
- Automated result: 1 clip passed without metric flags, 9 clips need visual review, 0 clips failed hard structural checks. One armature with 65 bones and a single root; the imported character mesh is bound to the rig. No non-finite evaluated vertices or render errors.
- Edge-length ratio checks flag potential deformation for review; these are heuristic indicators, not confirmed clothing defects. Visual clothing fit, clipping, equipment attachment, and rifle/action alignment remain unverified. No production asset was changed, and A01 remains outside the Completed Queue.
- Generated 80 front/side frame screenshots, 10 per-animation contact sheets, and a combined overview with Blender Workbench.
- Detailed report: `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Reports/A01_ANIMATION_QC/A01_ANIMATION_QC_REPORT.md`; structured results, inventory, defect log, and reusable Blender script are in the same QC directory.

## 51-credit production package completed through Meshy stages — 2026-12-19

- User approved exact package `51 CREDITS FOR EGY_1990_2011_INFANTRY_SOLDIER_A01`.
- Meshy task history confirms: Image-to-3D 15 credits; Rigging Check 1 credit; Biped rigging 5 credits; 10-action animation 30 credits.
- Live balance after completion: 1,404 credits.
- Generated source GLB: `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Generation/EGY_1990_2011_INFANTRY_SOLDIER_A01_GENERATION_v001.glb`
- Rigged GLB: `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Rigging/EGY_1990_2011_INFANTRY_SOLDIER_A01_RIGGED_v001.glb`
- Animated GLB: `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Animation/EGY_1990_2011_INFANTRY_SOLDIER_A01_ANIMATED_v001.glb`
- Blender 5.3.1 reimport and re-export completed structurally. Blender QA report: `reports/EGY_1990_2011_INFANTRY_SOLDIER_A01_BLENDER_QA_REPORT_v001.md`.
- Blender's automated checks found finite bounds, no degenerate polygons, no non-finite vertices, 1 armature, 65 joints, 10 imported clips, and a clean reimport.
- Visual deformation review is still required. The character remains `AWAITING_FINAL_USER_QC`, not completed.

## Official phase update — 2026-12-19

- **Meshy integration:** CLI `1.2.0` installed, `meshy doctor` passes, OAuth authentication is valid, live balance is 1,455 credits.
- **First test candidate changed by the user:** `EGY_1990_2011_INFANTRY_SOLDIER_A01` is now `first_test_candidate: true`; `EGY_1948_INFANTRY_SOLDIER_A01` is retained in the queue but no longer marked as first test.
- **A01 verification:** catalog record, approved reference, SHA-256, brief, source register, and available output path pass.
- **Cost verification:** T2.5/N1 Image-to-3D 15; rigging check 1; biped rigging 5; verified biped package of action IDs 0/30/14 costs 9. Core package 29; including rigging check 30. Remaining balance 1,426 core / 1,425 with check.
- **10-action review:** live biped action IDs 0, 30, 559, 14, 509, 404, 524, 585, 170, and 178 are verified. Published standalone line-item total is 51 credits with rigging check or 50 without; the user-reported manual complete-workflow result is 30 credits but task/transaction evidence is unavailable.
- **Animation package:** `Idle (0)`, `Casual Walk (30)`, `Run 2 (14)`, all live-catalog biped actions; no weapon-specific animation was assigned because the reference and brief omit a weapon.
- **Paid status:** no generation, rigging, animation, approval, or credit purchase was launched.

- **Active phase:** PHASE 5 — 3D CHARACTER PRODUCTION.
- **Reference-image production:** PAUSED — RESUMABLE AT ANY TIME. No more reference images without explicit user resumption.
- **Audit:** Master Catalog 139; approved references 42; approved-reference files present and checksums verified 42/42; 3D-active selection 42; paused reference work 97 (64 active + 33 deferred); existing GLBs 3; requested animation preset/catalog files 0.
- **Meshy:** CLI not installed/on PATH. Authentication was not verified. No paid task was launched and no credits were used for this update.
- **First test:** `EGY_1948_INFANTRY_SOLDIER_A01`, prepared in its Generation checklist. Await explicit approval before paid Image-to-3D generation. No batch production before the first test passes and is approved.
- **Current queue files:** `Character_3D_Active_Queue.json`, `Character_3D_Deferred_Queue.json`, and `Character_3D_Completed_Queue.json`. The pre-v3 3D queue is preserved as a historical snapshot.
- **Archives:** Previous v2 plan and pre-v3 3D queue copied into `archive/` without removing the originals.

The historical progress entries below are preserved snapshots and may describe
earlier phase gates; this v4 update is authoritative for the current workflow.

## Device handoff update — 2026-12-19

The user selected SKIP for all four 1956, all four 1967, and all four 1973 Egyptian background-civilian candidates before research. All twelve are recorded as DEFERRED at `NOT_STARTED` and remain in the selected reference scope. The user also selected SKIP for `CIV_EGY_1973_TRANSPORT_WORKER_A01`, `CIV_EGY_1979_1989_MARKET_WORKER_A01`, and `CIV_EGY_1979_1989_TRANSPORT_WORKER_A01` before research; all are deferred without briefs, prompts, or images. The user selected START for `CIV_EGY_1973_MEDICAL_VOLUNTEER_A01`, approved its prompt, authorized a retry after attempt 001 failed, and approved v001 as-is. The approved PNG is saved in the project image folder and its SHA-256 is verified. REF-1973-005 provides broad medical-service context only; candidate-specific visual details remain unverified. The user approved `POL_EGY_1990_2011_PATROL_OFFICER_A01` v001 as-is; it is approved as a concept only, and the male-presenting output does not establish catalog-unknown gender or verified uniform details. `CIV_EGY_1990_2011_AMBULANCE_WORKER_A01` was skipped before research and deferred; no brief or image was created.

- Last completed and approved: `POL_EGY_1973_PATROL_OFFICER_A01`; its prompt and reference v001 were explicitly approved as-is.
- Last explicitly authorized prompt: `POL_EGY_1973_PATROL_OFFICER_A01` prompt, explicitly approved unchanged before generation and archived in `DEVICE_HANDOFF/PROMPT_ARCHIVE.md`.
- Counts: 42 fully completed references, 64 active candidates, 33 deferred candidates, 2 images pending review, 50 reference PNGs in the repository, and 1 failed generation attempt. Hijab v002 remains approved for the deferred female candidate; Variant B is deferred.
- Current prompt/image gate: `POL_EGY_1990_2011_PATROL_OFFICER_A01` prompt and v001 were explicitly approved as-is and recorded as REFERENCE_APPROVED. `CIV_EGY_1990_2011_AMBULANCE_WORKER_A01` was skipped before research and deferred. The next candidate, `CIV_EGY_1990_2011_FIREFIGHTER_A01`, awaits individual START before research. The skipped candidates remain deferred, the female 1967 candidate remains deferred at Variant B, and the 3D/Meshy queue remains LOCKED.
- Latest generated and approved image: `characters/egyptian/POL_EGY_1990_2011_PATROL_OFFICER_A01/Reference/POL_EGY_1990_2011_PATROL_OFFICER_A01_REFERENCE_v001.png`, 1024x1536, SHA-256 `5ac3f7de1387b4a9ec38347ebd9bed515cdf51f00291b4bd857fe5f0bf1fcdf1`; explicitly approved as-is as a concept only.
- Git was fetched and confirmed up to date with `origin/main` before this update. These record changes are currently local and unsynchronized.
- `CIV_ISR_1967_FEMALE_ADULT_A01` is deferred at Variant B with approved hijab v002 preserved. `CIV_ISR_1967_CHILD_A01`, `CIV_ISR_1973_MALE_ADULT_A01`, `CIV_ISR_1973_FEMALE_ADULT_A01`, `CIV_ISR_1973_OLDER_ADULT_A01`, `CIV_ISR_1973_CHILD_A01`, `CIV_GBR_1956_MALE_ADULT_A01`, `CIV_GBR_1956_FEMALE_ADULT_A01`, `POL_EGY_1956_PATROL_OFFICER_A01`, and `CIV_EGY_1990_2011_AMBULANCE_WORKER_A01` are deferred before research. `POL_EGY_1990_2011_PATROL_OFFICER_A01` is reference-approved; the next active candidate is `CIV_EGY_1990_2011_FIREFIGHTER_A01`, awaiting START. 3D/Meshy remains LOCKED.
- The Excel catalog was opened for inspection but is read-only because the organization requires a sensitivity label before editing. It was not changed; no label was applied and no copy was created. The JSON and Markdown catalog entries were updated.

## Device 2 update — 2026-12-18

`CIV_EGY_1948_CHILD_A01` was started, its newly prepared prompt was approved, and reference v001 was generated and explicitly approved. The brief and generation log record the image path, hash, output dimensions and available tool settings. The next candidate is `CIV_EGY_1956_MALE_ADULT_A01`, subject to individual START. 3D remains locked. The earlier progress below is preserved as a historical snapshot.

**Updated:** 2026-12-17  
**Phase:** Continuous reference-image production  
**Gate:** Next Egyptian civilian candidate awaits individual START; 3D LOCKED until the complete reference scope and renewed explicit user authorization

- Phase 0 review documents are in `Project_Control_00/`.
- Phase 1 candidate inventory and matrices are in `00_Project_Control/`.
- Inventory status: APPROVED by user for Phase 1.
- `EGY_1948_INFANTRY_SOLDIER_A01` is REFERENCE_APPROVED and recorded in the Reference Completed Queue.
- `EGY_1948_INFANTRY_NCO_A01` research and confidence-labeled concept proposal are prepared; the user approved its prompt and authorized image generation. v001 was returned for a direct front-facing view and preserved. The revised v002 image is explicitly user-approved and recorded in the Reference Completed Queue.
- Phase 3 reference image was approved by the user and saved as `EGY_1948_INFANTRY_SOLDIER_A01_REFERENCE_v001.png` under the character's `Reference/` folder.
- Existing legacy reference/GLB files and the YAML draft (which says `Not Approved`) were left unchanged and were not treated as approved outputs.
- The full catalog is selected for one continuous reference-production scope: 139 selected, 34 approved, 105 remaining, including 7 deferred.
- `Character_Reference_Completion_Report.md` describes an earlier, smaller completed batch; it is not completion of the current expanded scope.
- Candidate records: 139 (not the final game character total).
- NEEDS_RESEARCH: 133; fictional UNVERIFIED: 6.
- Mission links pending: 139; confirmed: 0.
- IDs are unique, stable, and version-free in master records.
- Active queue: 98 candidates awaiting individual START. Reference Completed Queue contains thirty-four approved references. Deferred queue: seven candidates. General completed-production queue: empty.
- User decisions recorded: catalog approved; historical approximation policy updated; A01 and NCO references approved; 3D was authorized but is now locked again; all 139 catalog records selected for reference scope.
- NCO v002 approved reference: `characters/egyptian/EGY_1948_INFANTRY_NCO_A01/Reference/EGY_1948_INFANTRY_NCO_A01_REFERENCE_v002.png`; SHA-256 `50c609553ca0341c26055a3d6e4f81e93cbc182e44b2fd644055d7bca4043d7a`. v001 remains preserved as a returned revision.
- 3D Production Queue is LOCKED with both existing entries preserved. A01's previously approved Meshy prompt is preserved, but no Meshy, Blender, or other new 3D work may proceed until the full reference scope is complete and the user explicitly authorizes 3D again. Pre-existing legacy GLBs remain untouched.
- Officer candidate `EGY_1948_INFANTRY_OFFICER_A01`: v001 explicitly approved, SHA-256 `85e67178251e77ebc1803625a3db32c5b9e9e9c41d4aa06840dcc47a5dee7306`; apparent shoulder tabs were disclosed before approval and remain historically unverified.
- 1956 infantry candidate `EGY_1956_INFANTRY_SOLDIER_A01`: v001 explicitly approved, SHA-256 `23a3fb602690c47cd6ec0143d2f5ae6e12f3fb52843c2bab28a32256a22bfe43`.
- Armored crew candidate `EGY_1956_ARMORED_TANK_CREW_A01`: v001 explicitly approved, SHA-256 `204f875c632ebf9f48c32e4b464dee06fc6083d82466cc9a1d2d8d7caa05b1c2`; the appearance is an artistic interpretation, not a verified crew uniform.
- Artillery crew candidate `EGY_1956_ARTILLERY_CREW_A01`: v001 explicitly approved, SHA-256 `b709471739933574630b4cad599f949c535691c7dd837447e5c5ac703cb7790c`; the appearance is an artistic interpretation, not a verified crew uniform.
- Infantry candidate `EGY_1967_INFANTRY_SOLDIER_A01`: v001 explicitly approved, SHA-256 `d919fc54c373632a51e78f251e86f19bbce1aa5fd23c426e4249877a60ebc722`; the appearance is an artistic interpretation, not a verified 1967 uniform.
- Deferred candidate: `EGY_1967_INFANTRY_OFFICER_A01`; v001 preserved but not approved. SHA-256: `27329e3a5874ab01d92d0fcbcbacc6e6aa2f09f1addf847f0545640aa80031a5`. After RETURN, resume user image review.
- Armored crew candidate `EGY_1967_ARMORED_TANK_CREW_A01`: v001 explicitly approved, SHA-256 `d8027e0c11202cb5d9d8a6f5ad42b6fa71336ef8ef479d130502b93808fb2c58`; the appearance is an artistic interpretation, not a verified crew uniform.
- Deferred candidate: `EGY_1967_SIGNAL_OPERATOR_A01`; skipped before research, requires START after RETURN.
- Infantry candidate `EGY_1973_INFANTRY_SOLDIER_A01`: user requested arms slightly away from torso; v001 preserved and revised v002 explicitly approved. SHA-256: `41378a875e0c78b6aaf6106449b08ac8ba20630b24c2060c293cedc03f8526cf`.
- Infantry officer candidate `EGY_1973_INFANTRY_OFFICER_A01`: reference v001 explicitly approved; SHA-256 verified: `268ca820c2ec709b51fc229d8639e588eeadcccf8e2e0c989544b8adfaa18426`.
- Armored crew candidate `EGY_1973_ARMORED_TANK_CREW_A01`: reference v001 explicitly approved; SHA-256 verified: `bdacc88f9faf1a4ac11760168313c6210d758064a20d75b1146b673ab79514ed`.
- Artillery crew candidate `EGY_1973_ARTILLERY_CREW_A01`: user requested arms slightly away from torso; v001 preserved and revised v002 explicitly approved. SHA-256: `d443e58b47ed29f6353e97c7004526fa711ecebab63f35e15cb65ce9fdf24503`.
- Medical candidate `EGY_1973_FIELD_MEDIC_A01`: reference v001 explicitly approved; SHA-256 verified: `98f7b14301e7216e6ecc1b258074f6f52621d14105b741f0c50726c783f8bea4`.
- Signals candidate `EGY_1973_SIGNAL_OPERATOR_A01`: reference v001 explicitly approved; SHA-256 verified: `d1b1c0801792a1e34ca6633b0ae175bd65b3e38226152c9541a281444833a849`.
- Field engineer candidate `EGY_1973_FIELD_ENGINEER_A01`: reference v001 explicitly approved; SHA-256 verified: `7ff6001f1ae9b1be6142fb716f48174cc21f42edc1b67c25ee8bf25cf3755b44`.
- Air-defense crew candidate `EGY_1973_AIR_DEFENSE_CREW_A01`: reference v001 explicitly approved, SHA-256 `3c1e2586159b6c6a32a8b8bd83e2194237630f1400217afb6bb029fa1ce4fac7`. Helmet straps visible despite prompt; disclosed before approval.
- Deferred candidate: `EGY_1973_MILITARY_POLICE_A01`; research and unapproved prompt preserved. After RETURN, resume prompt approval; no image generated.
- Infantry candidate `EGY_1979_1989_INFANTRY_SOLDIER_A01`: reference v001 explicitly approved, SHA-256 `3752203a84f3f2e75681c73eda1585862e5c7f38fea4e2082a52e531f9f5de9f`. Possible shoulder tabs disclosed before approval.
- Medical candidate `EGY_1979_1989_FIELD_MEDIC_A01`: reference v001 explicitly approved, SHA-256 `48db0c978c349a3859b8f55adfd9c1054164d54676040a0bfde0a1d5b3276ff0`. Medical appearance and bag remain approximations.
- Infantry candidate `EGY_1990_2011_INFANTRY_SOLDIER_A01`: reference v001 explicitly approved, SHA-256 `6b6b27da273353237f593130d0100f478c31eb4eac8ff8c924f5eab8d099dbb3`. Infantry field appearance remains approximate.
- Medical candidate `EGY_1990_2011_FIELD_MEDIC_A01`: reference v001 explicitly approved, SHA-256 `890e152310471818e75d65125e1fbccf10b16d8021d8defa0e9a2d6b2360e3d4`. Source dates conflict; uniform and bag are approximations.
- Infantry candidate `ISR_1948_INFANTRY_SOLDIER_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `dc12f34e1ccfd080bca6568eebfbb5d1706ab60122952e7c4058c05fa2dae27b`. Apparent shoulder tabs and helmet chinstrap remain unverified.
- Infantry candidate `ISR_1956_INFANTRY_SOLDIER_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `a5348bda38b912f6c2f980ed8ccdf04bfad33c09fa118c9419435892ea0d00b5`. Helmet chinstrap and boot details remain unverified.
- Infantry candidate `ISR_1967_INFANTRY_SOLDIER_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `cff3f5585adcda387b2b3e2e728918eec1adc320d02c5f6bce53fbcd7cd05f6a`. Untucked shirt styling and other details remain unverified.
- Armored crew candidate `ISR_1967_ARMORED_TANK_CREW_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `9c355b3fefed92196b523778ed6f842e996ec8523cf4e72b9643b6933d61f1a3`. Headgear construction and colors remain unverified.
- Infantry candidate `ISR_1973_INFANTRY_SOLDIER_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `29affc2a47c89e7558be9d20588d7053c246d7e9187901a0ff9480e25f7ed79e`. Infantry role and exact field kit remain unverified.
- Infantry officer candidate `ISR_1973_INFANTRY_OFFICER_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `29b552da80012453617d38e459ccea040fb8932305105b6a017e04a107b2de21`. Officer-specific appearance remains unverified.
- Armored crew candidate `ISR_1973_ARMORED_TANK_CREW_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `98e3d2c8c3486b816b2a8c884a60e74d76cf78cc708ea0f1f32527a064fe6232`. Headwear extrapolated from 1967; not verified for 1973.
- Medical candidate `ISR_1973_FIELD_MEDIC_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `a2cf920d609f1e07855d64b67955a56b03d333c2ef949faaf7b56ffce305c560`. Bag is an interpretation and sits close to one arm.
- Signals candidate `ISR_1973_SIGNAL_OPERATOR_A01`: reference v001 explicitly approved after limitations disclosed; SHA-256 `e9c686d4e10a9e8ff8e19695edabdf121bf75b1cc61fd2a0b703e7cb6f54a875`. Radio is an unverified interpretation.
- Deferred candidate: `ISR_1990_2011_INFANTRY_SOLDIER_A01`; v001 is preserved and not approved. SHA-256 `a03c27b7368123fd899f51441b33a1dee2b8921c17e68106d11f2d499db5f15b`. Resume image review after RETURN. Concept reflects 2006 only; chinstrap details unverified.
- Deferred candidate: `GBR_1956_INFANTRY_SOLDIER_A01`; skipped before research; requires START after RETURN.
- Infantry officer candidate `GBR_1956_INFANTRY_OFFICER_A01`: reference v001 explicitly approved; SHA-256 `4da78f3afcc604879d99b56853f30ba46a51f1b8d73ceda2442872eff2be8b8d`. Museum photograph not inspected; the appearance is unverified.
- Deferred candidate: `GBR_1956_ARMORED_CREW_A01`; skipped before research; requires START after RETURN.
- Paratrooper candidate `GBR_1956_PARATROOPER_A01`: reference v001 explicitly approved; SHA-256 `50cab39aa622e55486a8c29500a98a3cdaeda14ff60a1bb4de5fb59b82718186`. Hood and drawstrings unverified; source photographs not inspected.
- Deferred candidate: `GBR_1956_AIRCREW_A01`; skipped before research; requires START after RETURN.
- Civilian candidate `CIV_EGY_1948_MALE_ADULT_A01`: v001 preserved after request for ordinary clothes; v002 explicitly approved. SHA-256 `ee7c3f6f19c8ffe024a1225e1c7f9079ba2976aabe9313ce0eaa3e1d6b565272`. Trousers and shoes still look dress-style; exact clothing is unverified.
- Civilian candidate `CIV_EGY_1948_FEMALE_ADULT_A01`: reference v001 explicitly approved; SHA-256 `5b6fe826fcc8af622c8c954928f1a8090b2151c0e4b5778a88d3254b83aa838f`. Clothing and hair are interpretations; source photo and full record were not inspected.
- Civilian candidate `CIV_EGY_1948_OLDER_ADULT_A01`: reference v001 explicitly approved; SHA-256 `f58cb42164e14f1ba1bfcd39a9be3ead2ed718172a5e83b4322f60e794e02409`. Clothing and hair are interpretations; source photo and full record were not inspected.
- User's project-wide reference pose requirement: in future character images of every type, keep arms slightly away from the torso rather than pressed against the sides. Preserve already approved images unless separately authorized to revise them.
