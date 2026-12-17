PHASE 1 EXECUTION PROMPT

MASTER CHARACTER INVENTORY

SALAH EL-DIN: THE UNTOLD GENERATION

You are now authorized to begin PHASE 1: MASTER CHARACTER INVENTORY.

Read and follow these authoritative documents:

- Project_Plan_v2.md
- Character_Master_Catalog.md
- PROJECT_PLAN_REVIEW.md
- WORKSPACE_AUDIT.md
- CHARACTER_CATALOG_AUDIT.md
- IMPLEMENTATION_ROADMAP.md

The latest project plan and user instructions are authoritative.

IMPORTANT: Your authorization is ONLY for Phase 1. Do not start image generation, Meshy generation, Blender processing, or 3D modeling.

1. MAIN OBJECTIVE

Build a comprehensive and organized Master Character Catalog covering ALL possible character types that may appear in:

SALAH EL-DIN: THE UNTOLD GENERATION

Historical timeline: 1948–2011.

The catalog must include:

- Egyptian military personnel.
- Israeli military personnel.
- British military personnel when historically relevant.
- Civilians of relevant nationalities.
- Police and security personnel.
- Medical and emergency personnel.
- Historical real-life personalities.
- Fictional story characters.
- Playable characters.
- Allies and enemies.
- NPCs.
- Background and crowd characters.
- Cinematic and cutscene characters.
- Supporting and minor characters.

Do not limit the catalog to playable characters or combat units.

2. EXPAND THE CATALOG SYSTEMATICALLY

Do not simply copy the initial category list.

Expand it into a structured inventory.

For every faction and character category, examine:

- Different military branches.
- Different ranks and roles.
- Different ages and body types.
- Different historical periods.
- Different uniforms and equipment.
- Different civilian professions.
- Different environmental and background roles.
- Special characters required by narrative scenes.

Avoid unnecessary duplication.

Separate reusable base character types from historically distinct variants.

3. HISTORICAL PERIOD ORGANIZATION

Organize character candidates according to the relevant historical periods between 1948 and 2011.

Do not assume that every character category existed in the same form throughout this timeline.

For every candidate, record:

- Relevant year or period.
- Nationality.
- Faction.
- Role.
- Historical context.
- Evidence or reference requirements.
- Historical confidence.

Use these confidence labels:

VERIFIED
PROBABLE
UNVERIFIED
NEEDS_RESEARCH

Never invent historical facts, ranks, insignia, uniforms, weapons, or equipment.

4. STORY AND MISSION SCOPE

The workspace currently has no complete mission, level, or story-event roster.

Do not invent missions or claim that a character is required by a confirmed mission.

Instead, classify every candidate using:

- HISTORICALLY_RELEVANT: Supported by the historical period.
- NARRATIVE_CANDIDATE: Potentially useful for storytelling.
- BACKGROUND_CANDIDATE: Potential environmental or crowd character.
- MISSION_LINK_PENDING: Needs confirmation against the game mission roster.
- CONFIRMATION_REQUIRED: Needs a decision from the user.

Create a separate list of missing narrative information that would help connect the character catalog to actual missions.

Do not block the entire inventory process because the mission roster is missing.

5. STABLE CHARACTER ID SYSTEM

Resolve the naming convention conflict.

Use a permanent Character ID that does NOT contain a version number.

Example:

EGY_1948_INFANTRY_PRIVATE_A01

The version number must be part of the asset filename, not the Character ID.

Example:

EGY_1948_INFANTRY_PRIVATE_A01_REFERENCE_v001.png

EGY_1948_INFANTRY_PRIVATE_A01_GENERATION_v001.glb

A new image or model version must never create a new Character ID unless the character itself is genuinely different.

Document the naming convention and update the relevant naming rules only after checking for conflicts.

Preserve all existing IDs and historical records.

6. CHARACTER DATABASE FIELDS

Each individual character candidate must have:

1. Character ID
2. Character Name
3. English Name
4. Nationality
5. Historical Year
6. Historical Period
7. Faction
8. Main Category
9. Subcategory
10. Role
11. Rank, if applicable
12. Gender
13. Approximate Age Range
14. Body Type
15. Historical Context
16. Outfit Requirements
17. Headwear Requirements
18. Footwear Requirements
19. Equipment Requirements
20. Weapon Requirements, if applicable
21. Historical Confidence
22. Reference Research Status
23. Story / Mission Link Status
24. Character Reusability
25. Production Priority
26. Current Scope Status
27. Character Production Status
28. Notes

