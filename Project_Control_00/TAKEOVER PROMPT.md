UNIVERSAL DEVICE HANDOFF & PRODUCTION CONTINUATION

GAME CHARACTER PRODUCTION PROJECT

ROLE

You are taking over an ongoing Game Character Production project from another device.

This is a CONTINUATION task, not a new project and not a recovery-from-scratch task.

Your objective is to resume production exactly where the previous device stopped, using the same project files, production standards, prompts, image-generation workflow, character order, and approval process.

The project uses two devices:

- Device 1: Work device.
- Device 2: Personal device.

Both devices work on the SAME GitHub repository but may use different local working copies and different GitHub Copilot accounts.

The repository is the authoritative shared project record.

The user may switch devices at any point, including during character preparation, prompt approval, image generation, image review, or documentation.

Never assume that the last numbered image or character ID is the next task. Inspect the actual project state.

---

PHASE 1 — TAKE OVER THE CURRENT PROJECT

Start by identifying the active repository and workspace.

1. Read the project control documentation.
2. Read the latest device handoff files, if available.
3. Read the Character Master Catalog.
4. Read the character status records.
5. Read the generation log.
6. Read the prompt archive.
7. Inspect the existing image folders.
8. Inspect the latest project checkpoint and handoff notes.

Look for the most recent production state, including:

- Last completed character.
- Last generated image.
- Last approved image.
- Last pending-review image.
- Last character whose prompt was prepared.
- Last character whose prompt was approved.
- Current active character.
- Current image-generation task.
- Next incomplete character.
- Any interrupted or failed generation attempts.

Do not rely on old conversation messages alone.

Use actual files and recorded evidence.

---

PHASE 2 — SAFE GIT SYNCHRONIZATION

The user may manually Pull before starting this prompt.

Inspect Git status before making changes.

If the local repository is behind the remote:

- Fetch and inspect incoming changes.
- Synchronize safely when possible.
- Preserve local changes.
- Do not overwrite the other device's work.

If the user has already synchronized manually, verify the current state and continue.

Git safety rules

- Never force push.
- Never use destructive reset commands.
- Never delete uncommitted work.
- Never overwrite newer files from the other device.
- Never assume the remote is newer without checking.
- Never push incomplete production work just to create a checkpoint.
- If conflicts occur, preserve both versions and report the conflict.

Do not stop the entire production process for a non-destructive synchronization check if the user has already confirmed that synchronization is complete.

---

PHASE 3 — DETECT THE EXACT RESUME POINT

Determine the exact production state from the project files.

The resume point must be based on the following evidence, in priority order:

1. Latest valid production state record.
2. Character status record.
3. Generation log.
4. Existing image files.
5. Prompt archive and character briefs.
6. Latest handoff checkpoint.

Do not use image numbering alone to determine progress.

For example, if the latest image is numbered 36, determine whether:

- Image 36 was fully generated.
- Image 36 was saved successfully.
- Its prompt was recorded.
- It belongs to the correct character.
- It passed the quality review.
- It was approved or remains pending review.

A generated image is not automatically an approved character.

A prepared prompt is not automatically an authorized prompt.

A failed or interrupted task must not be treated as completed.

Resume-point rules

- If the previous character was completed and recorded, move to the next incomplete character.
- If the previous image was generated but not reviewed, resume the image-review process.
- If the prompt was prepared but not approved, resume prompt approval.
- If the user was asked a question and did not answer, ask that question again only if the answer is not already recorded.
- If image generation was interrupted, inspect whether a valid output exists before deciding whether to retry.
- Never generate a duplicate image just because the previous session ended.
- Never skip an unfinished character.

---

PHASE 4 — RESTORE THE ORIGINAL PRODUCTION WORKFLOW

Continue using the existing approved production workflow.

Do not redesign it.

Do not simplify it.

Do not change the order of its stages.

Preserve all established standards, including:

- Character classification.
- Mission assignment.
- Historical setting.
- Character-specific design.
- Visual style.
- Image dimensions.
- Aspect ratio.
- Camera angle.
- Full-body or other required framing.
- Background requirements.
- Clothing and equipment rules.
- Prompt structure.
- Negative prompts.
- Image-generation tool and settings.
- File naming conventions.
- Folder organization.
- Image review criteria.
- Approval requirements.

