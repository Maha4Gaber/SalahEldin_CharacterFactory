# RESUME_INSTRUCTIONS.md

## Current handover — 2026-12-19T15:22:35+02:00

1. Read `CHECKPOINT.md` and `PRODUCTION_STATE.json`. `CIV_EGY_1948_CHILD_A01` remains approved; do not regenerate it.
2. The user selected SKIP for all four 1956, all four 1967, and all four 1973 Egyptian background-civilian candidates before research. All twelve are recorded as deferred and remain in scope; do not prepare briefs or prompts unless they are returned and receive new START decisions.
3. `CIV_EGY_1973_MEDICAL_VOLUNTEER_A01` is complete: attempt 001 failed, the user authorized a retry, approved v001 as-is, and the verified PNG is saved in the project reference folder. REF-1973-005 supports broad medical-service context only; candidate-specific visual details are unverified.
4. The 2026-12-19 record changes are local and unsynchronized. Safely synchronize them before continuing on another device; do not claim the shared repository has received them.
5. Preserve the two deferred pending-review images and other deferred work. Return them only after the user authorizes RETURN.
6. Keep 3D and Meshy locked. Do not upload or generate 3D assets.

The user selected SKIP for `CIV_EGY_1973_TRANSPORT_WORKER_A01`, `CIV_EGY_1979_1989_MARKET_WORKER_A01`, and `CIV_EGY_1979_1989_TRANSPORT_WORKER_A01` before research; all are deferred and require START after RETURN. The user STARTED `CIV_EGY_1990_2011_MARKET_WORKER_A01` and `CIV_EGY_1990_2011_TRANSPORT_WORKER_A01`; both prompts and reference v001 images were explicitly approved and recorded in the Reference Completed Queue. The user STARTED and approved the exact prompt and reference v001 for `CIV_EGY_1990_2011_YOUTH_A01`; it is recorded as REFERENCE_APPROVED. The user selected SKIP for `CIV_ISR_1967_MALE_ADULT_A01` before research, so it remains deferred at NOT_STARTED. The user STARTED `CIV_ISR_1967_FEMALE_ADULT_A01` and requested two separate variants under the same ID (hijab and no head covering); both prompts await explicit approval, and each image must be reviewed separately. Do not generate either image before approval.

**Historical handover, 2026-12-18:** The child reference was explicitly approved, and the male civilian candidate awaited START. The user later selected SKIP for that candidate; use the current checkpoint above.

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
