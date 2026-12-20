# Batch Production Log

## 2026-12-20 — Delivery attempt blocked after LFS upload

- The user authorized delivery-only publication of batch
  `BATCH-20261219-001`; no Meshy task, credit use, generated asset change, or
  character status change occurred.
- Local delivery commit:
  `390fbb558cdb2e48cc66a7c53035d5168cfd7312` (728 changed files, including
  42 GLBs and all 14 character QC report/evidence sets). It is one fast-forward
  commit ahead of `origin/main`; no unrelated work was staged.
- The push reported Git LFS upload complete for 546 objects (824 MB). Local
  `git lfs fsck --objects HEAD` passed, and all 546 delivered GLB/PNG files
  match their committed LFS pointer hashes.
- The Git smart-HTTP ref update stalled for about 53 minutes and ended with
  `send-pack: unexpected disconnect while reading sideband packet`.
  `origin/main` remains at
  `4fd3dba4c0426ec390a160c1daa7383512adc9cb`; the target commit and remote LFS
  read-back are not verified. The local commit and all production files remain
  intact for a later normal fast-forward retry.
- All 14 eligible characters remain `NEEDS_VISUAL_REVIEW`; the two excluded
  IDs remain blocked. No force-push was used.

## 2026-12-19 — Authorized production and Blender QC complete

- All 14 eligible characters completed their authorized Meshy workflows.
  Published estimate and actual spend: 483 credits. Authorization ceiling:
  816 credits, consumed. Post-production official balance: 921 credits.
- Total paid tasks: 56 (14 Image-to-3D, 14 rigging checks, 14 riggings,
  14 animation requests). No retry was submitted. Two blocked manifest IDs
  stayed excluded.
- The two CLI response parsing mismatches were reconciled against accepted
  operation-journal entries and remote task GETs. Existing task IDs were
  reused; each animation task's rig parent and action IDs were verified and
  recorded. No duplicate paid task was created.
- All 14 generation, rigged, and animated GLBs passed the controller's
  structural checks. Blender `3.6.23` QC verified 63/63 expected animation
  actions, with 7 frames/action (441 samples). 63 actions passed automated
  tests; 0 hard failures, errors, or geometry flags.
- Evidence: 63 contact sheets, 14 overviews, and 504 PNG screenshots.
  Clothing appearance, clipping, equipment semantics, and final visual quality
  still require human review. All 14 character states are
  `NEEDS_VISUAL_REVIEW`; no character was marked completed or accepted.
- The first QC invocation had no expected action IDs and was superseded by a
  corrected, versioned report after task-input verification. The status
  checkpoint points at the corrected report; the initial evidence was
  preserved, not overwritten.
- Tests: batch 42/42; A01 9/9. No purchases, subscription changes, Git
  commits/pushes, or delivery verification.

## 2026-12-19 — Authorized 14-ID execution and task reconciliation

- Manifest: `BATCH-20261219-001`, exact 16 IDs preserved; 14 eligible IDs in
  spend scope and two blocked IDs excluded. Published estimate 483 credits;
  authorization ceiling 816 credits.
- Live balance before production: 1,404. Refreshed balance after the first
  character's workflow: 1,371.
- `EGY_1973_AIR_DEFENSE_CREW_A01`: Image-to-3D task
  `01a2907d-0d29-742e-93ad-eb72848627c3`, 15 credits; rigging check
  `01a29080-22d6-775b-bd69-2c1b9dc62412`, 1 credit; rigging
  `01a29080-3c22-7557-b371-e6c8ef28b2a3`, 5 credits; animation group
  `01a29080-7acc-75e1-84b4-2950f8240e50`, actions 0/30/14/341, 12 credits.
  Total recorded: 33. Generation, rigged, and animated GLBs exist and passed
  structural validation; character state is `AWAITING_QC`.
- First submission's task ID was recovered from the accepted Meshy CLI
  operation journal and task GET after a CLI envelope parsing gap. The
  animation ID was similarly recovered; task type `animate` and rig/action
  inputs were verified. Both were resumed by existing task ID; no duplicate
  paid task was submitted.
- Parser regression fixed: accept the API task type `animate`; batch tests
  pass 40/40.
- At a later checkpoint, `EGY_1948_INFANTRY_NCO_A01` had an animation task
  submitted, with 54 credits recorded and 15 reserved for that task. Production
  continues sequentially; check `batch:status` for the latest task state and
  balance. No Blender QC or final acceptance yet.
- The two excluded IDs remain blocked; no substitute used. No new reference
  image, catalog change, A01 asset modification, purchase, subscription
  change, Git commit/push, or delivery verification.

## 2026-12-19 — Generalized controller and 16-ID preflight

- Batch: `BATCH-20261219-001`; exact 16 IDs remain bound to the existing
  manifest and ordered input list.
- State: `PREFLIGHT_BLOCKED`; 14 approved-reference checksums match, 14 active
  entries, 0/16 production-ready, seven source-register gaps, and all 16
  profiles lack verified rig/action configuration. Two IDs have catalog,
  queue, or reference blockers.
- Non-billable estimate: request
  `BATCH-20261219-001-59addde371`; all 16 costs are `UNKNOWN`, total is null,
  and authorization is blocked. Live balance was not checked.
- Verification: 36 fake-runner tests and 9 A01 controller tests passed.
  Blender 3.6.23 QC smoke test passed on a disposable animated GLB and
  generated sample evidence; no production character was processed.
- Paid Meshy tasks, balance query, authentication, credit use, purchase,
  subscription change, Git fetch, commit, and push: none.
- Git delivery state now remains local-only after remote verification and is
  protected by targeted ignore rules; delivery itself was not run.

## 2026-12-19 — Project Plan v4.0 preparation

- Batch status: `WAITING_FOR_CHARACTER_ID_LIST`.
- Active batch manifest: none.
- User-provided batch IDs: none.
- Paid Meshy operations, balance query, credit purchase, subscription change,
  and GitHub push: none.
- Repository branch: `main`; worktree clean at audit. No fetch or push.
- Runtime audit: Node `v26.15.0`, npm `10.8.2`, Meshy CLI `1.2.0`,
  Blender `3.6.23`, Git LFS `3.0.1`.
- `meshy.cmd doctor` passed local checks; live OAuth/API and balance were not
  checked in this update.
- Controller finding: current paid executor is A01-specific; generalized batch
  authorization/execution is blocked pending code and fake-runner tests.
- A01 remains `ANIMATION_QC_NEEDS_VISUAL_REVIEW`; no Completed Queue move.

Append an entry for each subsequent batch transition. Record exact IDs, per-ID
state, timestamps, task IDs, costs, output versions, QC outcomes, and any
pause/resume reason. Never put secrets or access tokens in this log.
