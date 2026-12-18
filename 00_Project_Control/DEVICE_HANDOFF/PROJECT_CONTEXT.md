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
- Exact AI image dimensions, aspect ratio, negative prompt and tool configuration are not confirmed in repository files.
- Mission/level/cutscene roster remains missing; mission links are pending.
