# A01 Animation QC Report

- Character: `EGY_1990_2011_INFANTRY_SOLDIER_A01`
- Primary QC target: `E:\Games\SalahEldin_CharacterFactory\characters\egyptian\EGY_1990_2011_INFANTRY_SOLDIER_A01\Approved\EGY_1990_2011_INFANTRY_SOLDIER_A01_FINAL_v002.glb`
- Blender: `3.6.23`
- Overall status: **ANIMATION_QC_NEEDS_VISUAL_REVIEW**
- Imported expected clips found: **10/10**
- Automated animation checks passing: **1/10**
- Animation checks marked `NEEDS_VISUAL_REVIEW`: **9/10**
- Animation checks failed: **0/10**
- Final GLB modified or exported by this QC run: **No**

## Production file inventory

- `E:\Games\SalahEldin_CharacterFactory\characters\egyptian\EGY_1990_2011_INFANTRY_SOLDIER_A01\Generation\EGY_1990_2011_INFANTRY_SOLDIER_A01_GENERATION_v001.glb` — PRESENT
- `E:\Games\SalahEldin_CharacterFactory\characters\egyptian\EGY_1990_2011_INFANTRY_SOLDIER_A01\Rigging\EGY_1990_2011_INFANTRY_SOLDIER_A01_RIGGED_v001.glb` — PRESENT
- `E:\Games\SalahEldin_CharacterFactory\characters\egyptian\EGY_1990_2011_INFANTRY_SOLDIER_A01\Animation\EGY_1990_2011_INFANTRY_SOLDIER_A01_ANIMATED_v001.glb` — PRESENT
- `E:\Games\SalahEldin_CharacterFactory\characters\egyptian\EGY_1990_2011_INFANTRY_SOLDIER_A01\Approved\EGY_1990_2011_INFANTRY_SOLDIER_A01_FINAL_v002.glb` — PRESENT

## Animation results

| Action ID | Expected clip | Imported action | Frames tested | Structural result | Visual result |
|---:|---|---|---:|---|---|
| 0 | `Idle` | `Idle_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |
| 30 | `Casual_Walk` | `Casual_Walk_SmartRigArmature` | 7 | PASS | NEEDS VISUAL REVIEW |
| 559 | `Sneaky_Walk` | `Sneaky_Walk_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |
| 14 | `Run_02` | `Run_02_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |
| 509 | `Lean_Forward_Sprint` | `Lean_Forward_Sprint_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |
| 404 | `Crouch_and_Step_Back` | `Crouch_and_Step_Back_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |
| 524 | `Cautious_Crouch_Walk_Forward` | `Cautious_Crouch_Walk_Forward_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |
| 585 | `Rifle_Aim_Turn_Right` | `Rifle_Aim_Turn_Right_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |
| 170 | `Standing_Reload` | `Standing_Reload_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |
| 178 | `Hit_Reaction` | `Hit_Reaction_SmartRigArmature` | 7 | NEEDS_VISUAL_REVIEW | NEEDS VISUAL REVIEW |

Sampling points: first frame, 10%, 25%, 50%, 75%, 90%, and last frame (duplicate integer frames are deduplicated).
Meshes were evaluated with modifiers at each sample. Automated transform/bounds checks do not prove visual correctness.

## Rig integrity and mesh binding

- Armature count: `1`
- Expected 65-bone single-root hierarchy: `PASS`
- `SmartRigArmature`: 65 bones, 65 pose bones, roots: `mixamorig:Hips`
- Mesh `geometry_0`: armature modifier(s) ['Armature']; parented to rig True; vertex groups 65; binding PASS

## Deformation, clothing, and equipment

- Non-finite evaluated mesh vertices: `0`
- Clips flagged for edge-length ratio visual review (not confirmed visual defects): `9`
- Extreme bone displacement flags: `0`
- Unexpected bone scale flags: `0`
- Clothing fit/clipping/intersections: **NEEDS VISUAL REVIEW / NOT CONCLUSIVELY TESTED**. Imported mesh labels do not identify anatomical clothing regions, and this script does not perform reliable collision classification.
- Equipment attachment: mesh-to-armature binding is listed above. Visual attachment, weapon grip alignment, and weapon-specific action compatibility require human review.
- Equipment object inventory: 1 mesh object(s) are imported; no separate weapon object is identified by the scene object inventory. The single skinned mesh may contain merged geometry, so weapon presence/attachment cannot be proven from object relationships alone. The generated contact sheets do not show a clearly distinguishable rifle; verify this manually.
- Suspected clipping: **NOT TESTED** automatically; no confirmed clipping defect is asserted.

