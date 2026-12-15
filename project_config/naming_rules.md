# Asset Naming Rules

## Character asset IDs

Use the pattern:

`NATION_PERIOD_ROLE_RANK_VARIANT_vNNN`

Example:

`EGY_1948_INFANTRY_PRIVATE_A01_v001`

- Use uppercase ASCII letters, digits, and underscores in the ID.
- Use a stable three-letter nation/category code such as `EGY`, `ISR`, `GBR`,
  or `CIV`.
- Use the period label from the historical-period folder names.
- Use `UNKNOWN` for an unverified rank; do not guess.
- Keep the variant stable for the same character concept.
- Start versions at `v001` and increment for each saved revision.
- Never label a character `FINAL`.
- Preserve earlier source versions; do not overwrite approved assets.

## File suffixes

Use a descriptive suffix after the asset ID for working files, for example:

- `<ASSET_ID>_SOURCE.blend`
- `<ASSET_ID>_WORKING.blend`
- `<ASSET_ID>_MESHY_v001.glb`
- `<ASSET_ID>_QC_v001.md`

Keep generated inputs, source files, working files, reports, and exports in
their designated project folders.
