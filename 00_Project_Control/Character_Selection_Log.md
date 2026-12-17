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

For future entries, record the timestamp, announced details, command,
reason/feedback, confirmation where required, and resulting queue/status
change. Never delete catalog records or history when deferring or removing
from current scope.
