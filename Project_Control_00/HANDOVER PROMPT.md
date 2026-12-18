UNIVERSAL PRODUCTION HANDOVER

GAME CHARACTER PRODUCTION PROJECT

SAVE, CHECKPOINT & TRANSFER TO THE OTHER DEVICE

ROLE

You are currently working on the Game Character Production project.

The user is about to stop working on this device and continue later on another device.

Your task is to safely save the complete current production state and prepare a reliable handover so the next device can continue exactly where this session stopped.

This is a HANDOVER task, NOT a new production task.

The current device may be either Device 1 or Device 2.

Never assume which device is the primary device.

The other device may have a different GitHub Copilot account but uses the same GitHub repository.

---

PHASE 1 — IDENTIFY THE EXACT CURRENT STATE

Inspect the current project and identify:

1. Last fully completed character.
2. Current active character.
3. Current production stage.
4. Last generated image number.
5. Last generated image file path.
6. Last approved image.
7. Last approved prompt.
8. Any prompt awaiting user approval.
9. Any image awaiting review.
10. Any revision currently in progress.
11. Next incomplete character in catalog order.
12. Any unanswered user questions.
13. Any interrupted or failed operations.

Determine whether the current character is:

- Not started.
- Brief preparation.
- Prompt preparation.
- Prompt awaiting approval.
- Prompt approved.
- Generation in progress.
- Image generated.
- Pending review.
- Revision required.
- Approved.
- Deferred.
- Failed or interrupted.

Do not infer completion from image numbering alone.

Inspect the actual files and project records.

---

PHASE 2 — PRESERVE ALL CURRENT WORK

Before stopping:

- Save all open project files.
- Save all completed character briefs.
- Save all prepared prompts.
- Save all approved prompts.
- Save all generated images.
- Preserve all image revisions.
- Preserve all approved references.
- Update the generation log.
- Update character status records.
- Update production state.
- Preserve any pending review information.

Do not delete files.

Do not overwrite existing images.

Do not discard unsaved changes.

Do not regenerate completed work.

If an image-generation operation is still running, do not start another generation. Determine whether the existing operation can finish safely. If it cannot, record its exact status and inspect for partial output.

---

PHASE 3 — UPDATE THE HANDOVER RECORD

Update the existing handoff documentation under:

"00_Project_Control/DEVICE_HANDOFF/"

Use the existing project structure and naming conventions.

Update the appropriate existing files, including:

- PROJECT_CONTEXT.md
- PRODUCTION_STATE.json
- CHARACTER_STATUS.csv
- GENERATION_LOG.csv
- PROMPT_ARCHIVE.md
- CHECKPOINT.md
- DEVICE_WORKFLOW.md
- RESUME_INSTRUCTIONS.md

Do not create duplicate handoff systems if these files already exist.

The handover record must contain:

A. Production checkpoint

- Date and time of handover.
- Current device identifier if available.
- Current branch.
- Latest commit hash.
- Working-tree status.
- Files changed during this session.

B. Character checkpoint

- Last completed character ID.
- Current active character ID.
- Current production stage.
- Next incomplete character ID.
- Catalog position.

C. Image checkpoint

- Last generated image number.
- Exact image file path.
- Character ID associated with the image.
- Image-generation status.
- Image review status.
- Whether a revision is pending.

D. Prompt checkpoint

- Last approved prompt.
- Current prompt file path.
- Any pending prompt approval.
- Any unresolved prompt questions.
- Actual generation settings used.

E. Pending actions

Write exact instructions for the next device.

Examples:

- Continue reviewing image 36.
- Continue from prompt approval for character X.
- Resume the interrupted generation task after checking for existing output.
- Start preparing the next incomplete character.

Never leave vague instructions such as "continue production."

---

PHASE 4 — VERIFY PROJECT INTEGRITY

Verify that:

- All generated images referenced in the log exist.
- All approved image paths exist.
- Character IDs remain unchanged.
- No duplicate character records were introduced.
- Existing approved assets are preserved.
- Pending-review characters are not marked approved.
- The next character is correctly identified.
- The handover files agree with the actual production state.

Do not change production decisions merely to make records appear consistent.

Report any discrepancy.

---

PHASE 5 — GIT CHECKPOINT AND TRANSFER

Inspect Git status.

If the working tree is clean:

- Confirm the latest commit.
- Verify whether it is already synchronized with the remote.

If there are safe, complete documentation or production changes:

1. Review the exact changed files.
2. Stage only the relevant project files.
3. Create a descriptive checkpoint commit.
4. Push to the existing remote branch if synchronization is safe.

Never use:

- Force push.
- Destructive reset.
- Unnecessary branch switching.
- Blind overwrite.
- Commands that discard another device's work.

If there are conflicts or uncertain remote changes:

- Do not force synchronization.
- Preserve all local work.
- Explain exactly what the user needs to do manually.

Do not claim that the other device can see the latest work until the changes have actually reached the remote repository.

---

PHASE 6 — FINAL HANDOVER REPORT

When finished, provide a concise report containing:

HANDOVER STATUS

- Handover completed or blocked.
- Current branch.
- Latest local commit.
- Remote synchronization status.
- Working-tree status.

PRODUCTION STATUS

- Last completed character.
- Current active character.
- Last generated image.
- Current production stage.
- Next incomplete character.

PENDING WORK

- Exact task for the next device.
- Pending prompt approvals.
- Pending image reviews.
- Unresolved questions.
- Any interrupted operations.

NEXT DEVICE INSTRUCTIONS

Clearly state:

1. Open the same repository on the other device.
2. Pull the latest remote changes.
3. Open the project in an implementation-capable Agent session.
4. Send the saved UNIVERSAL DEVICE HANDOFF & PRODUCTION CONTINUATION prompt.
5. Continue from the exact recorded checkpoint.

---

IMPORTANT RESTRICTIONS

This task is only for saving and handing over the current work.

Do not start a new character.

Do not generate a new image just because the user is stopping.

Do not approve pending images automatically.

Do not start Meshy or 3D production.

Do not consume Meshy credits.

Keep the 3D queue LOCKED unless the user has separately authorized that phase.

Do not close the session until the handover report is ready.

FINAL COMMAND

SAVE EVERYTHING.

UPDATE THE HANDOVER RECORD.

VERIFY THE CURRENT PRODUCTION CHECKPOINT.

SYNCHRONIZE SAFELY WITH THE SHARED REPOSITORY WHEN POSSIBLE.

PREPARE THE NEXT DEVICE TO CONTINUE WITHOUT REPEATING ANY COMPLETED WORK.

STOP PRODUCTION AND WAIT FOR THE NEXT DEVICE.

The user will continue using the UNIVERSAL DEVICE HANDOFF & PRODUCTION CONTINUATION prompt on whichever device is opened next.
