# RESUME_INSTRUCTIONS.md

1. Pull the `main` branch and verify the checkpoint commit.
2. Read `00_Project_Control/DEVICE_HANDOFF/PROJECT_CONTEXT.md`.
3. Read the current Project Plan v2 and `00_Project_Control/Production_Progress.md`.
4. Read Character Master Catalog JSON, Markdown and XLSX files.
5. Read `PRODUCTION_STATE.json`, `CHECKPOINT.md` and `Character_Active_Queue.json`.
6. Inspect all existing PNG references and verify SHA-256 values against `GENERATION_LOG.csv`.
7. Verify the last approved character and next active character.
8. Do not regenerate or modify approved images.
9. Wait for the user to choose START/SKIP/MODIFY/PRIORITY/REMOVE for the next character.
10. Do not start image generation until prompt approval and separately await image approval.
11. Do not start 3D work; `Character_3D_Production_Queue.json` remains LOCKED.

## Exact stopping checkpoint

- Last completed character: `CIV_EGY_1948_OLDER_ADULT_A01`.
- Next incomplete character: `CIV_EGY_1948_CHILD_A01`.
- 139 catalog records; 34 approved; 7 deferred; 98 active; 40 reference PNG files currently present.
- Next status: NOT_STARTED, awaiting individual START.
