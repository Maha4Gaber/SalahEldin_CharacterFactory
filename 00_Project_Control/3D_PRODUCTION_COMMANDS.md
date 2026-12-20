# 3D Production Commands

Run commands from the repository root. In PowerShell, use `npm.cmd`.

## Local, non-billable batch checks

```powershell
npm.cmd run test:batch
npm.cmd run batch:preflight -- --batch-id BATCH-20261219-001
npm.cmd run batch:estimate -- --batch-id BATCH-20261219-001
npm.cmd run batch:status -- --batch-id BATCH-20261219-001
```

The 16-ID manifest has 14 eligible and two excluded IDs. All 14 Meshy
workflows completed for 483 credits under the 816-credit cap; the approval is
consumed and the live balance is 921. Blender 3.6 QC completed: 63/63 action
IDs mapped and passed automated checks, while all 14 characters require
visual review. Check `batch:status` for per-character report paths.
Current generated reports are:

- `00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.json`
- `00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.csv`
- `00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.md`
- `00_Project_Control/3D_Batch_Requests/BATCH-20261219-001/`

## Live balance, authorization, and paid operations

The original live balance was 1,404 credits; post-production live balance is
921. The approval for the exact eligible subset has been consumed. Do not run
`batch:resume` to launch more paid operations without new explicit approval.
Never use A01's `3d:approve` or `3d:produce` commands for this batch. QC
reports are local and do not accept characters or authorize Git/LFS delivery.

## Separate Git/LFS delivery

The delivery plan, approval, and `batch:deliver` command are separate from
production approval. Delivery has not been authorized or run. Local
delivery-authorization and remote-verification records are ignored by Git;
post-push verification does not mutate the approved manifest or production
authorization files.
