# 3D Terminal Permissions

Do not enable unrestricted terminal auto-approval. Do not add global allowlists or allow arbitrary shell commands.

The safest VS Code configuration is **Manual permissions**. In a future approved production session, the available choices are:

- Review every terminal command.
- Save approval only for the exact controller command printed by this setup.
- Save approval only in the current workspace.
- Never save approval for `meshy`, shell, PowerShell, `npm exec`, Node, Python, Blender, or arbitrary scripts independently.

No VS Code setting, task, or workspace file can grant operating-system-level credentials or permit secrets to be inspected.

## Proposed exact commands

```text
npm.cmd run 3d:preflight -- --ids EGY_1948_INFANTRY_SOLDIER_A01
npm.cmd run 3d:estimate -- --ids EGY_1948_INFANTRY_SOLDIER_A01 --operations image-to-3d
npm.cmd run 3d:produce -- --request-id <REQUEST_ID>
npm.cmd run 3d:status -- --request-id <REQUEST_ID>
npm.cmd run 3d:validate -- --request-id <REQUEST_ID>
npm.cmd run 3d:report -- --request-id <REQUEST_ID>
```

Use Manual permissions until the user explicitly enables a narrower saved approval. The setup has not enabled automatic terminal execution.
