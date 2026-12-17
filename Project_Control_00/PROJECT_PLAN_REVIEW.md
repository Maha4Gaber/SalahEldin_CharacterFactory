# Project Plan Review

**Review status:** Initial review complete  
**Authoritative workflow:** `Project_Control_00/Project_Plan _v2.md`  
**Related catalog:** `Project_Control_00/Character_Master_Catalog.md`

## Understanding of the approved workflow

The project is a character production pipeline for *SALAH EL-DIN: THE UNTOLD GENERATION*, covering 1948–2011 and targeting optimized realism, reusable base bodies with period-specific variants, GLB delivery, Blender quality control, and Three.js / React Three Fiber integration.

The required sequence is:

1. Audit the workspace and report environment limitations.
2. Build the master character inventory, including distinct character IDs, reusable body types, historical outfit variants, priorities, and mission/event relevance.
3. Stop for the user's explicit approval of the catalog.
4. Research approved characters and prepare evidence-backed briefs and image prompts.
5. Generate and review reference images one character at a time, never bypassing the user's decision.
6. Organize approved references; the user performs Meshy generation manually.
7. Inspect received GLBs, keep automated and visual checks distinct, and preserve originals.
8. Repair only in separate versions, then require historical, technical, visual, and user approval before final approval.
9. Test approved assets in the game integration environment.

The master catalog, active queue, deferred queue, and completed queue are separate concepts. Characters must not be announced for production or acted on before the user selects an action. Deferral and removal from the current scope do not delete catalog records or history.

## Documents reviewed

- `Project_Control_00/Project_Plan _v2.md` — read in full; authoritative phase sequence and production rules.
- `Project_Control_00/Character_Master_Catalog.md` — read in full; initial categories, naming examples, metadata fields, and catalog-completion rules.
- `Project_Control_00/Prompt.md` — inspected; operational master prompt covering audits, production stages, and character selection/queue rules.
- `Project_Plan_v1_ARCHIVE.md` — inspected as historical context only.
- `PROJECT_BRIEF.md` — inspected; establishes technical and historical constraints, but retains an older workflow.
- `SALAH_EL_DIN_Character_Production_User_Guide.md` — inspected; practical reference-image, Meshy, Blender, QC, and integration guidance.
- `PROMPT_LIBRARY.md` — inspected; indexes prompts in the user guide and reiterates reference-image constraints.
- `project_config/character_schema.json`, `project_config/project_settings.json`, `project_config/naming_rules.md` — inspected; existing data contract, tool configuration, and naming rules.
- `research/source_register.csv` and `research/historical_periods/1948/EGY_1948_INFANTRY_SOLDIER_A01_v001.yaml` — inspected; existing research leads and one draft character specification.
- `.vscode/tasks.json` — inspected; contains a Blender launch task configured for a specific local executable path.

## Conflicts and interpretation

`Project_Plan_v1_ARCHIVE.md`, `PROJECT_BRIEF.md`, and the user guide describe the former setup/research/prototype-first workflow. The archive even records a first prototype and a reported Phase 1 closure. Those statements are historical context, not authorization to skip the v2 inventory and its approval gate. Under v2, no character research, reference generation, or modeling begins until the complete master catalog is approved.

The v2 document is stored as `Project_Plan _v2.md` (space before `_v2`) rather than the commonly expected `Project_Plan_v2.md`, and is under `Project_Control_00/` rather than the plan's illustrated `00_Project_Control/`. This review preserves the existing names and paths; it does not rename or copy files.

There are also format/naming differences between the catalog, schema, naming rules, and existing draft. For example, catalog examples distinguish the stable character ID from file version suffixes, while the schema's `asset_id` pattern requires a trailing `_vNNN`; the current YAML stores `EGY_1948_INFANTRY_SOLDIER_A01_v001` as its `asset_id`. Resolve this contract before bulk database creation.

## Current gate

Phase 0 findings are documented in the accompanying workspace audit. The 139-record Phase 1 catalog was approved by the user on 2026-12-17. The user selected START and approved the Phase 2 brief for continued research for `EGY_1948_INFANTRY_SOLDIER_A01`. Reviewed primary photos do not establish this candidate's outfit; a secondary uniform transcription is only a probable lead for a corporal variant. The image prompt remains on hold. The mission/event roster remains missing, so all candidate mission links are explicitly pending. No images or character models were generated or edited. Phase 3 remains unauthorized.