## Visual evidence

- Contact sheets: `A01_ANIMATION_CONTACT_SHEETS/` (one per clip, plus overview when render succeeds).
- Frame screenshots: `A01_ANIMATION_QC_SCREENSHOTS/`; filenames include imported action, sampled frame, percentage, and view.
- Renderer: Blender Workbench CPU/background path. Render failures and exceptions are recorded in the JSON.

Edge-deformation heuristic: evaluated edge lengths were compared with an unanimated neutral-pose baseline; an edge over 4x its baseline length is flagged for visual review. This ratio alone is not proof of clothing damage because small edges and skinning can change lengths. Pose-dependent axis-aligned bounds are not treated as stretching.
Automated edge deformation findings:
- `Idle` frame 0 mesh `geometry_0`: 2 edges exceed 4x baseline; worst is edge 14657 (vertices [3748, 3755], ratio 4.42x, rest 0.000964, evaluated 0.004265); heuristic flag only, not a confirmed visual defect.
- `Idle` frame 10 mesh `geometry_0`: 2 edges exceed 4x baseline; worst is edge 14657 (vertices [3748, 3755], ratio 4.35x, rest 0.000964, evaluated 0.004194); heuristic flag only, not a confirmed visual defect.
- `Idle` frame 72 mesh `geometry_0`: 2 edges exceed 4x baseline; worst is edge 14657 (vertices [3748, 3755], ratio 4.52x, rest 0.000964, evaluated 0.004357); heuristic flag only, not a confirmed visual defect.
- `Idle` frame 86 mesh `geometry_0`: 2 edges exceed 4x baseline; worst is edge 14657 (vertices [3748, 3755], ratio 4.44x, rest 0.000964, evaluated 0.004279); heuristic flag only, not a confirmed visual defect.
- `Idle` frame 96 mesh `geometry_0`: 2 edges exceed 4x baseline; worst is edge 14657 (vertices [3748, 3755], ratio 4.42x, rest 0.000964, evaluated 0.004263); heuristic flag only, not a confirmed visual defect.
- `Sneaky_Walk` frame 0 mesh `geometry_0`: 10 edges exceed 4x baseline; worst is edge 9417 (vertices [2770, 2799], ratio 11.31x, rest 0.028569, evaluated 0.002526); heuristic flag only, not a confirmed visual defect.
- `Sneaky_Walk` frame 7 mesh `geometry_0`: 11 edges exceed 4x baseline; worst is edge 1088 (vertices [9968, 10027], ratio 21.55x, rest 0.025231, evaluated 0.001171); heuristic flag only, not a confirmed visual defect.
- `Sneaky_Walk` frame 17 mesh `geometry_0`: 11 edges exceed 4x baseline; worst is edge 1088 (vertices [9968, 10027], ratio 20.39x, rest 0.025231, evaluated 0.001237); heuristic flag only, not a confirmed visual defect.
- `Sneaky_Walk` frame 34 mesh `geometry_0`: 6 edges exceed 4x baseline; worst is edge 1764 (vertices [8496, 8527], ratio 7.45x, rest 0.027945, evaluated 0.003752); heuristic flag only, not a confirmed visual defect.
- `Sneaky_Walk` frame 51 mesh `geometry_0`: 7 edges exceed 4x baseline; worst is edge 9417 (vertices [2770, 2799], ratio 7.23x, rest 0.028569, evaluated 0.003949); heuristic flag only, not a confirmed visual defect.
- `Sneaky_Walk` frame 61 mesh `geometry_0`: 13 edges exceed 4x baseline; worst is edge 19653 (vertices [9981, 10013], ratio 12.25x, rest 0.021208, evaluated 0.001732); heuristic flag only, not a confirmed visual defect.
- `Sneaky_Walk` frame 68 mesh `geometry_0`: 9 edges exceed 4x baseline; worst is edge 9417 (vertices [2770, 2799], ratio 10.88x, rest 0.028569, evaluated 0.002626); heuristic flag only, not a confirmed visual defect.
- `Run_02` frame 0 mesh `geometry_0`: 15 edges exceed 4x baseline; worst is edge 20372 (vertices [3726, 3754], ratio 11.25x, rest 0.004217, evaluated 0.000375); heuristic flag only, not a confirmed visual defect.
- `Run_02` frame 2 mesh `geometry_0`: 4 edges exceed 4x baseline; worst is edge 14950 (vertices [8524, 8541], ratio 6.25x, rest 0.028931, evaluated 0.004626); heuristic flag only, not a confirmed visual defect.
- `Run_02` frame 4 mesh `geometry_0`: 5 edges exceed 4x baseline; worst is edge 1764 (vertices [8496, 8527], ratio 10.07x, rest 0.027945, evaluated 0.002775); heuristic flag only, not a confirmed visual defect.
- `Run_02` frame 8 mesh `geometry_0`: 11 edges exceed 4x baseline; worst is edge 7966 (vertices [418, 473], ratio 5.75x, rest 0.004782, evaluated 0.000831); heuristic flag only, not a confirmed visual defect.
- `Run_02` frame 12 mesh `geometry_0`: 3 edges exceed 4x baseline; worst is edge 18825 (vertices [9973, 10014], ratio 5.95x, rest 0.027424, evaluated 0.004611); heuristic flag only, not a confirmed visual defect.
- `Run_02` frame 14 mesh `geometry_0`: 1 edges exceed 4x baseline; worst is edge 14657 (vertices [3748, 3755], ratio 4.83x, rest 0.000964, evaluated 0.004659); heuristic flag only, not a confirmed visual defect.
- `Run_02` frame 16 mesh `geometry_0`: 3 edges exceed 4x baseline; worst is edge 14657 (vertices [3748, 3755], ratio 5.73x, rest 0.000964, evaluated 0.005524); heuristic flag only, not a confirmed visual defect.
- `Lean_Forward_Sprint` frame 0 mesh `geometry_0`: 33 edges exceed 4x baseline; worst is edge 24450 (vertices [10287, 10292], ratio 15.59x, rest 0.005412, evaluated 0.000347); heuristic flag only, not a confirmed visual defect.
- `Lean_Forward_Sprint` frame 1 mesh `geometry_0`: 38 edges exceed 4x baseline; worst is edge 24450 (vertices [10287, 10292], ratio 15.59x, rest 0.005412, evaluated 0.000347); heuristic flag only, not a confirmed visual defect.
- `Lean_Forward_Sprint` frame 3 mesh `geometry_0`: 32 edges exceed 4x baseline; worst is edge 24450 (vertices [10287, 10292], ratio 15.59x, rest 0.005412, evaluated 0.000347); heuristic flag only, not a confirmed visual defect.
- `Lean_Forward_Sprint` frame 6 mesh `geometry_0`: 35 edges exceed 4x baseline; worst is edge 24450 (vertices [10287, 10292], ratio 15.59x, rest 0.005412, evaluated 0.000347); heuristic flag only, not a confirmed visual defect.
- `Lean_Forward_Sprint` frame 10 mesh `geometry_0`: 33 edges exceed 4x baseline; worst is edge 24450 (vertices [10287, 10292], ratio 15.59x, rest 0.005412, evaluated 0.000347); heuristic flag only, not a confirmed visual defect.
- `Lean_Forward_Sprint` frame 12 mesh `geometry_0`: 39 edges exceed 4x baseline; worst is edge 24450 (vertices [10287, 10292], ratio 15.59x, rest 0.005412, evaluated 0.000347); heuristic flag only, not a confirmed visual defect.
- `Lean_Forward_Sprint` frame 13 mesh `geometry_0`: 33 edges exceed 4x baseline; worst is edge 24450 (vertices [10287, 10292], ratio 15.58x, rest 0.005412, evaluated 0.000347); heuristic flag only, not a confirmed visual defect.
- `Crouch_and_Step_Back` frame 6 mesh `geometry_0`: 1 edges exceed 4x baseline; worst is edge 4288 (vertices [2433, 2544], ratio 4.18x, rest 0.001404, evaluated 0.000336); heuristic flag only, not a confirmed visual defect.
- `Crouch_and_Step_Back` frame 16 mesh `geometry_0`: 1 edges exceed 4x baseline; worst is edge 900 (vertices [2240, 2248], ratio 4.05x, rest 0.002899, evaluated 0.011752); heuristic flag only, not a confirmed visual defect.
- `Crouch_and_Step_Back` frame 32 mesh `geometry_0`: 7 edges exceed 4x baseline; worst is edge 1088 (vertices [9968, 10027], ratio 13.07x, rest 0.025231, evaluated 0.001930); heuristic flag only, not a confirmed visual defect.
- `Cautious_Crouch_Walk_Forward` frame 0 mesh `geometry_0`: 9 edges exceed 4x baseline; worst is edge 1088 (vertices [9968, 10027], ratio 13.05x, rest 0.025231, evaluated 0.001934); heuristic flag only, not a confirmed visual defect.
- `Cautious_Crouch_Walk_Forward` frame 3 mesh `geometry_0`: 10 edges exceed 4x baseline; worst is edge 9417 (vertices [2770, 2799], ratio 12.18x, rest 0.028569, evaluated 0.002345); heuristic flag only, not a confirmed visual defect.
- `Cautious_Crouch_Walk_Forward` frame 7 mesh `geometry_0`: 3 edges exceed 4x baseline; worst is edge 1764 (vertices [8496, 8527], ratio 6.09x, rest 0.027945, evaluated 0.004585); heuristic flag only, not a confirmed visual defect.
- `Cautious_Crouch_Walk_Forward` frame 14 mesh `geometry_0`: 9 edges exceed 4x baseline; worst is edge 1764 (vertices [8496, 8527], ratio 25.21x, rest 0.027945, evaluated 0.001109); heuristic flag only, not a confirmed visual defect.
- `Cautious_Crouch_Walk_Forward` frame 20 mesh `geometry_0`: 3 edges exceed 4x baseline; worst is edge 17801 (vertices [7349, 7428], ratio 4.70x, rest 0.029354, evaluated 0.006246); heuristic flag only, not a confirmed visual defect.
- `Cautious_Crouch_Walk_Forward` frame 24 mesh `geometry_0`: 9 edges exceed 4x baseline; worst is edge 9417 (vertices [2770, 2799], ratio 11.68x, rest 0.028569, evaluated 0.002445); heuristic flag only, not a confirmed visual defect.
- `Cautious_Crouch_Walk_Forward` frame 27 mesh `geometry_0`: 8 edges exceed 4x baseline; worst is edge 1088 (vertices [9968, 10027], ratio 10.93x, rest 0.025231, evaluated 0.002308); heuristic flag only, not a confirmed visual defect.
- `Rifle_Aim_Turn_Right` frame 0 mesh `geometry_0`: 10 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.86x, rest 0.000905, evaluated 0.008012); heuristic flag only, not a confirmed visual defect.
- `Rifle_Aim_Turn_Right` frame 4 mesh `geometry_0`: 14 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.86x, rest 0.000905, evaluated 0.008012); heuristic flag only, not a confirmed visual defect.
- `Rifle_Aim_Turn_Right` frame 11 mesh `geometry_0`: 10 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.86x, rest 0.000905, evaluated 0.008012); heuristic flag only, not a confirmed visual defect.
- `Rifle_Aim_Turn_Right` frame 22 mesh `geometry_0`: 10 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.86x, rest 0.000905, evaluated 0.008012); heuristic flag only, not a confirmed visual defect.
- `Rifle_Aim_Turn_Right` frame 32 mesh `geometry_0`: 11 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.86x, rest 0.000905, evaluated 0.008012); heuristic flag only, not a confirmed visual defect.
- `Rifle_Aim_Turn_Right` frame 39 mesh `geometry_0`: 11 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.86x, rest 0.000905, evaluated 0.008012); heuristic flag only, not a confirmed visual defect.
- `Rifle_Aim_Turn_Right` frame 43 mesh `geometry_0`: 11 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.86x, rest 0.000905, evaluated 0.008012); heuristic flag only, not a confirmed visual defect.
- `Standing_Reload` frame 0 mesh `geometry_0`: 11 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.86x, rest 0.000905, evaluated 0.008012); heuristic flag only, not a confirmed visual defect.
- `Standing_Reload` frame 8 mesh `geometry_0`: 24 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 13.40x, rest 0.000905, evaluated 0.012121); heuristic flag only, not a confirmed visual defect.
- `Standing_Reload` frame 20 mesh `geometry_0`: 21 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 12.57x, rest 0.000905, evaluated 0.011372); heuristic flag only, not a confirmed visual defect.
- `Standing_Reload` frame 40 mesh `geometry_0`: 27 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 11.94x, rest 0.000905, evaluated 0.010806); heuristic flag only, not a confirmed visual defect.
- `Standing_Reload` frame 59 mesh `geometry_0`: 16 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 10.54x, rest 0.000905, evaluated 0.009538); heuristic flag only, not a confirmed visual defect.
- `Standing_Reload` frame 71 mesh `geometry_0`: 12 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.72x, rest 0.000905, evaluated 0.007892); heuristic flag only, not a confirmed visual defect.
- `Standing_Reload` frame 79 mesh `geometry_0`: 11 edges exceed 4x baseline; worst is edge 22426 (vertices [8694, 8740], ratio 8.85x, rest 0.000905, evaluated 0.008011); heuristic flag only, not a confirmed visual defect.
- `Hit_Reaction` frame 4 mesh `geometry_0`: 2 edges exceed 4x baseline; worst is edge 11170 (vertices [10819, 10820], ratio 4.61x, rest 0.001580, evaluated 0.007282); heuristic flag only, not a confirmed visual defect.
- `Hit_Reaction` frame 10 mesh `geometry_0`: 4 edges exceed 4x baseline; worst is edge 11170 (vertices [10819, 10820], ratio 5.76x, rest 0.001580, evaluated 0.009104); heuristic flag only, not a confirmed visual defect.

