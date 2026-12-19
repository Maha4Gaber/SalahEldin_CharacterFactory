# Autonomous Batch 3D Production Workflow

**Version:** 4.1
**Current state:** Controller implemented and fake-tested; the recorded
16-character batch is blocked by preflight. No paid task or live balance query
has been performed.

## Batch lifecycle

1. Use only the exact, ordered Character IDs in the approved batch manifest.
   The current manifest is `BATCH-20261219-001`; do not infer IDs from queue
   membership or substitute variants.
2. Run local preflight per ID. Verify catalog membership, approved reference
   and hash, brief, source-register coverage, queue eligibility, configuration,
   and no-overwrite output paths.
3. Configure each character only with verified Meshy settings, prices, rig
   type, and action IDs. Unknown or unsupported required settings block costing.
4. Produce a complete estimate with operation costs, uncertainty, optional
   charges, retry exposure, and fresh balance evidence before approval.
5. Require explicit approval bound to the exact manifest, ordered IDs,
   per-character operations, and maximum credits.
6. Execute one character at a time. Persist each task ID, status, cost, and
   output before proceeding. Pause on uncertain task state or budget risk.
7. Download to a new versioned path, validate outputs, run Blender 3.6 QC, and
   present evidence. Fake-runner tests do not establish real Meshy CLI
   compatibility.
8. Continue after a confirmed isolated failure only when remaining task states
   and costs are certain. Never automatically retry a paid operation.
9. Move only QC-passed, user-accepted characters to Completed. Never start the
   next batch automatically.
10. Prepare Git/LFS delivery separately. Require a second exact plan-hash
    approval. Local-only delivery authorization and remote-verification files
    are ignored by Git; production files and the approved manifest remain
    unchanged after push.

## Resume behavior

Resume from the manifest and per-character status. Reconcile stored task IDs
before submitting anything new. A timeout, missing response, or missing file is
not proof that a paid task failed. Pause on uncertain status and request
direction; never resubmit automatically.

## Current batch gate

The 16-ID preflight found 14 approved references with matching checksums and
14 active entries, but **0 characters are production-ready**. All profiles
still need verified rig/action configuration, seven entries have source
register gaps, and two IDs fail catalog/queue/reference checks. The estimate
total is unknown and no live balance has been checked. Resolve these blockers
and produce a complete estimate before considering any production approval.
