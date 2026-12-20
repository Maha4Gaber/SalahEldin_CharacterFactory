# Batch Animation QC Report

- Character: `CIV_ISR_1967_OLDER_ADULT_A01`
- Blender: `3.6.23`
- Overall status: **NEEDS_VISUAL_REVIEW**
- Automated checks: **PASS**
- Expected / found actions: 5 / 5
- Overview: `BATCH_ANIMATION_OVERVIEW.svg`

## Animation Results

- **Idle** (ID `0`): `PASS`; frames [0.0, 96.0]; samples 7; curves 280; keys 11389; contact sheet `Idle_CONTACT_SHEET.svg`
- **Casual Walk** (ID `30`): `PASS`; frames [0.0, 100.0]; samples 7; curves 280; keys 11348; contact sheet `Casual_Walk_CONTACT_SHEET.svg`
- **Elderly Shaky Walk** (ID `553`): `PASS`; frames [0.0, 68.0]; samples 7; curves 280; keys 7196; contact sheet `Elderly_Shaky_Walk_CONTACT_SHEET.svg`
- **Walk Slowly and Look Around** (ID `341`): `PASS`; frames [0.0, 571.199951171875]; samples 7; curves 280; keys 62591; contact sheet `Walk_Slowly_and_Look_Around_CONTACT_SHEET.svg`
- **Stand and Chat** (ID `56`): `PASS`; frames [0.0, 124.0]; samples 7; curves 280; keys 13958; contact sheet `Stand_and_Chat_CONTACT_SHEET.svg`

## Limitations

- Automated bounds and deformation heuristics do not prove clothing appearance or absence of clipping.
- Semantic equipment attachment and weapon alignment require human visual review.
- Contact sheets are evidence for review; no automatic visual acceptance is recorded.
