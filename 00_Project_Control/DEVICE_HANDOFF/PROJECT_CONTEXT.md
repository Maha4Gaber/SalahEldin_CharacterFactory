# PROJECT_CONTEXT.md

## Verified project

- Project: **Salah El-Din: The Untold Generation**
- Timeline: 1948–2011.
- Purpose: catalog and produce historically informed game characters, with 2D reference approval before 3D production.
- Master catalog: 139 candidate records in `00_Project_Control/Character_Master_List.json`, Markdown and XLSX forms.
- Technical target: hybrid modular characters, Optimized Realism, Blender, Meshy AI, GLB/glTF export, Three.js / React Three Fiber.

## Verified workflow

1. Master Character Catalog and stable, version-free Character IDs.
2. Individual character selection from the Active Queue.
3. Historical research and confidence-labeled Character Brief.
4. Present visual description and prompt; wait for explicit prompt approval.
5. Generate only one reference version at a time.
6. Present the image; accept only explicit APPROVE as final reference approval.
7. Update catalog/queue/selection/progress records and advance to the next active character.
8. Do not start Meshy, Blender, GLB QC or game integration until the complete reference scope is complete and 3D is explicitly re-authorized.

## Fixed visual rules

- Historically informed concept art, not impossible exact reconstruction.
- Separate VERIFIED, SUPPORTED APPROXIMATION, PLAUSIBLE INTERPRETATION and UNKNOWN details.
- Future references keep arms slightly away from the torso.
- Never present approximations as verified facts or invent rank insignia, unit badges, medals, weapon models or equipment.
- Preserve rejected, superseded and deferred versions; never overwrite approved references.

## 3D state

- `Character_3D_Production_Queue.json` is LOCKED.
- Existing A01 and NCO Meshy records are historical; no GLB received or new 3D work started.
- Meshy is manual/image-to-3D in the documented workflow.
- Blender and game integration require actual asset inspection and user approvals.

## Fixed naming rules

- Stable Character ID contains no version number.
- Asset filenames contain versions: `CHARACTER_ID_REFERENCE_vNNN.png`, `CHARACTER_ID_GENERATION_vNNN.glb`.
- Explicit prompt approval precedes generation; explicit image approval precedes final reference status.
- Each character requires individual START; queue membership is not individual authorization.

## Missing/unverified context

- Original ChatGPT conversations are not available in this environment; they were not read or reconstructed.
- The original image-generation tool settings and separate negative prompts are not confirmed. For the newly generated child reference, the tool defaults and observed 1024 × 1536 output are recorded in its brief and generation log; they are not verified original settings for other characters.
- Mission/level/cutscene roster remains missing; mission links are pending.

## Latest handover — 2026-12-19

- `CIV_EGY_1948_CHILD_A01` reference v001 and its newly prepared prompt were explicitly approved. The character's visual historical details remain unverified.
- The user selected SKIP for all four 1956, all four 1967, and all four 1973 Egyptian background-civilian candidates before research. All twelve are deferred, remain in selected scope, and require new START decisions after RETURN; no briefs, prompts, or images were created.
- `CIV_EGY_1973_MEDICAL_VOLUNTEER_A01` is complete: attempt 001 failed; attempt 002 generated v001, which the user approved as-is. The PNG is saved in the project reference folder and its SHA-256 is verified. REF-1973-005 supports broad medical-service context only; candidate-specific visual details are unverified.
- The user selected SKIP for `CIV_EGY_1973_TRANSPORT_WORKER_A01`, `CIV_EGY_1979_1989_MARKET_WORKER_A01`, and `CIV_EGY_1979_1989_TRANSPORT_WORKER_A01` before research; all are deferred and require START after RETURN.
- The user STARTED and approved the prompts for `CIV_EGY_1990_2011_MARKET_WORKER_A01`, `CIV_EGY_1990_2011_TRANSPORT_WORKER_A01`, and `CIV_EGY_1990_2011_YOUTH_A01`; all three v001 images were explicitly approved and recorded in the Reference Completed Queue. The user skipped `CIV_ISR_1967_MALE_ADULT_A01` before research. The user STARTED `CIV_ISR_1967_FEMALE_ADULT_A01` and requested two separate variants under the same ID (hijab and no head covering); both prompts await explicit approval, and each image must be reviewed separately. No image has been generated.
- Record updates from 2026-12-19 are local and unsynchronized. Consult `CHECKPOINT.md` and `RESUME_INSTRUCTIONS.md` for the precise next action. The Excel catalog is read-only because an organizational sensitivity label is required; it was not changed, and no label was applied. The 3D queue remains locked.
