# GitHub and Git LFS Delivery Policy

## Current audit

- Branch: `main`; worktree was clean at the v4 audit.
- `origin` is configured, but no fetch was made. Cached upstream status is not
  proof of current remote state.
- Git LFS `3.0.1` is installed.
- `.gitattributes` now tracks GLB, Blender, FBX, and common image binaries with
  LFS for future Git operations.
- No existing asset history was rewritten or migrated. Existing assets remain
  ordinary Git objects unless explicitly migrated in a separately approved
  change.
- No commit, fetch, pull, push, or remote synchronization was performed for
  this update.

## Delivery rules

1. Keep generated binaries and large visual evidence under LFS; keep JSON,
   Markdown, CSV, scripts, and reports as ordinary text.
2. Check `git status`, `git diff --check`, tracked-file sizes, and LFS
   attributes before staging.
3. Never stage credentials, tokens, local Meshy config, temporary files, or
   unreviewed output.
4. Never rewrite existing history to retrofit LFS as part of routine
   production.
5. Before any push, fetch and inspect the remote, confirm branch and
   non-fast-forward state, review the exact staged diff and LFS objects, and
   obtain the separate explicit delivery authorization.
6. A production budget approval alone does not authorize GitHub delivery.

## LFS limits

Confirm the repository/organization LFS quota and upload limits before a large
batch. If LFS availability or quota is uncertain, stop before staging or
uploading binaries and report the exact issue.
