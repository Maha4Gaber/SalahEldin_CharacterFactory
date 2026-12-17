# Implementation Roadmap

This roadmap follows `Project_Control_00/Project_Plan _v2.md` and the mandatory character-selection/queue rules. It does not authorize skipping approval gates.

**Current override:** All 139 catalog records are selected for a continuous reference sequence; nineteen references are approved, three candidates are deferred, and 117 active candidates await individual START. The 1967 infantry officer's unapproved image and the 1973 military police's unapproved prompt are preserved. 3D is LOCKED again. Past batch and 3D approvals remain historical records, not authorization to resume; completion of the entire reference scope and a new explicit user approval are required.

| Step | Work | Gate / evidence required | Status |
|---|---|---|---|
| Phase 0 — Environment audit | Review documents, workspace, expected files, IDs, and tool availability. Preserve existing files. | Audit reports; clearly label unverified tools and assets. | Initial review documented. Blender and GLB contents remain unverified. |
| Phase 1A — Resolve inventory inputs | Obtain mission/level/cutscene/event scope; agree on stable Character ID versus asset-version convention and controlled catalog fields. | Record absent narrative scope as pending; do not block candidate drafting or invent confirmed missions. | Naming convention resolved; mission roster remains unavailable and documented. |
| Phase 1B — Build master inventory | Expand individual character candidates across nationality, faction, period, category, and role; link event relevance; distinguish shared bodies from historical variants; identify uncertain inclusions and priorities; check unique IDs. | Keep catalog distinct from production queues; candidate count is not the final game character total. | Draft created; 139 candidate records, IDs validated, all mission links pending. |
| Phase 1C — Catalog approval | Present the database and Markdown catalog, with unresolved mission/event inclusion flags clearly marked. | Explicit user approval of the completed catalog. Stop here until approved. | Approved by user on 2026-12-17. |
| Phase 2 — Historical research and briefs | For approved, selected characters only, gather reliable sources, identify year/setting, document outfit/equipment, label each visual element VERIFIED, SUPPORTED APPROXIMATION, PLAUSIBLE INTERPRETATION, or UNKNOWN, and prepare a concept description and prompt. | Announce each character and wait for START or another selection command; present the concept and prompt and wait for explicit user approval before image generation. | A01 and NCO research briefs completed for the selected reference batch. |
| Phase 3 — Reference-image queue | Generate a full-body reference for each approved brief, display exact ID/name and image, and wait for APPROVE/REVISE/REJECT/SKIP. | Never advance a character without the user's decision; retain rejected/deferred history. | A01 v001 and NCO v002 are REFERENCE_APPROVED; completion report records the selected batch. |
| Phase 4 — Reference organization | Save only approved references under the agreed character folder, version them, and preserve prior approvals. | Approved image and recorded approval. | Both approved references and NCO's retained v001 revision have verified checksums; required folders exist. |
| Phase 5 — Meshy generation | Provide the approved reference path and prompt; user generates and places the GLB in the character's Generation folder. | Complete the full reference scope, obtain renewed explicit 3D approval, and verify the expected file exists before marking GLB received. | LOCKED; prior A01 prompt approval and all queue records preserved. |
| Phase 6 — Automated GLB QC | Inspect actual GLB integrity, geometry, UV/material/texture data, rigging, animation, transforms, naming, and export compatibility; report untested items honestly. | Per-character evidence-backed report; do not substitute metadata checks for visual testing. | Not started; Blender availability/tooling unverified. |
| Phase 7 — Visual QC and repair | Present technical findings separately from visual findings; repair only in a new version and retain original. | User review where required; record before/after evidence. | Not started. |
| Phase 8 — Final approval | Combine historical, technical, visual, and applicable animation results. | Explicit user approval; only then set FINAL_APPROVED. | Not started. |
| Phase 9 — Game integration | Test GLB loading, materials, textures, skeleton, animation, performance, and naming in Three.js / React Three Fiber. | Record actual integration test results. | Not started. |

## Queue and recovery records

Maintain separate active, deferred, reference-completed, and production-completed queue files plus `Character_Selection_Log.md` and a persistent progress record. The user explicitly selected the full catalog for the continuous reference scope; queue selection is not individual START approval. A01 and NCO are reference-approved. A SKIP/DEFER decision changes production status only; it must not remove the record, references, brief, history, or approved files.

The project-wide policy in `Project_Control_00/Prompt.md` permits historically informed concept approximations when direct visual documentation is incomplete. Label each visual element by confidence, distinguish comparables from candidate-specific evidence, and wait for explicit user approval before image generation.

**Reference pose requirement (2026-12-17):** For future character images of every type, keep both arms slightly away from the torso rather than pressed against the sides, per user request. Do not modify previously approved references without separate authorization.

At each character boundary, present the exact Character ID and name along with nationality, period, faction, category, role, description, inclusion rationale, priority, and current status. Wait for the user action before researching, generating, or otherwise processing that character. For PRIORITY changes, confirm before reordering; for MODIFY, update only after confirmation; for REMOVE FROM CURRENT SCOPE, preserve the master record; for RETURN, restore a deferred character only after the user identifies it.

## Immediate next action

Present the `EGY_1990_2011_FIELD_MEDIC_A01` candidate and wait for individual START before research. All deferred candidates remain in the selected scope; after RETURN the 1967 officer's unapproved v001 requires image review, the 1967 signals operator requires START, and the 1973 military police candidate requires prompt approval. After each reference approval, record the result and immediately present the next eligible character in the same conversation. Do not start any new 3D work while the queue is locked.
