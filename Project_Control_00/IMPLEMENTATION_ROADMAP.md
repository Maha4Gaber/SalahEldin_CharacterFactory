# Implementation Roadmap

This roadmap follows `Project_Control_00/Project_Plan _v2.md` and the mandatory character-selection/queue rules. It does not authorize skipping approval gates.

| Step | Work | Gate / evidence required | Status |
|---|---|---|---|
| Phase 0 — Environment audit | Review documents, workspace, expected files, IDs, and tool availability. Preserve existing files. | Audit reports; clearly label unverified tools and assets. | Initial review documented. Blender and GLB contents remain unverified. |
| Phase 1A — Resolve inventory inputs | Obtain mission/level/cutscene/event scope; agree on stable Character ID versus asset-version convention and controlled catalog fields. | Record absent narrative scope as pending; do not block candidate drafting or invent confirmed missions. | Naming convention resolved; mission roster remains unavailable and documented. |
| Phase 1B — Build master inventory | Expand individual character candidates across nationality, faction, period, category, and role; link event relevance; distinguish shared bodies from historical variants; identify uncertain inclusions and priorities; check unique IDs. | Keep catalog distinct from production queues; candidate count is not the final game character total. | Draft created; 139 candidate records, IDs validated, all mission links pending. |
| Phase 1C — Catalog approval | Present the database and Markdown catalog, with unresolved mission/event inclusion flags clearly marked. | Explicit user approval of the completed catalog. Stop here until approved. | Approved by user on 2026-12-17. |
| Phase 2 — Historical research and briefs | For approved, selected characters only, gather reliable sources, identify year/setting, document outfit/equipment, label each visual element VERIFIED, SUPPORTED APPROXIMATION, PLAUSIBLE INTERPRETATION, or UNKNOWN, and prepare a concept description and prompt. | Announce each character and wait for START or another selection command; present the concept and prompt and wait for explicit user approval before image generation. | A01 and NCO research briefs completed for the selected reference batch. |
| Phase 3 — Reference-image queue | Generate a full-body reference for each approved brief, display exact ID/name and image, and wait for APPROVE/REVISE/REJECT/SKIP. | Never advance a character without the user's decision; retain rejected/deferred history. | A01 v001 and NCO v002 are REFERENCE_APPROVED; completion report records the selected batch. |
| Phase 4 — Reference organization | Save only approved references under the agreed character folder, version them, and preserve prior approvals. | Approved image and recorded approval. | Both approved references and NCO's retained v001 revision have verified checksums; required folders exist. |
| Phase 5 — Meshy generation | Provide the approved reference path and prompt; user generates and places the GLB in the character's Generation folder. | Verify the expected file exists before marking GLB received. | 3D phase and A01 prompt approved; awaiting user-performed Meshy generation. |
| Phase 6 — Automated GLB QC | Inspect actual GLB integrity, geometry, UV/material/texture data, rigging, animation, transforms, naming, and export compatibility; report untested items honestly. | Per-character evidence-backed report; do not substitute metadata checks for visual testing. | Not started; Blender availability/tooling unverified. |
| Phase 7 — Visual QC and repair | Present technical findings separately from visual findings; repair only in a new version and retain original. | User review where required; record before/after evidence. | Not started. |
| Phase 8 — Final approval | Combine historical, technical, visual, and applicable animation results. | Explicit user approval; only then set FINAL_APPROVED. | Not started. |
| Phase 9 — Game integration | Test GLB loading, materials, textures, skeleton, animation, performance, and naming in Three.js / React Three Fiber. | Record actual integration test results. | Not started. |

## Queue and recovery records

Maintain separate active, deferred, reference-completed, and production-completed queue files plus `Character_Selection_Log.md` and a persistent progress record. Do not seed an active queue from the full master catalog. `EGY_1948_INFANTRY_SOLDIER_A01` is reference-approved; the user-selected `EGY_1948_INFANTRY_NCO_A01` is the current active candidate. A SKIP/DEFER decision changes production status only; it must not remove the record, references, brief, history, or approved files.

The project-wide policy in `Project_Control_00/Prompt.md` permits historically informed concept approximations when direct visual documentation is incomplete. Label each visual element by confidence, distinguish comparables from candidate-specific evidence, and wait for explicit user approval before image generation.

At each character boundary, present the exact Character ID and name along with nationality, period, faction, category, role, description, inclusion rationale, priority, and current status. Wait for the user action before researching, generating, or otherwise processing that character. For PRIORITY changes, confirm before reordering; for MODIFY, update only after confirmation; for REMOVE FROM CURRENT SCOPE, preserve the master record; for RETURN, restore a deferred character only after the user identifies it.

## Immediate next action

The user performs the approved Meshy Image-to-3D run for `EGY_1948_INFANTRY_SOLDIER_A01` and places `EGY_1948_INFANTRY_SOLDIER_A01_GENERATION_v001.glb` in its `Generation/` folder. Verify that exact file exists before marking GLB received or starting inspection.
