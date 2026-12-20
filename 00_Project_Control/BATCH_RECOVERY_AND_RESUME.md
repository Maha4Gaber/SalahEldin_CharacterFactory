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

## Reconciled live task recovery

The current batch has exercised live recovery. For
`EGY_1973_AIR_DEFENSE_CREW_A01`, the first Image-to-3D CLI call returned a v2
envelope that initially hid the task ID from the controller. Recovery matched
the recorded submission time and operation key to the accepted local CLI
journal entry, then verified the same task through `tasks get`. The existing
task was attached to the checkpoint and downloaded; it was not resubmitted.

The subsequent animation response exposed API task type `animate`, while the
controller was expecting the CLI command label `animations`. The accepted
operation was again matched by timestamp, endpoint, operation ID, task ID,
authorized action IDs, and rig task ID. The parser now validates the API
response type and has regression coverage. The task was polled/downloaded by
its existing ID; no duplicate was created.

All 14 eligible characters' Meshy workflows completed successfully for 483
credits. Their 56 task IDs and verified animation input IDs are stored in the
checkpoint; both previously recovered submissions were reused by task ID and
not duplicated. Blender QC found 63/63 expected actions and all characters
remain `NEEDS_VISUAL_REVIEW`; the live post-production balance is 921 credits.
The authorization is consumed, so do not resume paid production. Preserve the
two excluded IDs. Do not use the A01-specific `3d:produce` command for
arbitrary IDs.
