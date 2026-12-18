DEVICE 1 — SAVE CURRENT PRODUCTION STATE & PREPARE HANDOFF

PROJECT: GAME CHARACTERS PRODUCTION

1. Your Mission

You are working on an existing Game Characters Production Project.

The user has manually paused image generation and wants to transfer all remaining AI production work to a second personal computer.

Your mission is to:

1. Preserve everything already completed.
2. Record the exact current production state.
3. Preserve all original prompts and generation specifications.
4. Prepare the project for continuation on the second computer.
5. Synchronize all verified changes with the existing GitHub repository.

IMPORTANT:

This is NOT a new project.
Do NOT restart production.
Do NOT change the established project plan.
Do NOT generate any new images.

The second computer will continue the existing production process.

---

2. STOP ALL IMAGE GENERATION

Image generation has already been paused by the user.

Therefore:

- Do not initiate any new image generation.
- Do not submit generation requests to any AI image service.
- Do not consume additional image-generation credits.
- Do not regenerate existing images.
- Do not modify approved image-generation prompts.
- Do not delete or overwrite existing images.

Your responsibility is now documentation, auditing, saving, and handoff preparation only.

---

3. RECOVER THE PROJECT'S AGREED CONTEXT

The project's decisions and overall workflow were developed through previous ChatGPT conversations in the user's Models project.

These conversations are NOT GitHub Copilot conversations.

The relevant project context includes:

- Game Characters Production (1).
- Game Characters Production (2).
- Character Master Catalog planning.
- The decision to identify and catalog all character types before generating their images.
- The revised production sequence.
- The image-generation workflow.
- The plan to use GitHub Copilot together with Meshy AI for 3D character modeling.
- Previously agreed character production requirements.
- Project documentation and instructions.

IMPORTANT SOURCE OF TRUTH:

The original ChatGPT conversations are not automatically accessible to you.

The user will provide the relevant project context through project documentation.

Use the existing repository files as your primary source for exact technical specifications and actual prompts.

Do not claim that you have read ChatGPT conversations unless their contents are explicitly available to you.

Do not invent missing decisions or prompts.

If a project decision cannot be verified from the available files, document it as requiring confirmation.

---

4. AUDIT THE EXISTING PROJECT

Inspect the complete existing GitHub repository and workspace.

Identify:

- Current project structure.
- Character Master Catalog.
- All character categories.
- Character IDs and naming conventions.
- Existing image-generation prompts.
- Image-generation settings.
- Generated images.
- Approved images.
- Rejected images.
- Pending images.
- Previous production logs.
- Current production plan.
- Existing 3D production documentation.
- Any partially completed tasks.

Inspect actual files rather than relying only on previous status descriptions.

Do not change the established folder structure unnecessarily.

---

5. CREATE A COMPLETE IMAGE INVENTORY

For every character, record:

- Character ID.
- Character name.
- Character category.
- Original prompt, if available.
- Generation settings.
- Existing image file path.
- Generation status.
- Review status.
- Approval status.
- Outstanding issues.

Use these statuses:

- NOT_STARTED
- IN_PROGRESS
- GENERATED
- REVIEW_PENDING
- APPROVED
- REJECTED
- FAILED

Important:

A generated image is not automatically an approved image.

A character must only be marked APPROVED if the available project records confirm approval.

If a generation was interrupted, preserve its current output and record the interruption.

Do not regenerate it.

---

6. PRESERVE ALL ORIGINAL PROMPTS

Collect all actual image-generation prompts available in the repository.

Preserve:

- Original prompt wording.
- Negative prompts.
- Character-specific instructions.
- Visual style instructions.
- Camera and composition requirements.
- Image dimensions and aspect ratios.
- Reference image requirements.
- Any other generation settings.

Create a prompt archive without changing the original wording.

Clearly distinguish:

- CONFIRMED_ORIGINAL_PROMPT
- PARTIALLY_RECOVERED_PROMPT
- MISSING_PROMPT
- UNVERIFIED_SETTINGS

Do not substitute newly written prompts for missing original prompts.

The second computer must be able to continue using the original specifications.

---

7. CREATE THE HANDOFF DOCUMENTATION

