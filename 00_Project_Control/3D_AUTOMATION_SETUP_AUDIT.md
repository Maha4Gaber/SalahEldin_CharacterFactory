# 3D Automation Setup Audit

**Audit date:** 2026-12-19
**Scope:** Setup and integration audit
**Paid Meshy requests during audit:** None

## Project and queue state

- Current plan: Phase 5 is active; reference production is paused.
- Master Catalog contains 139 records.
- The reference completed queue contains 42 entries with existing approved images and matching SHA-256 values.
- The 3D active queue contains the same 42 eligible characters.
- Reference production has 97 unfinished characters: 64 active and 33 deferred.
- The 3D deferred and completed queues are empty.
- Three existing GLBs are retained under `meshy/generations/`; they are not overwritten or treated as approved v3 outputs.

## Runtime and Meshy

- Node.js `v26.15.0`; npm `10.8.2`.
- Official Meshy CLI `1.2.0` is installed globally as `meshy.cmd`; the native executable is available.
- `meshy doctor` passes locally.
- OAuth device-code authentication is valid with the default profile.
- Live credit balance: 1,455 credits total (1,240 monthly; 215 permanent).
- Node 26 ran CLI version, doctor, authentication, balance, catalog, and dry-run commands successfully. Paid generation/download compatibility is not verified until a task is explicitly approved.
- The A01 T2.5/N1 endpoint dry-run did not expose an estimated-credit field. The 15-credit project snapshot remains display-only; the controller keeps approval blocked until an exact live estimate is available.

## Existing automation

- The repository now has `package.json`, `scripts/3d-production.mjs`, tests, a project config, VS Code tasks, and approval/request documentation.
- No paid Meshy task was launched during setup.
- No credentials or secret values were stored in project files.
- The VS Code task catalog only exposes controller commands and Blender launch; no unrestricted Meshy auto-approval was configured.
- The 3D production controller has 8 passing non-billable tests.

## Final setup conclusion

The setup phase is complete. Meshy CLI, authentication, live balance, catalog, and A01 asset preflight are verified. Exact live T2.5/N1 approval cost is not yet exposed by the endpoint dry-run response, and animation catalogs/action IDs are absent. Paid execution remains blocked until explicit production approval and a verified exact estimate.
