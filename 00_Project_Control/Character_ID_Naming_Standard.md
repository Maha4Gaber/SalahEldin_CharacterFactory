# Character ID Naming Standard

- Character IDs are permanent and contain no version suffix.
- Pattern: `<NATION_OR_TYPE>_<PERIOD_OR_SCOPE>_<CATEGORY>_<ROLE>_<VARIANT>` using uppercase ASCII letters, digits, and underscores.
- Use EGY, ISR, GBR, CIV; use HIST for real-person candidates and FIC for fictional role candidates.
- Period tokens use catalog labels (1948, 1956, 1973, 1990_2011). TBD is only for unassigned fictional story roles.
- Use UNKNOWN for unsupported rank; never encode an unverified rank in the ID.
- Asset versions belong in filenames: `<CHARACTER_ID>_REFERENCE_v001.png`, `<CHARACTER_ID>_GENERATION_v001.glb`, `<CHARACTER_ID>_QC_v001.md`.
- New versions do not create new IDs; new IDs are for genuinely distinct characters or historical variants.

## Existing legacy record

- Canonical ID for the 1948 draft: `EGY_1948_INFANTRY_SOLDIER_A01`, matching suffix-free asset basenames.
- Preserve YAML `asset_id` `EGY_1948_INFANTRY_SOLDIER_A01_v001` as a legacy versioned value; the YAML and references were not changed.
- Catalog examples are not extra records; the example `PRIVATE` must not be inferred as a verified rank.
- The schema now requires stable `character_id` and retains versioned `asset_id` as an optional legacy field. The existing YAML lacks `character_id`; preserve it unchanged and migrate it explicitly before schema validation.

## Collision check

Scanned examples, configuration, research YAML, and asset filenames. No duplicate structured record found. The legacy versioned value maps to the same stable base ID; it is not a second candidate.