Create or update these files inside the existing repository, respecting the existing project folder structure.

A. PROJECT_CONTEXT.md

This file must contain the project's verified overall context and agreed workflow.

Include:

- Project purpose.
- Project scope.
- Character Master Catalog concept.
- Revised production sequence.
- Character classification system.
- Image-generation requirements.
- 3D modeling objectives.
- Meshy AI integration plan.
- Existing project decisions.
- Rules that must not be changed without user approval.

Do not invent information from inaccessible ChatGPT conversations.

Identify any missing context clearly.

B. PRODUCTION_STATE.json

Record the current verified production state:

- Project phase.
- Current task.
- Last completed character.
- Next incomplete character.
- Characters already generated.
- Characters approved.
- Characters awaiting review.
- Characters not started.
- Failed or interrupted tasks.
- Current prompt references.
- Current generation settings.
- Latest checkpoint timestamp.

C. CHARACTER_STATUS.csv

Create a complete character-by-character status inventory.

D. GENERATION_LOG.csv

Record every identifiable generation attempt and its associated output.

E. PROMPT_ARCHIVE.md

Store all recoverable original prompts and settings.

F. CHECKPOINT.md

Document:

- What has been completed.
- What remains.
- The exact stopping point.
- The next task.
- Any interrupted or unresolved operations.

G. DEVICE_WORKFLOW.md

Document the operational division:

DEVICE 1 — WORK COMPUTER:

- Project management.
- Character catalog management.
- Prompt preparation.
- Image review.
- Documentation.
- Planning and approval.

DEVICE 2 — PERSONAL COMPUTER:

- Heavy AI operations.
- Image generation.
- GitHub Copilot heavy tasks.
- Meshy AI.
- 3D modeling.
- Texturing.
- Animation-related production.

The two computers share the same GitHub repository but use different GitHub accounts.

Meshy AI uses the same account on both computers.

H. RESUME_INSTRUCTIONS.md

Write clear instructions for the second computer.

It must:

1. Read PROJECT_CONTEXT.md.
2. Read the original project documentation.
3. Read the Character Master Catalog.
4. Read all checkpoint files.
5. Inspect the actual existing images.
6. Recover the original prompts.
7. Verify the last completed character.
8. Identify the next incomplete task.
9. Continue the existing process without restarting.

---

8. GITHUB SYNCHRONIZATION

Before making changes:

- Check the current Git branch.
- Check git status.
- Inspect uncommitted changes.
- Preserve unrelated work.
- Do not delete files.
- Do not reset the repository.
- Do not force-push.
- Do not overwrite newer changes.

After preparing the documentation:

1. Verify all new files.
2. Verify that existing images remain intact.
3. Commit the checkpoint changes using a clear commit message.
4. Push to the correct existing branch if safe.
5. Confirm the commit is visible on GitHub.

If there are synchronization conflicts, report them instead of forcing an overwrite.

Never commit API keys, credentials, or private account information.

---

9. FINAL VALIDATION

Before declaring the handoff ready, verify:

- No new images were generated.
- All existing images are preserved.
- All character IDs are preserved.
- All recoverable original prompts are archived.
- The current production status is recorded.
- The next incomplete character is identified.
- The project context is documented.
- The handoff instructions are complete.
- All changes are synchronized with GitHub.

---

10. FINAL REPORT TO THE USER

Provide a detailed report containing:

1. Confirmation that image generation remains paused.
2. Total characters in the catalog.
3. Total generated images.
4. Total approved images.
5. Total pending review.
6. Total characters not started.
7. Total failed or interrupted tasks.
8. Last completed character ID.
9. Next incomplete character ID.
10. List of all created or updated files.
11. Confirmation that original prompts were preserved.
12. Missing project information, if any.
13. GitHub branch and checkpoint commit.
14. Confirmation that the second computer can access the saved checkpoint.

IMPORTANT FINAL RULE:

Do not resume production on this computer.

Do not initiate image generation.

Your task ends only after the current project state has been safely documented and synchronized with GitHub.

The second computer must continue from this exact checkpoint without restarting completed work or changing previously approved specifications.
