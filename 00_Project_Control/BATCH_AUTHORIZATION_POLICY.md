# Batch Production Authorization Policy

Production approval for the exact eligible subset of `BATCH-20261219-001` has
been consumed. The authorization covered 14 eligible IDs up to 816 credits;
actual spend was 483 credits. The post-production live balance is 921 credits.
The 483-credit estimate and original 1,404-credit balance remain pre-production
evidence. Git/LFS delivery and any further paid production are not authorized.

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

- Only the exact recorded batch authorization authorizes paid work; this
  document, the earlier A01 approval, and inferred intent do not.
- Approval is invalid if the manifest, IDs, costs, operations, action IDs, or
  configuration changes.
- The approved maximum is a hard stop, not an estimate target.
- Unknown costs, uncertain task state, or potential overrun block or pause
  production.
- Never retry, purchase credits, change subscriptions, or exceed the approved
  scope automatically.
- No Git push is authorized by a production-only approval unless delivery is
  explicitly included.
- Batch tests use a fake runner. Real task records are reconciled individually
  against the CLI journal and remote task API; neither tests nor this policy
  authorize work outside the recorded scope.
