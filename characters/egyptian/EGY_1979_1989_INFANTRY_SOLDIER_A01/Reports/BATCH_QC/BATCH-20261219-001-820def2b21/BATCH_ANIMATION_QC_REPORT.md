# Batch Animation QC Report

- Character: `EGY_1979_1989_INFANTRY_SOLDIER_A01`
- Blender: `3.6.23`
- Overall status: **NEEDS_VISUAL_REVIEW**
- Automated checks: **PASS**
- Expected / found actions: 5 / 5
- Overview: `BATCH_ANIMATION_OVERVIEW.svg`

## Animation Results

- **Idle** (ID `0`): `PASS`; frames [0.0, 96.0]; samples 7; curves 280; keys 11389; contact sheet `Idle_CONTACT_SHEET.svg`
- **Casual Walk** (ID `30`): `PASS`; frames [0.0, 100.0]; samples 7; curves 280; keys 11348; contact sheet `Casual_Walk_CONTACT_SHEET.svg`
- **Run 2** (ID `14`): `PASS`; frames [0.0, 16.799999237060547]; samples 7; curves 280; keys 2300; contact sheet `Run_02_CONTACT_SHEET.svg`
- **Cautious Crouch Walk Forward** (ID `524`): `PASS`; frames [0.0, 27.200000762939453]; samples 7; curves 280; keys 3431; contact sheet `Cautious_Crouch_Walk_Forward_CONTACT_SHEET.svg`
- **Hit Reaction** (ID `178`): `PASS`; frames [0.0, 39.20000076293945]; samples 7; curves 280; keys 4736; contact sheet `Hit_Reaction_CONTACT_SHEET.svg`

## Limitations

- Automated bounds and deformation heuristics do not prove clothing appearance or absence of clipping.
- Semantic equipment attachment and weapon alignment require human visual review.
- Contact sheets are evidence for review; no automatic visual acceptance is recorded.