Per-animation evidence:
- `Idle` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Idle_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Idle_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Idle_SmartRigArmature_f0010_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Idle_SmartRigArmature_f0024_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Idle_SmartRigArmature_f0048_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Idle_SmartRigArmature_f0048_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Idle_SmartRigArmature_f0072_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Idle_SmartRigArmature_f0086_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Idle_SmartRigArmature_f0096_p100_front.png`
- `Casual_Walk` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Casual_Walk_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Casual_Walk_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Casual_Walk_SmartRigArmature_f0010_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Casual_Walk_SmartRigArmature_f0025_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Casual_Walk_SmartRigArmature_f0050_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Casual_Walk_SmartRigArmature_f0050_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Casual_Walk_SmartRigArmature_f0075_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Casual_Walk_SmartRigArmature_f0090_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Casual_Walk_SmartRigArmature_f0100_p100_front.png`
- `Sneaky_Walk` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Sneaky_Walk_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Sneaky_Walk_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Sneaky_Walk_SmartRigArmature_f0007_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Sneaky_Walk_SmartRigArmature_f0017_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Sneaky_Walk_SmartRigArmature_f0034_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Sneaky_Walk_SmartRigArmature_f0034_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Sneaky_Walk_SmartRigArmature_f0051_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Sneaky_Walk_SmartRigArmature_f0061_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Sneaky_Walk_SmartRigArmature_f0068_p100_front.png`
- `Run_02` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Run_02_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Run_02_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Run_02_SmartRigArmature_f0002_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Run_02_SmartRigArmature_f0004_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Run_02_SmartRigArmature_f0008_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Run_02_SmartRigArmature_f0008_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Run_02_SmartRigArmature_f0012_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Run_02_SmartRigArmature_f0014_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Run_02_SmartRigArmature_f0016_p100_front.png`
- `Lean_Forward_Sprint` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Lean_Forward_Sprint_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Lean_Forward_Sprint_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Lean_Forward_Sprint_SmartRigArmature_f0001_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Lean_Forward_Sprint_SmartRigArmature_f0003_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Lean_Forward_Sprint_SmartRigArmature_f0006_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Lean_Forward_Sprint_SmartRigArmature_f0006_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Lean_Forward_Sprint_SmartRigArmature_f0010_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Lean_Forward_Sprint_SmartRigArmature_f0012_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Lean_Forward_Sprint_SmartRigArmature_f0013_p100_front.png`
- `Crouch_and_Step_Back` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Crouch_and_Step_Back_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Crouch_and_Step_Back_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Crouch_and_Step_Back_SmartRigArmature_f0006_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Crouch_and_Step_Back_SmartRigArmature_f0016_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Crouch_and_Step_Back_SmartRigArmature_f0032_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Crouch_and_Step_Back_SmartRigArmature_f0032_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Crouch_and_Step_Back_SmartRigArmature_f0048_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Crouch_and_Step_Back_SmartRigArmature_f0058_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Crouch_and_Step_Back_SmartRigArmature_f0064_p100_front.png`
- `Cautious_Crouch_Walk_Forward` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Cautious_Crouch_Walk_Forward_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Cautious_Crouch_Walk_Forward_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Cautious_Crouch_Walk_Forward_SmartRigArmature_f0003_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Cautious_Crouch_Walk_Forward_SmartRigArmature_f0007_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Cautious_Crouch_Walk_Forward_SmartRigArmature_f0014_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Cautious_Crouch_Walk_Forward_SmartRigArmature_f0014_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Cautious_Crouch_Walk_Forward_SmartRigArmature_f0020_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Cautious_Crouch_Walk_Forward_SmartRigArmature_f0024_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Cautious_Crouch_Walk_Forward_SmartRigArmature_f0027_p100_front.png`
- `Rifle_Aim_Turn_Right` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Rifle_Aim_Turn_Right_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Rifle_Aim_Turn_Right_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Rifle_Aim_Turn_Right_SmartRigArmature_f0004_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Rifle_Aim_Turn_Right_SmartRigArmature_f0011_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Rifle_Aim_Turn_Right_SmartRigArmature_f0022_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Rifle_Aim_Turn_Right_SmartRigArmature_f0022_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Rifle_Aim_Turn_Right_SmartRigArmature_f0032_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Rifle_Aim_Turn_Right_SmartRigArmature_f0039_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Rifle_Aim_Turn_Right_SmartRigArmature_f0043_p100_front.png`
- `Standing_Reload` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Standing_Reload_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Standing_Reload_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Standing_Reload_SmartRigArmature_f0008_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Standing_Reload_SmartRigArmature_f0020_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Standing_Reload_SmartRigArmature_f0040_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Standing_Reload_SmartRigArmature_f0040_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Standing_Reload_SmartRigArmature_f0059_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Standing_Reload_SmartRigArmature_f0071_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Standing_Reload_SmartRigArmature_f0079_p100_front.png`
- `Hit_Reaction` — contact sheet: `A01_ANIMATION_CONTACT_SHEETS\Hit_Reaction_SmartRigArmature_CONTACT_SHEET.png`.
  - `A01_ANIMATION_QC_SCREENSHOTS\Hit_Reaction_SmartRigArmature_f0000_p000_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Hit_Reaction_SmartRigArmature_f0004_p010_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Hit_Reaction_SmartRigArmature_f0010_p025_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Hit_Reaction_SmartRigArmature_f0020_p050_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Hit_Reaction_SmartRigArmature_f0020_p050_side.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Hit_Reaction_SmartRigArmature_f0029_p075_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Hit_Reaction_SmartRigArmature_f0035_p090_front.png`
  - `A01_ANIMATION_QC_SCREENSHOTS\Hit_Reaction_SmartRigArmature_f0039_p100_front.png`

## Errors and exceptions

- None.

## Required human review

- Inspect the generated contact sheets for cloth stretch, intersections, separation, silhouette changes, and equipment attachment.
- Review `Rifle_Aim_Turn_Right` and `Standing_Reload` specifically for rifle presence and grip/hand alignment; the current evidence does not clearly show a rifle, and weapon-specific compatibility is not inferred from the action name.
- Confirm any visual defects before final acceptance. A01 is not moved to the completed queue by this report.

## Reproducibility

- Script: `A01_ANIMATION_QC.py`
- Structured results: `A01_ANIMATION_QC_RESULTS.json`
- Inventory: `A01_ANIMATION_INVENTORY.csv`
- Defect log: `A01_ANIMATION_DEFECTS.md`
