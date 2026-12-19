# Character 3D Production Log

## 2026-12-19 — First target changed and 10-action cost calibrated

- **New first target:** `EGY_1990_2011_INFANTRY_SOLDIER_A01`.
- **Verification:** Master Catalog, approved-reference queue, reference checksum, Character Brief, source register, and v001 output path pass.
- **Existing target GLBs:** 0 in the character folder.
- **Meshy:** CLI `1.2.0` installed; doctor passes; OAuth authentication valid; live balance 1,455 credits.
- **Verified 10-action biped package:** action IDs `0,30,559,14,509,404,524,585,170,178`.
- **Published standalone estimate:** 51 credits including Rigging Check, or 50 credits for generation+rigging+10 animations.
- **User-reported manual complete workflow:** 30 credits. This is a character-specific calibration sample only; task/transaction records are unavailable and the operation breakdown is not independently verified.
- **Controller status:** Character-specific calibration and published standalone pricing remain separate. No universal 30-credit rule was created.
- **Paid status:** No Meshy task, approval, rig, animation, or credit debit was created.

## 2026-12-19 — Phase transition and workspace audit

- **Decision:** Phase 5 active; reference-image production paused and resumable.
- **Master Catalog:** 139 records; unchanged.
- **Approved references:** 42 records; all 42 files exist and match their recorded SHA-256 values.
- **3D active selection:** 42 approved-reference characters; A01 is first test candidate.
- **Reference production paused:** 97 records (64 previously active, 33 previously deferred).
- **Existing GLBs:** 3 under `meshy/generations/`. No file exists at the planned A01 v001 target.
- **Animation presets/catalogs:** 0 of the five requested filenames found.
- **Meshy CLI/auth:** CLI not installed/on PATH; global npm package absent; API-key environment variable unset; stored account authentication not verified.
- **Current Meshy configuration prepared for review:** `meshy-t2.5` + `meshy-n1`, GLB, 15,000-triangle starting target; published estimate 15 credits for generation. Rigging/animation estimates are recorded in `Meshy_Integration_Status.md`.
- **First candidate:** `EGY_1948_INFANTRY_SOLDIER_A01`; its approved reference and detailed brief were read. The separate YAML research draft remains labeled `Not Approved` and is preserved as a draft, not used to override the approved brief/reference queue.
- **Paid tasks / Meshy task IDs / credits used:** None / none / 0 for this update.
- **Gate:** Await explicit user approval before the first paid generation. No batch generation until the first test passes and the user approves it.
