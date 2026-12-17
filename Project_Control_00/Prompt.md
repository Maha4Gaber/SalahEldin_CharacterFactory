PROJECT WORKFLOW UPDATE — COMPLETE ALL CHARACTER REFERENCE IMAGES BEFORE 3D PRODUCTION

This is an official workflow update for the SALAH EL-DIN: THE UNTOLD GENERATION project.

1. NEW PRIMARY OBJECTIVE

Our immediate objective is to complete the approved 2D reference-image library for ALL characters selected in the Active Queue before starting any 3D model production.

We will work on characters sequentially, one character at a time.

The user approves each character's visual description, image prompt, and final reference image.

After the user approves a character's final reference image, automatically prepare and present the next character for approval.

Do not wait for a new project-level instruction after every completed character. The user's approval of the current character authorizes you to proceed to the next character's preparation, NOT to bypass that next character's approval gates.

2. MANDATORY CHARACTER-BY-CHARACTER WORKFLOW

For each character, follow these steps:

STEP A — ANNOUNCE THE NEXT CHARACTER

Present:

- Character ID
- Character Name
- Nationality
- Historical Year / Period
- Faction
- Category
- Role
- Short Description
- Reason for Inclusion
- Production Priority
- Current Status

Wait for the user's START / APPROVE instruction before beginning work on that character.

STEP B — HISTORICAL RESEARCH

Research the character using available reliable sources.

Apply the HISTORICALLY INFORMED CONCEPT ART policy.

Classify visual details as:

- VERIFIED
- SUPPORTED APPROXIMATION
- PLAUSIBLE INTERPRETATION
- UNKNOWN

Do not block concept production merely because direct photographic evidence is incomplete.

Never fabricate historical facts, citations, insignia, ranks, weapons, or equipment.

STEP C — PREPARE THE VISUAL DESCRIPTION AND PROMPT

Prepare a complete visual description and image-generation prompt.

Show the user:

1. Historical context.
2. Verified visual details.
3. Approximated visual details.
4. Unknown or omitted details.
5. Complete image-generation prompt.

Wait for explicit user approval before generating the image.

STEP D — GENERATE THE REFERENCE IMAGE

After approval:

- Generate the image using the available image-generation tool.
- Save it in the correct character folder.
- Use the established filename and versioning convention.
- Preserve previous versions.
- Record the image filename, version, and SHA-256 checksum.
- Update the Character Brief and Source Register where necessary.

STEP E — USER IMAGE APPROVAL

Present the generated image for review.

The user can respond:

- APPROVE: Accept the image as the official reference and mark the character REFERENCE_APPROVED.
- MODIFY: Revise the image according to the user's feedback and present a new version.
- REJECT: Do not approve the image; prepare a corrected alternative.
- DEFER: Move the character to the Deferred Queue without deleting its work or records.

Only an explicit APPROVE response makes the reference image final.

STEP F — AUTOMATIC NEXT CHARACTER

After final image approval:

1. Update the JSON, Markdown, and Excel catalog.
2. Update the Active Queue.
3. Update the Completed Reference Queue.
4. Update Production Progress.
5. Update the Character Selection Log.
6. Verify filenames, IDs, and checksums.
7. Announce the next character.
8. Present its character information and wait for user approval.

Continue this cycle until all characters in the Active Queue have approved reference images.

3. QUEUE AND STATUS MANAGEMENT

Keep the following queues separate:

- MASTER CATALOG: All potential characters.
- ACTIVE QUEUE: Characters selected for reference-image production.
- DEFERRED QUEUE: Characters postponed by the user.
- REFERENCE COMPLETED QUEUE: Characters whose reference images are approved.
- 3D PRODUCTION QUEUE: Must remain inactive until the entire reference-image phase is complete.

Use explicit character statuses, including:

- NOT_STARTED
- RESEARCH_IN_PROGRESS
- PROMPT_PENDING_APPROVAL
- IMAGE_GENERATION_PENDING
- IMAGE_GENERATED_PENDING_REVIEW
- REVISION_REQUIRED
- REFERENCE_APPROVED
- DEFERRED

Never mark a character complete simply because an image was generated.

4. STRICT 3D PRODUCTION LOCK

Until every character in the Active Queue has an approved reference image:

DO NOT:

- Generate any Meshy 3D model.
- Start Blender modeling or cleanup.
- Perform GLB quality control as part of the new production workflow.
- Export new production-ready 3D assets.
- Start game-engine integration.

Existing legacy GLB files must be preserved and must not be treated as newly approved production assets.

The 3D Production Queue must remain LOCKED.

5. REFERENCE IMAGE COMPLETION REPORT

When all Active Queue characters have approved images, generate a report containing:

- Total Active Queue characters.
- Total approved reference images.
- Deferred characters.
- Rejected or pending images.
- Missing images.
- Duplicate IDs or filenames.
- Checksum validation results.
- Folder and file organization validation.
- Remaining unresolved issues.

Do not claim completion if any Active Queue character is missing an approved image.

6. FINAL GATE

After the complete reference-image library is finished:

STOP.

Present the completion report and request the user's explicit approval to begin the 3D production phase.

Do not automatically start Meshy, Blender, or GLB production.

7. CURRENT CHARACTER

The following character is already reference-approved:

EGY_1948_INFANTRY_SOLDIER_A01

Its approved image is:

EGY_1948_INFANTRY_SOLDIER_A01_REFERENCE_v001.png

Do not regenerate or modify this approved image unless explicitly requested.

Preserve its existing records, folders, source register, and checksum.

8. FIRST ACTION

Read the current project plan, catalog, queues, and production progress.

Verify that EGY_1948_INFANTRY_SOLDIER_A01 is recorded as REFERENCE_APPROVED.

Then identify the next eligible character in the Active Queue.

Present that character to the user and wait for approval to start.

Do not start 3D production.
