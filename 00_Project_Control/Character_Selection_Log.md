# Character Selection Log

The user approved the Phase 1 catalog, selected START for the first candidate,
and updated the visual-reference policy to allow clearly labeled historical
approximations. A01 and NCO references are approved. The user authorized the
3D phase and approved A01's Meshy prompt for manual generation. No GLB,
Blender QC, or integration work has started.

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

For future entries, record the timestamp, announced details, command,
reason/feedback, confirmation where required, and resulting queue/status
change. Never delete catalog records or history when deferring or removing
from current scope.
