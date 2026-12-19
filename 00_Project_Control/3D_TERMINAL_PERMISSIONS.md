# 3D Terminal Permissions

Do not enable unrestricted terminal auto-approval, global allowlists, or
arbitrary shell commands.

Use **Manual permissions**. Review each command and approve only the exact
non-billable or explicitly authorized controller invocation needed in the
current workspace. Do not save approval for `meshy`, PowerShell, `npm exec`,
Node, Python, Blender, or arbitrary scripts independently.

No VS Code setting or workspace task grants OS credentials or permission to
inspect secrets. Do not request or expose passwords, API keys, or access
tokens.

## Current controller commands

`npm.cmd run test:3d`, preflight, estimate, status, validate, and report are
local controller operations. The exact syntax is documented in
`3D_PRODUCTION_COMMANDS.md`.

The current `3d:produce` path is paid and A01-specific. Do not run it for a
future batch. Batch production remains blocked until a batch-bound approval
mechanism and tested executor are implemented. The future batch phrase in
`BATCH_AUTHORIZATION_POLICY.md` is not accepted by the current CLI.