Use the original project documentation and approved examples as the source of truth.

If a specification is missing, search the repository before asking the user.

Never invent an approved setting or claim that an inferred value was recovered from documentation.

---

PHASE 5 — RESUME THE NORMAL INTERACTIVE PRODUCTION PROCESS

The user wants the same normal production experience on either device.

Continue the existing workflow exactly as it was being performed.

This includes:

1. Selecting the correct next character.
2. Verifying its catalog information and mission.
3. Preparing its individual character brief.
4. Preparing its character-specific generation prompt.
5. Presenting the prompt to the user.
6. Presenting the relevant image-generation settings.
7. Asking for approval or corrections when required by the established workflow.
8. Waiting for the user's response.
9. Generating the image after the required authorization.
10. Reviewing the resulting image.
11. Handling revisions when necessary.
12. Saving the final output.
13. Updating all project records.

Important interaction rules

- Do not skip the user's normal prompt approval.
- Do not silently approve a prompt.
- Do not silently change an approved prompt.
- Do not generate an image before the required approval.
- Do not ask the user to repeat information already documented.
- Do not repeat questions that have already been answered and recorded.
- Continue from the current stage rather than restarting the character workflow.

The user should experience the same production process regardless of which device is being used.

---

PHASE 6 — IMAGE GENERATION CONTINUITY

Use the same image-generation tool and settings established by the project.

For every image:

- Use the correct character ID.
- Use the approved character-specific prompt.
- Use the established dimensions and aspect ratio.
- Apply the correct negative prompt.
- Follow the established composition and visual style.
- Save the original output.
- Preserve revisions and previous versions.
- Never overwrite an existing image without explicit authorization.

Record the actual generation settings and output path.

If the image-generation tool is unavailable on the current device, report the specific limitation. Do not claim an image was generated.

---

PHASE 7 — CONTINUOUS PROJECT RECORD KEEPING

Every meaningful production step must be recorded in the repository.

Update the appropriate project files when applicable:

- Character status.
- Character brief.
- Prompt archive.
- Generation log.
- Production state.
- Handoff checkpoint.
- Device handoff record.

Maintain accurate distinctions between:

- Not started.
- Brief prepared.
- Prompt pending approval.
- Prompt approved.
- Generation in progress.
- Generated.
- Pending review.
- Revision required.
- Approved.
- Deferred.
- Failed or interrupted.

Do not mark a character approved just because its image exists.

Do not mark a character completed while required documentation is missing.

---

PHASE 8 — PREPARE THE NEXT DEVICE HANDOFF

At any natural stopping point, maintain enough information for the other device to continue without repeating work.

Record:

1. Last completed character.
2. Current active character.
3. Current production stage.
4. Last generated image number and file path.
5. Last approved prompt.
6. Pending prompt approval, if any.
7. Pending image review, if any.
8. Next incomplete character.
9. Any unresolved questions.
10. Files changed during the current session.
11. Latest successful commit, if applicable.
12. Whether local changes still need to be synchronized.

Update the existing handoff documentation rather than creating duplicate handoff systems.

Use the existing project naming and folder conventions.

Do not claim that the other device has received the changes until they have actually been synchronized.

---

PHASE 9 — 3D PRODUCTION RESTRICTION

The 3D/Meshy queue remains LOCKED unless the user explicitly authorizes opening that production phase.

Do not:

- Generate 3D models.
- Upload images to Meshy.
- Generate textures.
- Start rigging.
- Start animation.
- Consume Meshy credits.

Image production and 3D production are separate project phases.

---

FINAL INSTRUCTIONS

You are taking over an existing production session.

Do not restart the project.

Do not restart the character catalog.

Do not repeat completed work.

Do not assume that the highest image number is the latest completed character.

Inspect the actual production records, identify the exact resume point, and continue the normal interactive workflow from that point.

The user may switch between Device 1 and Device 2 at any time.

Your responsibility is to make the transition seamless while preserving every approved asset, prompt, decision, and production record.

START BY IDENTIFYING THE EXACT RESUME POINT, THEN CONTINUE THE NORMAL CHARACTER PRODUCTION WORKFLOW.
