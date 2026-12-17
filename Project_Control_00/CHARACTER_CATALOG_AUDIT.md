# Character Catalog Audit

**Source catalog:** `Project_Control_00/Character_Master_Catalog.md`  
**Audit status:** Initial classification review; inventory not yet expanded

## Coverage represented in the initial catalog

The catalog provides broad archetype groups for:

- Egyptian military forces, including land, armor, artillery, airborne/special forces, engineering, communications, air defense, navy, air force, and support roles.
- Israeli forces using a parallel military classification, subject to period-specific research.
- British forces only when supported by a game event or scene.
- Egyptian civilians across ages, genders, occupations, and event-related situations.
- Other-nationality civilians, public safety/services, real historical figures, and explicitly fictional story characters.

It also states a shared-body / historical-variant approach and lists fields for character identity, period, faction, role, equipment, sources, confidence, and production status. These are useful taxonomy and schema requirements, but the document is a category-level starter catalog, not yet a character-by-character master database.

## Identity and duplicate findings

- The catalog contains illustrative IDs, not a normalized row for every proposed character. Its examples include `EGY_1948_INFANTRY_PRIVATE_A01`, `ISR_1967_INFANTRY_PRIVATE_A01`, `GBR_1956_PARATROOPER_A01`, civilian IDs, and placeholder historical/fictional IDs. They do not establish production scope or prove uniqueness across a completed inventory.
- The only structured character record found is the 1948 Egyptian infantry draft YAML. It uses `EGY_1948_INFANTRY_SOLDIER_A01_v001` as `asset_id`, while its file and image/GLB names treat `EGY_1948_INFANTRY_SOLDIER_A01` as the base ID and `v001` as a file version.
- No duplicate structured character records were found in the discovered catalog/research files. A complete duplicate-ID check is **not possible yet** because the catalog has no normalized records and no master database exists.
- The GLB filenames include one filename that resembles the existing character's reference-image filename and two generic Meshy names. Since the files have not been inspected, these are naming/association ambiguities, not confirmed duplicate characters.

## Missing information needed for a reliable master inventory

1. **Game narrative and mission scope:** no authoritative mission, level, cutscene, or event roster was found. Proposed roles and nationalities must be marked as requiring mission/event confirmation rather than treated as definite inclusions.
2. **Character-level records:** the catalog needs individual, stable IDs and distinguishable names/roles rather than only role archetypes and example codes.
3. **Period mapping:** the catalog spans broad years but does not map each archetype to exact game events/locations/years. Avoid assuming that a role exists in every listed period.
4. **Historical variants:** define when a role reuses a base body and when a separate outfit, rank, equipment, head, or animation variant needs its own record/ID.
5. **Historical status:** no detailed historical claims should be promoted from category labels. Existing 1948 YAML marks several details Probable, Pending, or Unverified and explicitly says it is a research draft.
6. **Production scope and priority:** no user-selected batch or approved priority list exists. Do not infer the active queue from catalog order or from the former plan's “first prototype.”
7. **Database contract:** reconcile the catalog's stable Character ID, the schema's versioned `asset_id`, and the existing YAML convention. Also decide how queue state, selection reason, mission links, variant/base-body links, and user approval history fit the record.
8. **Category and role vocabulary:** define controlled labels for nationality, faction, period, category, subcategory, role, body type, and inclusion rationale to prevent near-duplicate entries.
9. **Human depiction policy:** where civilians, children, casualties, or real historical people are considered, verify their necessity against the narrative and applicable project requirements before creating production entries.

## Recommended record distinctions

Keep the master catalog as the set of all plausible candidate records; do not make catalog membership equivalent to immediate production. Each record should separately identify:

- Stable character ID and display name.
- Nationality, faction, period/year, category, subcategory, and role.
- Whether historical, fictional, or generic archetype.
- Inclusion rationale and mission/event link, with a clear “confirmation required” state where evidence is absent.
- Shared base-body reference and independent historical outfit/equipment variant.
- Production priority and status, separate from historical confidence.
- Research, reference-image, generation, QC, and final-approval statuses without claiming untested completion.

No exact total character count is proposed in this audit.

## Catalog gate

The inventory is not complete or ready for approval. First obtain or identify the game's mission/event scope and resolve the stable-ID/version convention. Then expand and validate the catalog, check ID uniqueness, identify reusable bodies and independent period variants, and present the completed inventory for explicit user approval before historical briefs or image generation.
