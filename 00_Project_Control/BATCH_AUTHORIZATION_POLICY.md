# Batch Production Authorization Policy

No production or delivery approval is active in the v4 manifest. The batch
controller now implements the approval binding described here, but the current
16-character estimate is unknown and therefore cannot be authorized.

## Required approval record

A future approval must bind all of the following:

- Stable batch ID and SHA-256 of the immutable batch manifest.
- Exact ordered Character ID list.
- Exact per-character operation list and verified configuration version.
- Maximum credit amount, balance evidence timestamp, and estimate expiry.
- A literal user confirmation. Proposed format:

```text
APPROVE BATCH: <BATCH_ID> CREDITS: <MAXIMUM> FOR: <CHARACTER_ID1,CHARACTER_ID2>
```

Use `npm.cmd run batch:authorize` only after every required cost is verified,
the manifest-bound estimate is current, a fresh balance record is available,
and the user has supplied the exact phrase. The current A01 `3d:approve`
command is separate and must not be used for batch authorization.

## Safety rules

- This document, the earlier A01 approval, and any inferred intent do not
  authorize paid work.
- Approval is invalid if the manifest, IDs, costs, operations, action IDs, or
  configuration changes.
- The approved maximum is a hard stop, not an estimate target.
- Unknown costs, uncertain task state, or potential overrun block or pause
  production.
- Never retry, purchase credits, change subscriptions, or exceed the approved
  scope automatically.
- No Git push is authorized by a production-only approval unless delivery is
  explicitly included.
- Batch tests use a fake runner only. They do not prove that a real Meshy CLI
  task request is supported or authorize a live task.
