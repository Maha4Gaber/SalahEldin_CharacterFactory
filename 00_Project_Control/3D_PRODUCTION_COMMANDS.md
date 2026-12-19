# 3D Production Commands

Run commands from the repository root. In PowerShell, use `npm.cmd`.

## Local, non-billable batch checks

```powershell
npm.cmd run test:batch
npm.cmd run batch:preflight -- --batch-id BATCH-20261219-001
npm.cmd run batch:estimate -- --batch-id BATCH-20261219-001
npm.cmd run batch:status -- --batch-id BATCH-20261219-001
```

The current 16-ID manifest is blocked: 0/16 are production-ready and its
estimate has unknown costs. Local preflight and estimate do not call Meshy.
Current generated reports are:

- `00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.json`
- `00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.csv`
- `00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.md`
- `00_Project_Control/3D_Batch_Requests/BATCH-20261219-001/`

## Live balance, authorization, and paid operations

`batch:balance` performs a live Meshy balance check; it was not run during this
update. Do not run it until costs are complete and the user wants a live
balance check. `batch:authorize` and `batch:produce` are also blocked until
preflight and costing are ready and the user supplies the exact batch
authorization. Never use A01's `3d:approve` or `3d:produce` commands for this
batch.

## Separate Git/LFS delivery

The delivery plan, approval, and `batch:deliver` command are separate from
production approval. Delivery has not been authorized or run. Local
delivery-authorization and remote-verification records are ignored by Git;
post-push verification does not mutate the approved manifest or production
authorization files.
