# Autonomous Batch 3D Production Workflow

**Version:** 4.2
**Current state:** The exact 16-ID manifest has 14 eligible and two excluded
IDs. All 14 Meshy workflows completed for 483 credits under the 816-credit
authorization, which is consumed. The post-production live balance is 921.
Blender 3.6 QC verified all 63 actions; all 14 characters require visual
review and none is completed.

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
before submitting anything new. For a CLI create response without a usable
task ID, correlate the recorded submission time and operation key with the
local Meshy operation journal, then verify the exact task through the read-only
task API. Confirm resource, endpoint, task type, input/parent IDs, action IDs,
credits, and state before attaching it to the checkpoint. A timeout, missing
response, or missing file is not proof that a paid task failed. Pause on
uncertain status; never resubmit automatically.

## Current batch gate

The 16-ID preflight found 14 production-ready characters and two blockers.
The 14 authorized workflows used 483 of the 816-credit ceiling, leaving 333
credits of unused authorization and 921 credits in the account. The two
blocked IDs remain excluded without substitution. Blender QC matched 63/63
actions, with seven samples per action, and recorded no hard failures or
geometry flags. All 14 states are `NEEDS_VISUAL_REVIEW`; review the saved
reports/contact sheets before any acceptance. The authorization is consumed
and does not authorize retries, new production, or another batch.
