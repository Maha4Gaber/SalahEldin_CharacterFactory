# Asset Naming Rules

## Stable character IDs

Use the pattern:

`NATION_PERIOD_CATEGORY_ROLE_VARIANT`

Example:

`EGY_1948_INFANTRY_SOLDIER_A01`

- Use uppercase ASCII letters, digits, and underscores in the ID.
- Use a stable three-letter nation/category code such as `EGY`, `ISR`, `GBR`,
  or `CIV`; use `HIST` for historical-person candidates and `FIC` for fictional
  story-role candidates.
- Use the period label from the historical-period folder names.
- Use `UNKNOWN` for an unverified rank; do not guess.
- Keep the variant stable for the same character concept.
- Character IDs never contain an asset version. A new asset version does not
  create a new character ID.
- Use a new character ID only for a genuinely distinct character or
  historically distinct appearance variant.
- Preserve earlier source versions; do not overwrite approved assets.

## File suffixes

Append the version to each asset filename, not to the stable `CHARACTER_ID`.

- `<CHARACTER_ID>_REFERENCE_v001.png`
- `<CHARACTER_ID>_REFERENCE_FRONT_v001.png`
- `<CHARACTER_ID>_SOURCE_v001.blend`
- `<CHARACTER_ID>_WORKING_v001.blend`
- `<CHARACTER_ID>_GENERATION_v001.glb`
- `<CHARACTER_ID>_v001.glb`
- `<CHARACTER_ID>_QC_v001.md`

Never overwrite an approved file. Preserve all prior versions.

## Legacy identifier

The existing 1948 draft uses the versioned YAML value
`EGY_1948_INFANTRY_SOLDIER_A01_v001` as `asset_id`. Preserve that historical
value and record; its canonical stable Character ID is
`EGY_1948_INFANTRY_SOLDIER_A01`, matching its suffix-free asset basenames.
Do not treat the legacy versioned value as a second character.

## Character folders and delivery paths

Keep historical source images and specifications in an asset-specific folder:

`characters/<nation>/<period>/<CHARACTER_ID>/references/`

For current production, follow the approved character folder structure:

`characters/<nation>/<CHARACTER_ID>/{Reference,Generation,Blender,Reports,Approved}/`

Save each Meshy input image in its own folder under
`meshy/input_images/<CHARACTER_ID>/`. Use the approved reference image and do
not modify or replace it.

The Project Plan v3 target takes precedence over this file's earlier
`meshy/generations/` location: save new source GLBs inside the character's
`Generation/` folder using `<CHARACTER_ID>_GENERATION_vNNN.glb`. Preserve all
legacy files already under `meshy/generations/`. Save user-approved final
assets in the character's `Approved/` folder and separately versioned game
exports in `exports/glb/`. Never overwrite previous versions.
