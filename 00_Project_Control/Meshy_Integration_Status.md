# Meshy Integration Status

**Audit date:** 2026-12-19  
**Integration:** Official Meshy CLI / API v2  
**Generation launched during audit:** No

## Local workspace audit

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

## Official references

- [Meshy CLI](https://docs.meshy.ai/en/api/cli)
- [Image to 3D API v2](https://docs.meshy.ai/en/api/v2/image-to-3d)
- [Models](https://docs.meshy.ai/en/api/v2/models)
- [Pricing](https://docs.meshy.ai/en/api/pricing)
- [Rigging API v2](https://docs.meshy.ai/en/api/v2/rigging)
- [Rigging Check API v2](https://docs.meshy.ai/en/api/v2/rigging-check)
- [Animation API v2](https://docs.meshy.ai/en/api/v2/animation)