Use explicit unknown or pending values rather than inventing missing information.

7. PRODUCTION PRIORITY

Assign a preliminary priority:

P0: Essential for establishing the initial playable/story experience.

P1: Important recurring or major characters.

P2: Supporting characters and common NPCs.

P3: Background, crowd, and low-frequency characters.

PENDING: Priority cannot be established without more story information.

These are planning priorities only, not final production approvals.

Do not begin producing characters based on priority.

8. CHARACTER VARIANTS AND REUSABILITY

For every candidate, determine whether it should be:

- A unique character.
- A reusable base character.
- A historical outfit variant.
- An equipment variant.
- A head/face variant.
- A crowd/background variation.
- A special historical personality.

Do not create separate full character models for every minor clothing or equipment difference when a modular approach is suitable.

However, do not merge historically distinct appearances into one inaccurate model.

9. REQUIRED OUTPUT FILES

Create and maintain these deliverables:

Inside 00_Project_Control:

1. Character_Master_List.xlsx
2. Character_Master_List.json
3. Character_Master_List.md
4. Character_Production_Priority.md
5. Character_Variant_Matrix.md
6. Historical_Period_Matrix.md
7. Mission_Link_Pending.md
8. Character_ID_Naming_Standard.md

Also create or initialize:

9. Character_Active_Queue.json
10. Character_Deferred_Queue.json
11. Character_Completed_Queue.json
12. Character_Selection_Log.md
13. Production_Progress.md

Use consistent IDs and data across all formats.

Do not create fake or placeholder character records merely to inflate the catalog.

10. CHARACTER SELECTION SYSTEM

After building the catalog, prepare it for user-controlled production.

The catalog and active production queue must remain separate.

MASTER CATALOG:
All possible character candidates.

ACTIVE QUEUE:
Characters selected by the user for current production.

DEFERRED QUEUE:
Characters postponed by the user.

COMPLETED QUEUE:
Characters whose current approved workflow has been completed.

Before working on any individual character, announce:

- Character ID.
- Character Name.
- Nationality.
- Historical Period.
- Faction.
- Category.
- Role.
- Short description.
- Production priority.
- Reason for inclusion.
- Current status.

Wait for the user's selection.

Supported commands:

START: Begin work on this character.

SKIP: Postpone this character without deleting it.

PRIORITY: Request that the character be moved earlier.

MODIFY: Let the user change its information.

REMOVE FROM CURRENT SCOPE: Exclude it from the current production scope without deleting the catalog record.

RETURN: Bring back a previously deferred character.

Never start a character's image production without explicit user approval.

11. FIRST BATCH SELECTION

Once the catalog is complete:

Do NOT automatically begin researching or generating images for every character.

First, present the user with:

1. Total number of individual catalog records.
2. Breakdown by faction.
3. Breakdown by historical period.
4. Breakdown by character category.
5. Breakdown by priority.
6. Number of records needing historical research.
7. Number of records needing mission confirmation.
8. Potential duplicate or variant relationships.
9. Any unresolved naming or data issues.

Then show the first character candidate for production.

The user must be able to START, SKIP, MODIFY, PRIORITY, or REMOVE FROM CURRENT SCOPE.

Do not process the next character until the current selection is resolved.

12. STRICT PHASE BOUNDARY

At the end of Phase 1:

- Save all files.
- Validate IDs.
- Check for duplicates.
- Check database consistency.
- Report missing data.
- Report unresolved historical questions.
- Report any limitations.
- Update Production_Progress.md.

Do not:

- Generate reference images.
- Create Meshy prompts for immediate execution.
- Generate 3D models.
- Run Blender model processing.
- Start GLB quality control.
- Modify existing model assets.

Those tasks belong to later phases.

13. FINAL RESPONSE

When Phase 1 is complete, provide a concise but informative report.

Include:

- Catalog completion status.
- Total individual character candidates.
- Category breakdown.
- Historical period breakdown.
- Files created.
- ID validation results.
- Duplicate validation results.
- Missing historical information.
- Mission-link limitations.
- Recommended first production candidates.

Then announce the first candidate and WAIT for the user's selection.

Do not proceed to Phase 2 without explicit approval.

BEGIN PHASE 1 NOW.
