# Character Selection Log

The user approved the Phase 1 catalog, selected START for the first candidate,
and updated the visual-reference policy to allow clearly labeled historical
approximations. A01 and NCO references are approved. The user authorized the
3D phase and approved A01's Meshy prompt for manual generation, but has since
locked 3D again and selected the full catalog for reference production. Each
remaining character still requires individual START approval before research.
No new GLB generation, Blender QC, or integration work has started.

| Date | Character ID | Event | Decision | Result |
|---|---|---|---|---|
| 2026-12-17 | EGY_1948_INFANTRY_SOLDIER_A01 | Catalog approved; first candidate announced | START | Added to ACTIVE_QUEUE for Phase 2; brief review required before Phase 3 |
| 2026-12-17 | EGY_1948_INFANTRY_SOLDIER_A01 | Phase 2 brief presented | APPROVE BRIEF; CONTINUE RESEARCH | Continue visual-source research; image generation remains unauthorized |
| 2026-12-17 | EGY_1948_INFANTRY_SOLDIER_A01 | Visual-reference policy updated; concept proposal prepared | HISTORICAL APPROXIMATION POLICY | Description and prompt ready for user review; image generation remains unauthorized |
| 2026-12-17 | EGY_1948_INFANTRY_SOLDIER_A01 | Concept prompt approved; reference generated | APPROVE AND AUTHORIZE IMAGE | `image-36477b802d020afb.png` generated; awaiting image approval |
| 2026-12-17 | EGY_1948_INFANTRY_SOLDIER_A01 | Reference image reviewed | APPROVE | Saved as `EGY_1948_INFANTRY_SOLDIER_A01_REFERENCE_v001.png` in the character Reference folder |
| 2026-12-17 | EGY_1948_INFANTRY_SOLDIER_A01 | Reference completion recorded | REFERENCE_APPROVED | Moved to Reference Completed Queue; SHA-256 verified; active batch now has no remaining entries |
| 2026-12-17 | EGY_1948_INFANTRY_NCO_A01 | Proposed as next catalog candidate | START | Added to ACTIVE_QUEUE; Phase 2 historical research started; image/3D approvals remain pending |
| 2026-12-17 | EGY_1948_INFANTRY_NCO_A01 | Historical research and concept proposal | PROMPT_PENDING_APPROVAL | Comparable-source limits documented; prompt awaits approval; no image generated |
| 2026-12-17 | EGY_1948_INFANTRY_NCO_A01 | Concept prompt approved; reference image generated | APPROVE_AND_GENERATE | Saved as `EGY_1948_INFANTRY_NCO_A01_REFERENCE_v001.png`; SHA-256 `06ee3ce27ef5a5eb49e0c78d074284ee5b7d86f8e1755b55add6db2e1c2ecdf3`; awaiting explicit image review |
| 2026-12-17 | EGY_1948_INFANTRY_NCO_A01 | Image review | MODIFY | User requested a direct front-facing view; v001 preserved and not approved |
| 2026-12-17 | EGY_1948_INFANTRY_NCO_A01 | Revised reference generated | MODIFICATION | Saved as `EGY_1948_INFANTRY_NCO_A01_REFERENCE_v002.png`; SHA-256 `50c609553ca0341c26055a3d6e4f81e93cbc182e44b2fd644055d7bca4043d7a`; awaiting explicit image review |
| 2026-12-17 | EGY_1948_INFANTRY_NCO_A01 | Reference image reviewed | APPROVE | v002 marked REFERENCE_APPROVED and added to Reference Completed Queue; v001 remains preserved |
| 2026-12-17 | PROJECT_SELECTED_REFERENCE_BATCH | 3D production phase gate | APPROVE | User explicitly authorized the 3D phase; queue unlocked with A01 first and NCO queued |
| 2026-12-17 | EGY_1948_INFANTRY_SOLDIER_A01 | Meshy Image-to-3D prompt prepared | PROMPT_PENDING_USER_APPROVAL | Approved reference path and manual Meshy settings recorded; no generation started |
| 2026-12-17 | EGY_1948_INFANTRY_SOLDIER_A01 | Meshy Image-to-3D prompt reviewed | APPROVE_PROMPT | Prompt approved for the user's manual Meshy run; awaiting user-generated GLB |
| 2026-12-17 14:12 +02:00 | PROJECT_REFERENCE_SCOPE | Continuous reference workflow requested | SELECT_ALL_AND_LOCK_3D | All 139 catalog candidates selected for reference scope; 2 references already approved; remaining 137 queue in catalog order, each awaiting individual START; 3D locked and prior approvals preserved |
| 2026-12-17 | EGY_1948_INFANTRY_OFFICER_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1948_INFANTRY_OFFICER_A01 | Concept prompt approved; image generated | APPROVE_AND_GENERATE | v001 saved for review; SHA-256 `85e67178251e77ebc1803625a3db32c5b9e9e9c41d4aa06840dcc47a5dee7306`; image approval pending |
| 2026-12-17 | EGY_1948_INFANTRY_OFFICER_A01 | v001 image reviewed | APPROVE | Reference approved after apparent shoulder tabs were disclosed; checksum verified and recorded; next candidate is `EGY_1956_INFANTRY_SOLDIER_A01` |
| 2026-12-17 | EGY_1956_INFANTRY_SOLDIER_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1956_INFANTRY_SOLDIER_A01 | Concept prompt approved; image generated | APPROVE_AND_GENERATE | v001 saved for review; SHA-256 `23a3fb602690c47cd6ec0143d2f5ae6e12f3fb52843c2bab28a32256a22bfe43`; image approval pending |
| 2026-12-17 | EGY_1956_INFANTRY_SOLDIER_A01 | v001 image reviewed | APPROVE | Reference approved, checksum verified and recorded; next candidate is `EGY_1956_ARMORED_TANK_CREW_A01` |
| 2026-12-17 | EGY_1956_ARMORED_TANK_CREW_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1956_ARMORED_TANK_CREW_A01 | Prompt reviewed | APPROVE | Prompt approved for generation; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1956_ARMORED_TANK_CREW_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum recorded; next candidate is `EGY_1956_ARTILLERY_CREW_A01` |
| 2026-12-17 | EGY_1956_ARTILLERY_CREW_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1956_ARTILLERY_CREW_A01 | Prompt reviewed | APPROVE | Prompt approved for generation; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1956_ARTILLERY_CREW_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum recorded; next candidate is `EGY_1967_INFANTRY_SOLDIER_A01` |
| 2026-12-17 | EGY_1967_INFANTRY_SOLDIER_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1967_INFANTRY_SOLDIER_A01 | Prompt reviewed | APPROVE | Prompt approved for generation; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1967_INFANTRY_SOLDIER_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum recorded; next candidate is `EGY_1967_INFANTRY_OFFICER_A01` |
| 2026-12-17 | EGY_1967_INFANTRY_OFFICER_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1967_INFANTRY_OFFICER_A01 | Prompt reviewed | APPROVE | Prompt approved for generation; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1967_INFANTRY_OFFICER_A01 | v001 image reviewed | DEFER | Preserved unapproved v001 and its checksum; moved character to deferred queue; review resumes after RETURN |
| 2026-12-17 | EGY_1967_ARMORED_TANK_CREW_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1967_ARMORED_TANK_CREW_A01 | Prompt reviewed | APPROVE | Prompt approved for generation; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1967_ARMORED_TANK_CREW_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum recorded; next candidate is `EGY_1967_SIGNAL_OPERATOR_A01` |
| 2026-12-17 | EGY_1967_SIGNAL_OPERATOR_A01 | Candidate announced | SKIP | Deferred before research; remains in selected scope and requires START after RETURN; next candidate is `EGY_1973_INFANTRY_SOLDIER_A01` |
| 2026-12-17 | EGY_1973_INFANTRY_SOLDIER_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1973_INFANTRY_SOLDIER_A01 | Prompt reviewed | APPROVE | Prompt approved for generation; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1973_INFANTRY_SOLDIER_A01 | v001 image reviewed | MODIFY | User requested arms slightly away from torso; v001 preserved and v002 generated for image review |
| 2026-12-17 | EGY_1973_INFANTRY_SOLDIER_A01 | v002 image reviewed | APPROVE | Revised reference explicitly approved; checksum recorded; next candidate is `EGY_1973_INFANTRY_OFFICER_A01` |
| 2026-12-17 | EGY_1973_INFANTRY_OFFICER_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1973_INFANTRY_OFFICER_A01 | Prompt reviewed | APPROVE | Prompt approved for generation; reference v001 generated and saved; image approval pending |
| 2026-12-17 15:48 +02:00 | EGY_1973_INFANTRY_OFFICER_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum verified and recorded; next candidate is `EGY_1973_ARMORED_TANK_CREW_A01` |
| 2026-12-17 | EGY_1973_ARMORED_TANK_CREW_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1973_ARMORED_TANK_CREW_A01 | Prompt reviewed | APPROVE_AND_GENERATE | Prompt approved; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1973_ARMORED_TANK_CREW_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum verified and recorded; next candidate is `EGY_1973_ARTILLERY_CREW_A01` |
| 2026-12-17 | EGY_1973_ARTILLERY_CREW_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1973_ARTILLERY_CREW_A01 | Prompt reviewed | APPROVE_AND_GENERATE | Prompt approved; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1973_ARTILLERY_CREW_A01 | v001 image reviewed | MODIFY | User requested arms slightly away from torso for this and all future character types; v001 preserved and v002 generated for image review |
| 2026-12-17 | EGY_1973_ARTILLERY_CREW_A01 | v002 image reviewed | APPROVE | Revised reference explicitly approved after chinstrap limitation disclosed; checksum recorded; next candidate is `EGY_1973_FIELD_MEDIC_A01` |
| 2026-12-17 | EGY_1973_FIELD_MEDIC_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1973_FIELD_MEDIC_A01 | Prompt reviewed | APPROVE_AND_GENERATE | Prompt approved; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1973_FIELD_MEDIC_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after chinstrap limitation disclosed; checksum recorded; next candidate is `EGY_1973_SIGNAL_OPERATOR_A01` |
| 2026-12-17 | EGY_1973_SIGNAL_OPERATOR_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1973_SIGNAL_OPERATOR_A01 | Prompt reviewed | APPROVE_AND_GENERATE | Prompt approved; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1973_SIGNAL_OPERATOR_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after chinstrap limitation disclosed; checksum recorded; next candidate is `EGY_1973_FIELD_ENGINEER_A01` |
| 2026-12-17 | EGY_1973_FIELD_ENGINEER_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1973_FIELD_ENGINEER_A01 | Prompt reviewed | APPROVE_AND_GENERATE | Prompt approved; reference v001 generated and saved; image approval pending |
| 2026-12-17 | EGY_1973_FIELD_ENGINEER_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after helmet strap limitation disclosed; checksum recorded; next candidate is `EGY_1973_AIR_DEFENSE_CREW_A01` |
| 2026-12-17 | EGY_1973_AIR_DEFENSE_CREW_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated |
| 2026-12-17 | EGY_1973_AIR_DEFENSE_CREW_A01 | Concept prompt | APPROVE | User authorized generation; v001 generated and saved with SHA-256 `3c1e2586159b6c6a32a8b8bd83e2194237630f1400217afb6bb029fa1ce4fac7`; image approval pending. Helmet straps visible despite prompt. |
| 2026-12-17 | EGY_1973_AIR_DEFENSE_CREW_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after helmet strap limitation disclosed; checksum recorded; next candidate is `EGY_1973_MILITARY_POLICE_A01`. |
| Date not recorded | EGY_1973_MILITARY_POLICE_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated. |
| Date not recorded | EGY_1973_MILITARY_POLICE_A01 | Prompt reviewed | DEFER | Moved to deferred queue; research and unapproved prompt preserved; resume prompt approval after RETURN. No image generated. |
| Date not recorded | EGY_1979_1989_INFANTRY_SOLDIER_A01 | Candidate announced | START | Individual research authorized; early-1980s comparator inspected; concept prompt prepared and awaiting approval; no image generated. |
| Date not recorded | EGY_1979_1989_INFANTRY_SOLDIER_A01 | Concept prompt | APPROVE | User authorized generation; v001 generated and saved with SHA-256 `3752203a84f3f2e75681c73eda1585862e5c7f38fea4e2082a52e531f9f5de9f`; image approval pending. Apparent shoulder tabs may be present despite prompt. |
| Date not recorded | EGY_1979_1989_INFANTRY_SOLDIER_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after possible shoulder tabs disclosed; checksum recorded; next candidate is `EGY_1979_1989_FIELD_MEDIC_A01`. |
| Date not recorded | EGY_1979_1989_FIELD_MEDIC_A01 | Candidate announced | START | Individual research authorized; concept prompt prepared and awaiting approval; no image generated. |
| Date not recorded | EGY_1979_1989_FIELD_MEDIC_A01 | Concept prompt | APPROVE | User authorized generation; v001 generated and saved with SHA-256 `48db0c978c349a3859b8f55adfd9c1054164d54676040a0bfde0a1d5b3276ff0`; image approval pending. |
| Date not recorded | EGY_1979_1989_FIELD_MEDIC_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum recorded; next candidate is `EGY_1990_2011_INFANTRY_SOLDIER_A01`. |
| Date not recorded | EGY_1990_2011_INFANTRY_SOLDIER_A01 | Candidate announced | START | Individual research authorized; 1991 comparator inspected; concept prompt prepared and awaiting approval; no image generated. |
| Date not recorded | EGY_1990_2011_INFANTRY_SOLDIER_A01 | Concept prompt | APPROVE | User authorized generation; v001 generated and saved with SHA-256 `6b6b27da273353237f593130d0100f478c31eb4eac8ff8c924f5eab8d099dbb3`; image approval pending. |
| Date not recorded | EGY_1990_2011_INFANTRY_SOLDIER_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum recorded; next candidate is `EGY_1990_2011_FIELD_MEDIC_A01`. |
| Date not recorded | EGY_1990_2011_FIELD_MEDIC_A01 | Candidate announced | START | Individual research authorized; medical exercise comparator inspected; concept prompt prepared and awaiting approval; no image generated. |
| Date not recorded | EGY_1990_2011_FIELD_MEDIC_A01 | Concept prompt | APPROVE | User authorized generation; v001 generated and saved with SHA-256 `890e152310471818e75d65125e1fbccf10b16d8021d8defa0e9a2d6b2360e3d4`; image approval pending. |
| Date not recorded | EGY_1990_2011_FIELD_MEDIC_A01 | v001 image reviewed | APPROVE | Reference explicitly approved; checksum recorded; next candidate is `ISR_1948_INFANTRY_SOLDIER_A01`. |
| Date not recorded | ISR_1948_INFANTRY_SOLDIER_A01 | Candidate announced | START | Research authorized; period comparator inspected and concept prompt prepared; prompt approval pending. No image generated. |
| Date not recorded | ISR_1948_INFANTRY_SOLDIER_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1948_INFANTRY_SOLDIER_A01 | Reference generated | PENDING REVIEW | v001 saved; SHA-256 `dc12f34e1ccfd080bca6568eebfbb5d1706ab60122952e7c4058c05fa2dae27b`. Apparent shoulder tabs and chinstrap are unverified. |
| Date not recorded | ISR_1948_INFANTRY_SOLDIER_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after unverified shoulder tabs and chinstrap were disclosed; next candidate is `ISR_1956_INFANTRY_SOLDIER_A01`. |
| Date not recorded | ISR_1956_INFANTRY_SOLDIER_A01 | Candidate announced | START | Research authorized; 1956 paratrooper comparators inspected and concept prompt prepared; prompt approval pending. No image generated. |
| Date not recorded | ISR_1956_INFANTRY_SOLDIER_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1956_INFANTRY_SOLDIER_A01 | Reference generated | PENDING REVIEW | v001 saved; SHA-256 `a5348bda38b912f6c2f980ed8ccdf04bfad33c09fa118c9419435892ea0d00b5`. Helmet chinstrap and boot details are unverified. |
| Date not recorded | ISR_1956_INFANTRY_SOLDIER_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after unverified helmet chinstrap and boot details were disclosed; next candidate is `ISR_1967_INFANTRY_SOLDIER_A01`. |
| Date not recorded | ISR_1967_INFANTRY_SOLDIER_A01 | Candidate announced | START | Research authorized; 1967 Israeli soldier comparator inspected and concept prompt prepared; prompt approval pending. No image generated. |
| Date not recorded | ISR_1967_INFANTRY_SOLDIER_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1967_INFANTRY_SOLDIER_A01 | Reference generated | PENDING REVIEW | v001 saved; SHA-256 `cff3f5585adcda387b2b3e2e728918eec1adc320d02c5f6bce53fbcd7cd05f6a`. Untucked shirt styling and other visual details are unverified. |
| Date not recorded | ISR_1967_INFANTRY_SOLDIER_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after visual limitations were disclosed; next candidate is `ISR_1967_ARMORED_TANK_CREW_A01`. |
| Date not recorded | ISR_1967_ARMORED_TANK_CREW_A01 | Candidate announced | START | Research authorized; 1967 armored-unit photograph inspected and concept prompt prepared; prompt approval pending. No image generated. |
| Date not recorded | ISR_1967_ARMORED_TANK_CREW_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1967_ARMORED_TANK_CREW_A01 | Reference generated | PENDING REVIEW | v001 saved; SHA-256 `9c355b3fefed92196b523778ed6f842e996ec8523cf4e72b9643b6933d61f1a3`. Headgear construction and colors are unverified. |
| Date not recorded | ISR_1967_ARMORED_TANK_CREW_A01 | v001 image reviewed | APPROVE | Reference explicitly approved after visual limitations were disclosed; next candidate is `ISR_1973_INFANTRY_SOLDIER_A01`. |
| Date not recorded | ISR_1973_INFANTRY_SOLDIER_A01 | Candidate announced | START | Research authorized; 1973 Sinai soldier comparator inspected and concept prompt prepared; prompt approval pending. No image generated. |
| Date not recorded | ISR_1973_INFANTRY_SOLDIER_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1973_INFANTRY_SOLDIER_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `29affc2a47c89e7558be9d20588d7053c246d7e9187901a0ff9480e25f7ed79e`. Not approved. |
| Date not recorded | ISR_1973_INFANTRY_SOLDIER_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after limitations disclosed; next candidate is `ISR_1973_INFANTRY_OFFICER_A01`. |
| Date not recorded | ISR_1973_INFANTRY_OFFICER_A01 | Candidate announced | START | Research authorized; existing 1973 Sinai soldier comparator reviewed for broad cues only. Officer-specific appearance unverified; prompt approval pending. No image generated. |
| Date not recorded | ISR_1973_INFANTRY_OFFICER_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1973_INFANTRY_OFFICER_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `29b552da80012453617d38e459ccea040fb8932305105b6a017e04a107b2de21`. Not approved. |
| Date not recorded | ISR_1973_INFANTRY_OFFICER_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after limitations disclosed; next candidate is `ISR_1973_ARMORED_TANK_CREW_A01`. |
| Date not recorded | ISR_1973_ARMORED_TANK_CREW_A01 | Candidate announced | START | Research authorized; 1973 armor context and 1967 armored-unit comparator reviewed. Headwear is an unverified cross-period interpretation; prompt approval pending. No image generated. |
| Date not recorded | ISR_1973_ARMORED_TANK_CREW_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1973_ARMORED_TANK_CREW_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `98e3d2c8c3486b816b2a8c884a60e74d76cf78cc708ea0f1f32527a064fe6232`. Not approved. |
| Date not recorded | ISR_1973_ARMORED_TANK_CREW_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after limitations disclosed; next candidate is `ISR_1973_FIELD_MEDIC_A01`. |
| Date not recorded | ISR_1973_FIELD_MEDIC_A01 | Candidate announced | START | Research authorized; 1973 medic eyewitness account and general soldier comparator reviewed. Medical bag is an interpretation; prompt approval pending. No image generated. |
| Date not recorded | ISR_1973_FIELD_MEDIC_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1973_FIELD_MEDIC_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `a2cf920d609f1e07855d64b67955a56b03d333c2ef949faaf7b56ffce305c560`. Not approved; bag sits close to one arm. |
| Date not recorded | ISR_1973_FIELD_MEDIC_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after limitations disclosed; next candidate is `ISR_1973_SIGNAL_OPERATOR_A01`. |
| Date not recorded | ISR_1973_SIGNAL_OPERATOR_A01 | Candidate announced | START | Research authorized; general 1973 soldier photo and signals-source search excerpts reviewed. Full signals sources inaccessible; generic radio is an interpretation; prompt approval pending. No image generated. |
| Date not recorded | ISR_1973_SIGNAL_OPERATOR_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1973_SIGNAL_OPERATOR_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `e9c686d4e10a9e8ff8e19695edabdf121bf75b1cc61fd2a0b703e7cb6f54a875`. Not approved. |
| Date not recorded | ISR_1973_SIGNAL_OPERATOR_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after limitations disclosed; next candidate is `ISR_1990_2011_INFANTRY_SOLDIER_A01`. |
| Date not recorded | ISR_1990_2011_INFANTRY_SOLDIER_A01 | Candidate announced | START | Research authorized; 2006 infantry group photograph inspected. Concept reflects 2006 only, not the entire catalog period; prompt approval pending. No image generated. |
| Date not recorded | ISR_1990_2011_INFANTRY_SOLDIER_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | ISR_1990_2011_INFANTRY_SOLDIER_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `a03c27b7368123fd899f51441b33a1dee2b8921c17e68106d11f2d499db5f15b`. Not approved; helmet chinstrap details unverified. |
| Date not recorded | ISR_1990_2011_INFANTRY_SOLDIER_A01 | Reference v001 reviewed | DEFER | Preserved unapproved image and checksum; resume image review after RETURN. Next candidate: `GBR_1956_INFANTRY_SOLDIER_A01`. |
| Date not recorded | GBR_1956_INFANTRY_SOLDIER_A01 | Candidate announced | SKIP | Deferred before research; requires START after RETURN. Next candidate: `GBR_1956_INFANTRY_OFFICER_A01`. |
| Date not recorded | GBR_1956_INFANTRY_OFFICER_A01 | Candidate announced | START | Research authorized; museum context and photograph caption reviewed, image not inspected. Concept prompt awaits approval; no image generated. |
| Date not recorded | GBR_1956_INFANTRY_OFFICER_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | GBR_1956_INFANTRY_OFFICER_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `4da78f3afcc604879d99b56853f30ba46a51f1b8d73ceda2442872eff2be8b8d`. Not approved; appearance is unverified. |
| Date not recorded | GBR_1956_INFANTRY_OFFICER_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after visual limitations disclosed; next candidate: `GBR_1956_ARMORED_CREW_A01`. |
| Date not recorded | GBR_1956_ARMORED_CREW_A01 | Candidate announced | SKIP | Deferred before research; requires START after RETURN. Next candidate: `GBR_1956_PARATROOPER_A01`. |
| Date not recorded | GBR_1956_PARATROOPER_A01 | Candidate announced | START | Research authorized; museum written sources reviewed, photographs not inspected. Concept prompt awaits approval; no image generated. |
| Date not recorded | GBR_1956_PARATROOPER_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | GBR_1956_PARATROOPER_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `50cab39aa622e55486a8c29500a98a3cdaeda14ff60a1bb4de5fb59b82718186`. Not approved; hood and drawstrings unverified. |
| Date not recorded | GBR_1956_PARATROOPER_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after hood and drawstring limitations disclosed; next candidate: `GBR_1956_AIRCREW_A01`. |
| Date not recorded | GBR_1956_AIRCREW_A01 | Candidate announced | SKIP | Deferred before research; requires START after RETURN. Next candidate: `CIV_EGY_1948_MALE_ADULT_A01`. |
| Date not recorded | CIV_EGY_1948_MALE_ADULT_A01 | Candidate announced | START | Research authorized; 1947 archive search excerpt reviewed; full record and photograph not inspected. Concept prompt awaits approval; no image generated. |
| Date not recorded | CIV_EGY_1948_MALE_ADULT_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | CIV_EGY_1948_MALE_ADULT_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `65216a36c8dd0b2ba07a61b35c8744de8e8d30497332bdd5af9180d5caa15f9b`. Not approved; suit details are interpretations. |
| Date not recorded | CIV_EGY_1948_MALE_ADULT_A01 | Reference v001 reviewed | MODIFY | User requested ordinary clothes rather than formal clothing; preserve v001 and generate a revised reference for separate review. |
| Date not recorded | CIV_EGY_1948_MALE_ADULT_A01 | Reference v002 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `ee7c3f6f19c8ffe024a1225e1c7f9079ba2976aabe9313ce0eaa3e1d6b565272`. Jacket removed; trousers and shoes still look dress-style. |
| Date not recorded | CIV_EGY_1948_MALE_ADULT_A01 | Reference v002 reviewed | APPROVE | Revised reference explicitly approved after remaining dress-style limitations disclosed; v001 preserved. Next candidate: `CIV_EGY_1948_FEMALE_ADULT_A01`. |
| Date not recorded | CIV_EGY_1948_FEMALE_ADULT_A01 | Candidate announced | START | Research authorized; 1947 Smithsonian search excerpt reviewed; full record and photo inaccessible. Concept prompt awaits approval; no image generated. |
| Date not recorded | CIV_EGY_1948_FEMALE_ADULT_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | CIV_EGY_1948_FEMALE_ADULT_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `5b6fe826fcc8af622c8c954928f1a8090b2151c0e4b5778a88d3254b83aa838f`. Not approved; clothing and hair are interpretations. |
| Date not recorded | CIV_EGY_1948_FEMALE_ADULT_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after historical limitations disclosed; next candidate: `CIV_EGY_1948_OLDER_ADULT_A01`. |
| Date not recorded | CIV_EGY_1948_OLDER_ADULT_A01 | Candidate announced | START | Research authorized; undated NYU archive search excerpt reviewed; full record and photo inaccessible. Concept prompt awaits approval; no image generated. |
| Date not recorded | CIV_EGY_1948_OLDER_ADULT_A01 | Concept prompt | APPROVE AND GENERATE | User approved prompt and authorized image generation; separate image approval required. |
| Date not recorded | CIV_EGY_1948_OLDER_ADULT_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `f58cb42164e14f1ba1bfcd39a9be3ead2ed718172a5e83b4322f60e794e02409`. Not approved; clothing and hair are interpretations. |
| Date not recorded | CIV_EGY_1948_OLDER_ADULT_A01 | Reference v001 reviewed | APPROVE | Reference explicitly approved after historical limitations disclosed; next candidate: `CIV_EGY_1948_CHILD_A01`. |
| 2026-12-18T21:00:10+02:00 | CIV_EGY_1948_CHILD_A01 | Candidate announced | START | User authorized starting this character; a new proposed brief and prompt await separate prompt approval. No image generated; 3D remains locked. |
| 2026-12-18 | CIV_EGY_1948_CHILD_A01 | Concept prompt | APPROVE AND GENERATE | User approved the new prompt and generation with available tool defaults; image approval remains separate. |
| 2026-12-18 | CIV_EGY_1948_CHILD_A01 | Reference v001 generated | PENDING USER IMAGE REVIEW | Saved without overwriting; SHA-256 `16981d5bf041708442ee897d18a5ac9fda340e408838452d61ae2124abc7ae96`; child-specific historical evidence remains missing. |
| 2026-12-18 | CIV_EGY_1948_CHILD_A01 | Reference v001 reviewed | APPROVE | User explicitly approved the image; historical appearance remains unverified. Next candidate: `CIV_EGY_1956_MALE_ADULT_A01`. |

For future entries, record the timestamp, announced details, command,
reason/feedback, confirmation where required, and resulting queue/status
change. Never delete catalog records or history when deferring or removing
from current scope.
