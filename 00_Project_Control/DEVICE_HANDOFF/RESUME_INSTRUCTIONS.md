# RESUME_INSTRUCTIONS.md

## Current handover — 2026-12-18T21:30:54+02:00

1. The source device recorded an HTTPS authentication failure. Restore Git authentication there and safely push the local handover commits; confirm they reached the shared remote before opening the same repository on the other device and pulling it safely.
2. Open an implementation-capable Agent session and send `Project_Control_00/TAKEOVER PROMPT.md`.
3. Read `CHECKPOINT.md` and verify the child reference is already approved. Do not regenerate it.
4. Ask for individual START for `CIV_EGY_1956_MALE_ADULT_A01` (catalog position 43). The prior START question was interrupted and unanswered. After START, prepare that character's own research, brief and prompt; obtain explicit prompt approval before generation and separate image approval afterward.
5. Preserve the two deferred pending-review images and the deferred military-police prompt. Return them to review only after the user authorizes RETURN.
6. Keep 3D and Meshy locked. Do not upload or generate 3D assets.

**Device 2 update, 2026-12-18:** `CIV_EGY_1948_CHILD_A01` reference v001 is explicitly approved. The next candidate is `CIV_EGY_1956_MALE_ADULT_A01`, awaiting individual START. See `CHECKPOINT.md` and the child character brief for details and limitations. The instructions and stopping checkpoint below describe the earlier handoff.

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
