# GitHub Synchronization Workflow

No remote synchronization or push was performed during the Project Plan v4
update.

## Before a future delivery

1. Confirm the exact approved delivery scope and branch.
2. Inspect `git status --short --branch`; preserve unrelated work.
3. Fetch only after the user authorizes synchronization, then inspect upstream
   commits and divergence before merging or rebasing.
4. Review the exact staged diff; run relevant tests and `git diff --check`.
5. Confirm binary paths use the intended Git LFS attributes and that quota and
   upload limits are adequate.
6. Never force-push or rewrite history as part of routine delivery.
7. Push only after explicit delivery authorization for the selected commit and
   remote branch.

The cached `main...origin/main` status from the v4 audit is not a fresh remote
check; the remote's current state remains unverified.
