# Meshy Integration Status

**Audit date:** 2026-12-19  
**Integration:** Official Meshy CLI / API v2  
**Generation launched during audit:** No

## Local workspace audit

- The `meshy` executable was not found on PATH.
- `npm.cmd list -g meshy-cli --depth=0` reported an empty global package entry.
- `MESHY_API_KEY` is not set in the current process environment.
- Authentication status is **not verified**. Without the CLI, no Meshy auth-status command was run; a stored browser sign-in cannot be inferred from environment variables.
- No password or API secret was requested or displayed.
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

No Meshy task IDs, paid jobs, or credit debits were created during this plan update. Failed, timed-out, or uncertain jobs must be reconciled before asking about or attempting a retry.

## Official references

- [Meshy CLI](https://docs.meshy.ai/en/api/cli)
- [Image to 3D API v2](https://docs.meshy.ai/en/api/v2/image-to-3d)
- [Models](https://docs.meshy.ai/en/api/v2/models)
- [Pricing](https://docs.meshy.ai/en/api/pricing)
- [Rigging API v2](https://docs.meshy.ai/en/api/v2/rigging)
- [Rigging Check API v2](https://docs.meshy.ai/en/api/v2/rigging-check)
- [Animation API v2](https://docs.meshy.ai/en/api/v2/animation)
