# Meshy Integration Status

> **v4 audit addendum (2026-12-19):** The account authentication and balance
> values recorded in the historical sections below were not rechecked for this
> plan update and must not be treated as current. `meshy.cmd doctor` passed
> local checks, but returned `login_ready: null` and `api_ready: null`; live
> checks were skipped. No balance was queried and no Meshy task was launched.
> Use `meshy.cmd` in PowerShell; the `meshy.ps1` shim is blocked by the current
> execution policy.

**Audit date:** 2026-12-19  
**Integration:** Official Meshy CLI / API v2  
**Generation launched during audit:** No

## Historical local workspace audit — earlier setup

- Official Meshy CLI `1.2.0` is installed globally and detected by the controller.
- Node.js `26.15.0` ran CLI version, doctor, authentication, balance, catalog, and dry-run commands successfully. The CLI documentation tests Node 22 and 24; generation/download compatibility under Node 26 remains unverified until a paid task is approved.
- `meshy doctor` passed local setup checks.
- OAuth/browser device-code authentication is **valid** with the default profile.
- Live credit balance: **1,455** (1,240 monthly; 215 permanent).
- No password, API key, access token, or credential-store contents were requested or stored in project files.
- Existing local Meshy output: 3 GLB files under `meshy/generations/`; none is the planned A01 output path. Do not treat legacy GLBs as approved production deliverables.

## Current official options reviewed

Official documentation recommends the following pair for a game character intended for rigging and animation:

- Geometry model: `meshy-t2.5` (Smart Topology triangle mesh).
- Texture model: `meshy-n1` (reference-image-based base-color texturing).
- Output: GLB.
- Suggested starting `target_polycount`: 15,000 triangles; Meshy documents a 100–30,000 range for T2.5.
- N1 texture output is 2K base color; PBR maps and 4K/8K options are not supported with N1.

This is a candidate configuration for review, not a locked account-specific run setting. Image-to-3D is documented at 15 credits for T2.5 with N1 texture. Rigging is 5 credits and includes walking/running clips. One library animation costs 3 credits; estimate additional chosen actions individually. Final cost depends on the exact request and current account pricing.

For rigging, Meshy documents a 380,000-triangle maximum, requires the character to face +Z for `model_url`, and supports biped/quadruped types. The Rigging Check endpoint can evaluate whether the successful generated task is riggable. A model's eligibility remains unknown until a model exists and the check/QC are completed.

For animations, the v2 library endpoint is `GET /openapi/v2/animations/library` and costs no credits. Use only action IDs returned by that endpoint and confirm `rig_type`. An `action_ids` request allows at most 10 unique IDs.

## Safe setup and approvals

The official CLI documentation specifies installation with `npm install -g meshy-cli`, verification with `meshy --version` and `meshy doctor`, and interactive account login with `meshy auth login`. The login is a browser device-code flow; it does not require sharing a password. Installation and authentication are separate checks. Do not install or authenticate on the user's behalf without an explicit setup request; do not start a paid task without explicit approval for that task.

No Meshy task IDs, paid jobs, or credit debits were created during this integration setup. Failed, timed-out, or uncertain jobs must be reconciled before asking about or attempting a retry.

## Setup verification — 2026-12-19

- CLI installation: official Meshy CLI `1.2.0`.
- Local diagnostics: `meshy doctor` passed.
- Authentication: OAuth device-code login succeeded for the default profile.
- Live balance: 1,455 credits total (1,240 monthly; 215 permanent).
- A01 asset preflight: catalog record, approved reference, SHA-256, brief, and source register pass.
- A01 output target: `characters/egyptian/EGY_1948_INFANTRY_SOLDIER_A01/Generation/EGY_1948_INFANTRY_SOLDIER_A01_GENERATION_v001.glb` is available and no existing file is overwritten.
- A01 T2.5/N1 endpoint dry-run: valid request and no task submission, but the response did not expose an estimated-credit field.
- Generic `meshy make --dry-run` returned a 30-credit estimate for its default M7/4K PBR request. That estimate is not substituted for the controller's T2.5/N1 request.
- Published project snapshot remains 15 credits for T2.5/N1 and is display-only until a live exact estimate succeeds.
- No credits were spent and no Meshy generation, rigging, animation, subscription, or credit-purchase operation was launched.

## First-target cost verification — EGY_1990_2011_INFANTRY_SOLDIER_A01

- Approved reference and SHA-256 pass preflight.
- Character Brief and `research/source_register.csv` source `REF-1990S-001` pass.
- No GLB exists in the character folder; v001 source target is available.
- Exact Image-to-3D config: `meshy-t2.5`, `meshy-n1`, 15,000 target triangles, GLB.
- Confirmed official Image-to-3D price: 15 credits.
- Confirmed official Rigging Check price: 1 credit.
- Confirmed official biped rigging price: 5 credits.
- Live biped action IDs for a basic infantry package: 0 Idle, 30 Casual Walk, 14 Run 2.
- Confirmed official animation price: 3 credits per action, 9 credits for this 3-action package.
- Core package: 29 credits; package plus rigging check: 30 credits.
- Live balance: 1,455; remaining: 1,426 core / 1,425 with rigging check.
- Exact live T2.5/N1 dry-run did not report an estimate field, so no request-bound approval was created.

## First-target cost verification — EGY_1990_2011_INFANTRY_SOLDIER_A01

- CLI: `1.2.0`; doctor passed; OAuth authenticated; live balance `1,455` credits.
- Character preflight: pass; reference checksum, brief, source register, and v001 output path pass.
- Image-to-3D exact dry-run configuration: `meshy-t2.5`, `meshy-n1`, GLB, 15,000 triangles.
- Official current price: 15 credits.
- Rigging check: 1 credit.
- Biped rigging: 5 credits.
- Verified animation package: action IDs `0`, `30`, `14` for Idle, Casual Walk, and Run 2; three actions × 3 credits = 9 credits.
- Core package total: 29 credits.
- Core package plus rigging check: 30 credits.
- Remaining balance with core package: 1,426 credits.
- Remaining balance with rigging check: 1,425 credits.
- No paid Meshy request was submitted and no production approval was created.

## Expanded 10-action package — review only

The live biped library confirms action IDs `0,30,559,14,509,404,524,585,170,178` for the 10-package review. Official standalone pricing gives 30 animation credits for the package, 15 generation, 5 rigging, and 1 optional Rigging Check.

Published standalone totals:

- Core generation + rigging + 10 animations: 50 credits.
- Plus Rigging Check: 51 credits.

The user's manual workflow result was 30 credits for a complete model, rigging, and 10 animations. This is recorded as character-specific calibration evidence only. It is not independently verified by task or transaction records, is not a guarantee of future cost, and is not used as a universal price.

Live Meshy task history contains no API task records for the target, and no target GLB exists. Therefore the 30-credit result cannot be reconciled to operation-specific transactions at this stage.

## Official references

- [Meshy CLI](https://docs.meshy.ai/en/api/cli)
- [Image to 3D API v2](https://docs.meshy.ai/en/api/v2/image-to-3d)
- [Models](https://docs.meshy.ai/en/api/v2/models)
- [Pricing](https://docs.meshy.ai/en/api/pricing)
- [Rigging API v2](https://docs.meshy.ai/en/api/v2/rigging)
- [Rigging Check API v2](https://docs.meshy.ai/en/api/v2/rigging-check)
- [Animation API v2](https://docs.meshy.ai/en/api/v2/animation)
