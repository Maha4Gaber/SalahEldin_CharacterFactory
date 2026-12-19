# 3D Production Commands

Run all commands from the repository root.

## Non-billable setup commands

```powershell
npm.cmd run test:3d
npm.cmd run 3d:preflight -- --ids EGY_1948_INFANTRY_SOLDIER_A01
npm.cmd run 3d:status
```

## Future estimate and approval

```powershell
npm.cmd run 3d:estimate -- --ids EGY_1948_INFANTRY_SOLDIER_A01 --operations image-to-3d
npm.cmd run 3d:estimate -- --ids EGY_1948_INFANTRY_SOLDIER_A01 --operations image-to-3d,rigging,animation
npm.cmd run 3d:approve -- --request-id <REQUEST_ID> --phrase "APPROVE COST: 15 FOR: EGY_1948_INFANTRY_SOLDIER_A01"
npm.cmd run 3d:produce -- --request-id <REQUEST_ID>
npm.cmd run 3d:validate -- --request-id <REQUEST_ID>
npm.cmd run 3d:report -- --request-id <REQUEST_ID>
```

The setup controller intentionally makes `3d:produce` stop with a paid-production-blocked error. No model, rig, or animation is submitted.
