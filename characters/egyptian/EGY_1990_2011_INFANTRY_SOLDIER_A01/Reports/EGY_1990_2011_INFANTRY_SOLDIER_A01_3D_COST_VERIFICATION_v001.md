# EGY_1990_2011_INFANTRY_SOLDIER_A01 — 3D Cost Verification

**Verification date:** 2026-12-19  
**Status:** VERIFIED ASSET ELIGIBILITY; COST ESTIMATE; NO PAID TASK LAUNCHED  
**Character:** Egyptian infantry soldier, 1990–2011

## Character verification

- **Master Catalog:** Character ID exists: `EGY_1990_2011_INFANTRY_SOLDIER_A01`
- **Catalog role:** Egyptian military, land forces, infantry soldier; rank, gender, age, exact unit and mission remain unknown/pending.
- **Production eligibility:** The character is in the approved-reference 3D active queue.
- **Approved reference:** `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Reference/EGY_1990_2011_INFANTRY_SOLDIER_A01_REFERENCE_v001.png`
- **Reference checksum:** `6b6b27da273353237f593130d0100f478c31eb4eac8ff8c924f5eab8d099dbb3`
- **Character Brief:** `00_Project_Control/Character_Briefs/EGY_1990_2011_INFANTRY_SOLDIER_A01_Character_Brief.md`
- **Source Register:** `research/source_register.csv`
- **Source Register row:** `REF-1990S-001`, “Egyptian troops at coalition review during Operation Desert Storm,” inspected 1991 comparator.
- **Preflight:** Passes for catalog, reference existence, checksum, brief, source register, and output-path availability.
- **Existing GLBs in character folder:** 0.
- **Existing workspace GLBs:** 3 legacy files under `meshy/generations/`; retained and not overwritten.

## Meshy configuration

- Geometry model: `meshy-t2.5`
- Texture model: `meshy-n1`
- Target format: `glb`
- Target polycount: `15000` triangles
- Rig type: `biped`
- Height used for a candidate rig request: `1.75` meters, only a candidate value requiring approval before a paid rig task
- A-pose/neutral pose: preserve the approved reference and arms slightly away from the torso
- PBR: not enabled with N1
- 4K/8K texture: not selected; not supported with N1

This configuration follows the current official Meshy models guidance for a game character intended for rigging and animation.

## Verified official cost breakdown

The following costs come from the current official Meshy pricing table:

| Operation | Confirmed official cost | Status |
|---|---:|---|
| Image-to-3D: T2.5 mesh + N1 2K texture | 15 credits | Confirmed by official pricing |
| Rigging Check | 1 credit | Confirmed by official rigging-check pricing |
| Biped automatic rigging | 5 credits | Confirmed by official rigging pricing |
| Animation action: 3 actions × 3 credits | 9 credits | Confirmed by official animation pricing |

## Appropriate verified animation package

The live Meshy animation library returned these biped-compatible actions:

| Action ID | Name | Use |
|---:|---|---|
| 0 | Idle | Neutral idle |
| 30 | Casual Walk | Basic walk |
| 14 | Run 2 | Basic run |

This package contains no weapon-specific action because the approved reference intentionally omits personal weapons and the candidate's exact weapon assignment is unknown.

The package is 3 actions and would cost 9 credits (3 × 3). A rigging task already includes walking and running clips, so the extra library package is a separate optional set of 3 verified clips rather than a substitute for rigging.

## Totals

### Core production package

- Image-to-3D: 15 credits
- Rigging: 5 credits
- Animation package: 9 credits
- **Core total: 29 credits**

### Optional/required eligibility check

- Rigging Check: 1 credit
- **With rigging check: 30 credits**

Classification:

- **Confirmed:** official published prices for generation, rigging, and 3 animation actions.
- **Live model estimate:** the T2.5/N1 endpoint dry-run did not expose a credit field, so this file does not claim a live account-specific estimate.
- **Uncertain:** exact post-generation face count, whether the model passes rigging eligibility, final texture quality, and whether a correction generation would be needed. Corrections are not estimated or authorized.

## Balance

Meshy's live balance before any task: **1,455 credits**

- Monthly: 1,240
- Permanent: 215

Remaining after the core 29-credit package: **1,426 credits**  
Remaining after an included 1-credit rigging check: **1,425 credits**

No credit purchase or subscription modification was performed.

## Output protection

No generation has occurred. The target path for a future source model is:

`characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Generation/EGY_1990_2011_INFANTRY_SOLDIER_A01_GENERATION_v001.glb`

The controller must increment the version if the target is later occupied. Existing GLBs remain protected.

## Stop condition

Wait for explicit user production approval before creating any paid task. This verification does not create a production approval.
