# Meshy Generation Checklist — EGY_1948_INFANTRY_SOLDIER_A01

**CURRENT STATUS (Project Plan v3.0, 2026-12-19):** Phase 5 is active. This character is the first test candidate. The earlier prompt and phase approvals remain preserved as historical approvals, but do not submit the first paid task until the user explicitly approves its v3 settings and cost estimate. Do not begin batch production before the first test passes and is approved.

**Status:** AWAITING_USER_MESHY_GENERATION  
**Prior 3D phase authorization:** Explicitly approved by the user on 2026-12-17; retained as history.
**Current generation gate:** Awaiting explicit user approval of the first paid v3 Image-to-3D task.
**Generation status:** NOT_STARTED; no task ID or GLB has been received.

## Character

- **Character ID:** `EGY_1948_INFANTRY_SOLDIER_A01`
- **Character name:** Infantry soldier — 1948
- **Nationality / faction:** Egyptian / Egyptian military
- **Historical period:** 1948
- **Role:** Infantry soldier
- **Rank:** UNKNOWN

## Approved reference

- **File:** `../Reference/EGY_1948_INFANTRY_SOLDIER_A01_REFERENCE_v001.png`
- **Version:** v001
- **SHA-256:** `80a5acdc4e80246b488071f39862e378cab4672bd45e45ec288a0f87a9e94edb`

The confidence-labeled historical brief and user-approved Meshy prompt are in [the character brief](../../../../00_Project_Control/Character_Briefs/EGY_1948_INFANTRY_SOLDIER_A01_Character_Brief.md#meshy-image-to-3d-preparation).

The Character Brief contains source records `REF-1948-001` through `REF-1948-010` with their evidence limits. The separate YAML research draft remains labeled `Not Approved`; preserve it and do not treat it as an approved source or design.

## Suggested Meshy settings

- API: official Meshy API v2 Image-to-3D (or the official CLI command that submits the same v2 request).
- Geometry model: `meshy-t2.5`, currently recommended by Meshy for game characters intended for rigging and animation.
- Texture model: `meshy-n1`; reference-image-based 2K base-color texture. N1 does not provide PBR maps or 4K/8K texture output.
- Starting topology target: 15,000 triangles (documented T2.5 range: 100–30,000).
- Output format: GLB.
- Current published Image-to-3D estimate: 15 credits for T2.5 + N1; verify with the current CLI dry-run/API pricing immediately before any approved request.
- Rigging: separate gated step after model review. Run Rigging Check first; a humanoid biped is expected, not yet verified.
- Pose: retain the approved image's neutral standing pose with arms slightly away from the torso. Do not assume a separate API pose control exists.
- No animation action IDs have been assigned. Use only IDs verified from the current v2 animation library after a rig passes review.

Meshy currently recommends T2.5 + N1 for a game character to rig and animate. Published estimates are 5 credits for rigging (which includes walking/running clips) and 3 credits per selected library animation. These are estimates, not approval to spend or a verified account balance. See `00_Project_Control/Meshy_Integration_Status.md`.

## Generation record

- **Expected file:** `EGY_1948_INFANTRY_SOLDIER_A01_GENERATION_v001.glb`
- **Expected path:** `characters/egyptian/EGY_1948_INFANTRY_SOLDIER_A01/Generation/EGY_1948_INFANTRY_SOLDIER_A01_GENERATION_v001.glb`
- **Meshy generation status:** NOT_STARTED
- **GLB received:** NO
- **Current v3 paid-generation approval:** PENDING
- **Meshy task ID:** NONE
- **Published starting estimate:** 15 credits; verify at submission time
- **Meshy model/version:** PENDING
- **Attempt number:** PENDING
- **Credits used:** PENDING
- **Generation settings actually used:** PENDING
- **Received file SHA-256:** PENDING

## Checklist

- [x] Prior 3D phase explicitly approved (historical record).
- [x] Approved reference path and checksum verified.
- [x] Previously approved Meshy prompt preserved.
- [x] v3 candidate settings and published credit estimate prepared.
- [ ] User explicitly approves the first paid v3 generation and its estimate.
- [ ] Submit one Image-to-3D task only after approval; record its task ID and exact settings.
- [ ] User places the GLB at the expected path.
- [ ] Verify file existence and record its SHA-256 before marking it received.
