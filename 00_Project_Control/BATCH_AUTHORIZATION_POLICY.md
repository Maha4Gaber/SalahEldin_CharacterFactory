# Batch Production Authorization Policy

No approval is active in the v4 manifest.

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

The current controller does **not** implement this format. Do not pass this
phrase to `3d:approve` or treat it as accepted until a tested batch controller
implements and verifies the binding.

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
