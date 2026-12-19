# 3D Budget Approval Policy

## Estimate flow

1. Run `npm.cmd run 3d:preflight -- --ids <CHARACTER_ID>`.
2. Run `npm.cmd run 3d:estimate -- --ids <CHARACTER_ID> --operations image-to-3d,rigging,animation`.
3. Review the exact Character IDs, operations, live dry-run costs, snapshot costs, balance, uncertainties, and request ID.
4. Approve only the one estimate with the exact phrase:

```text
APPROVE COST: <CREDITS> FOR: <CHARACTER_ID1,CHARACTER_ID2>
```

For example:

```text
APPROVE COST: 15 FOR: EGY_1948_INFANTRY_SOLDIER_A01
```

## Approval rules

- One approval is bound to one estimate and one request ID.
- Character IDs must exactly match the estimate.
- Operations must exactly match the estimate.
- Amount must exactly match the estimated total.
- Estimates expire after 60 minutes.
- Changing the estimate invalidates it.
- An old approval cannot authorize another request.
- The approval can never exceed the approved credit amount.

The setup controller does not execute paid tasks. Even after approval, a future full production activation must verify balance, task state, and re-estimate the exact operations.
