# EGY_1990_2011_INFANTRY_SOLDIER_A01 — 10-Action 3D Cost Verification

**Verification date:** 2026-12-19  
**Status:** REVIEW ONLY — NO PAID TASK — NO PRODUCTION APPROVAL  
**Character:** Egyptian infantry soldier, 1990–2011

## Character verification

- **Master Catalog:** Character ID exists.
- **Production eligibility:** The character is in `Character_3D_Active_Queue.json` and has an explicitly tracked approved reference.
- **Reference:** `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Reference/EGY_1990_2011_INFANTRY_SOLDIER_A01_REFERENCE_v001.png`
- **Reference SHA-256:** `6b6b27da273353237f593130d0100f478c31eb4eac8ff8c924f5eab8d099dbb3`
- **Character Brief:** `00_Project_Control/Character_Briefs/EGY_1990_2011_INFANTRY_SOLDIER_A01_Character_Brief.md`
- **Source register:** `research/source_register.csv`, row `REF-1990S-001`
- **Character-folder GLBs:** 0
- **Existing workspace GLBs:** 3 legacy files under `meshy/generations/`; preserved and not overwritten.
- **Character preflight:** Passed catalog, reference, SHA-256, brief, source-register, and output-path checks.

## Exact Meshy configuration

- Geometry model: `meshy-t2.5`
- Texture model: `meshy-n1`
- 2K base-color texture
- GLB target
- 15,000 target triangles
- Biped rig
- Candidate rig height: 1.75 m, only an estimate until a real model exists
- Neutral/reference-compatible pose
- Arms slightly away from the torso
- No personal weapon or equipment is part of the approved reference

## Verified 10-action package

The live Meshy library was queried for exact action IDs and `biped` compatibility.

| Requested category | Verified action | Action ID | Key | Status |
|---|---|---:|---|---|
| Idle | Idle | 0 | `Idle` | Exact |
| Casual Walk | Casual Walk | 30 | `Casual_Walk` | Exact |
| Tactical Walk | Sneaky Walk | 559 | `Sneaky_Walk` | Closest verified alternative; tactical walk unavailable |
| Run | Run 2 | 14 | `Run_02` | Exact |
| Sprint | Lean Forward Sprint | 509 | `Lean_Forward_Sprint` | Closest verified sprint |
| Crouch Idle | Crouch and Step Back | 404 | `Crouch_and_Step_Back` | Closest crouch alternative; exact crouch idle unavailable |
| Crouch Walk | Cautious Crouch Walk Forward | 524 | `Cautious_Crouch_Walk_Forward` | Verified closest match |
| Aim Rifle | Rifle Aim Turn Right | 585 | `Rifle_Aim_Turn_Right` | Rifle/aim alternative; exact stationary aim unavailable |
| Reload Rifle | Standing Reload | 170 | `Standing_Reload` | Closest reload alternative; exact rifle reload unavailable |
| Hit Reaction | Hit Reaction | 178 | `Hit_Reaction` | Exact |

All 10 entries have `rig_type: biped`. Action IDs 585 and 170 are weapon-associated; they require a model or rig setup that can represent the implied rifle pose. The approved character reference does not assign a specific weapon, so these clips are not a historical weapons guarantee.

## Availability and alternatives

- **Idle:** available exactly.
- **Casual Walk:** available exactly.
- **Tactical Walk:** no exact action name was found. `Sneaky Walk` ID 559 is the closest verified biped walk.
- **Run:** `Run 2` ID 14 is available.
- **Sprint:** no plain exact action was found. `Lean Forward Sprint` ID 509 is the closest verified biped sprint.
- **Crouch Idle:** no exact crouch-idle action was found. `Crouch and Step Back` ID 404 is the closest posture alternative.
- **Crouch Walk:** `Cautious Crouch Walk Forward` ID 524 is available.
- **Aim Rifle:** no exact rifle-aim pose was found. `Rifle Aim Turn Right` ID 585 is the closest live biped action.
- **Reload Rifle:** no exact rifle reload name was found. `Standing Reload` ID 170 is the closest live biped alternative.
- **Hit Reaction:** available exactly.

## Unavailable or unsuitable exact actions

No exact “Tactical Walk,” exact stationary “Crouch Idle,” exact plain “Aim Rifle,” or exact “Reload Rifle” was found in the live biped library. Weapon-associated alternatives should not be activated unless their setup is compatible with the final modeled character.

## Official confirmed costs

| Operation | Confirmed cost |
|---|---:|
| Image-to-3D T2.5 + N1 2K | 15 credits |
| Rigging Check | 1 credit |
| Biped automatic rigging | 5 credits |
| Animation action × 10 | 30 credits (10 × 3) |

Source: official Meshy pricing table; the live catalog and live balance were also queried.

## Totals and remaining balance

Live Meshy balance before paid tasks:

- Total: 1,455 credits
- Monthly: 1,240
- Permanent: 215

| Package | Credits | Remaining |
|---|---:|---:|
| Image-to-3D only | 15 | 1,440 |
| Image-to-3D + rigging | 20 | 1,435 |
| 10-action animation only | 30 | 1,425 |
| Core package: generation + rigging + 10 actions | 50 | 1,405 |
| Core package + Rigging Check | 51 | 1,404 |

The prior 3-action comparison remains:

- Image-to-3D: 15
- Rigging: 5
- 3 animations: 9
- **3-action core total: 29 credits**
- **3-action core plus Rigging Check: 30 credits**

## Cost uncertainty

Confirmed official prices:

- Generation: 15
- Rigging Check: 1
- Rigging: 5
- Each library animation: 3

Uncertain until actual task stages exist:

- Exact live Image-to-3D estimate field was absent from the endpoint dry-run response.
- Model face count and whether Rigging Check succeeds.
- Whether the model needs remesh/post-processing.
- Whether the library action clips fit the generated model/pose.
- Any correction generation or animation retry.
- Correction costs are not estimated or approved.

No retry or additional paid operation is included.

## Stop condition

No paid task is launched. No production approval, rigging approval, or animation approval is created. User review is required for an explicit cost package and exact approved operations.
