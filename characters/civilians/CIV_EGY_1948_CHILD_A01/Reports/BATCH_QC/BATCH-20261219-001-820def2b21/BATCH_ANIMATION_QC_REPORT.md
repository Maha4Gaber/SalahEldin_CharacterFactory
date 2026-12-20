# Batch Animation QC Report

- Character: `CIV_EGY_1948_CHILD_A01`
- Blender: `3.6.23`
- Overall status: **NEEDS_VISUAL_REVIEW**
- Automated checks: **PASS**
- Expected / found actions: 4 / 4
- Overview: `BATCH_ANIMATION_OVERVIEW.svg`

## Animation Results

- **Idle** (ID `0`): `PASS`; frames [0.0, 96.0]; samples 7; curves 280; keys 11389; contact sheet `Idle_CONTACT_SHEET.svg`
- **Casual Walk** (ID `30`): `PASS`; frames [0.0, 100.0]; samples 7; curves 280; keys 11348; contact sheet `Casual_Walk_CONTACT_SHEET.svg`
- **Run 2** (ID `14`): `PASS`; frames [0.0, 16.799999237060547]; samples 7; curves 280; keys 2300; contact sheet `Run_02_CONTACT_SHEET.svg`
- **Big Wave Hello** (ID `28`): `PASS`; frames [0.0, 128.0]; samples 7; curves 280; keys 14393; contact sheet `Big_Wave_Hello_CONTACT_SHEET.svg`

## Limitations

- Automated bounds and deformation heuristics do not prove clothing appearance or absence of clipping.
- Semantic equipment attachment and weapon alignment require human visual review.
- Contact sheets are evidence for review; no automatic visual acceptance is recorded.
