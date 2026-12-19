# Batch Recovery and Resume Policy

## Persistent state

Keep the immutable batch manifest, per-character state, task IDs, last
confirmed remote state, operation costs, checksums, output versions, QC
evidence, and error details in the request directory. Write a checkpoint after
each confirmed operation and before moving to the next character.

## Resume rules

- Re-read the manifest and verify its hash before resuming.
- Reconcile every submitted Meshy task using its stored task ID before any new
  request.
- Resume only from a confirmed state. A timeout, missing response, or missing
  file is not proof of failure.
- If a paid task's state is uncertain, pause the entire batch and ask for
  direction. Never resubmit automatically.
- If a character fails with a confirmed non-billable/local error, record it
  and continue only if remaining operations and budget remain certain.
- If remaining credits could exceed the approved maximum, stop before the next
  paid operation.
- Do not overwrite or delete outputs while recovering; select a new version
  path.
- Do not move a character to Completed during recovery until all QC and user
  acceptance gates pass.

## Controller limitation

The current controller does not yet implement this batch recovery contract.
This policy is not permission to run `3d:produce` for arbitrary IDs. Complete
and test controller generalization before any paid batch.
