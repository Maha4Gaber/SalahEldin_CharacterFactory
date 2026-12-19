# 3D Production Commands

Run commands from the repository root. In PowerShell, use `npm.cmd`.

## Non-billable controller checks

```powershell
npm.cmd run test:3d
npm.cmd run 3d:preflight -- --ids <CHARACTER_ID>
npm.cmd run 3d:estimate -- --ids <CHARACTER_ID> --operations image-to-3d,rigging,animation
npm.cmd run 3d:status
```

Use exact IDs supplied for the task; do not substitute a prior candidate.
Multi-ID estimates are partial and must not be treated as complete batch costs.

## Paid commands — current limitation

The following existing commands are **not a batch workflow**:

```powershell
npm.cmd run 3d:approve -- --request-id <REQUEST_ID> --phrase "<EXACT APPROVAL>"
npm.cmd run 3d:produce -- --request-id <REQUEST_ID>
```

The paid executor is hardcoded to A01. Do not invoke these for future batch
IDs. Batch-level approval and execution are blocked pending controller
generalization and fake-runner tests. No command in this plan update submitted
a Meshy task.
