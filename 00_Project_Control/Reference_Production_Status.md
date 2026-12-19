# Reference Production Status

**Status:** PAUSED — RESUMABLE AT ANY TIME  
**Audit date:** 2026-12-19

Reference-image production is paused, not canceled. Do not generate more reference images until the user explicitly resumes that phase. Preserve the complete catalog and every existing reference, brief, source record, checksum, revision, deferred item, and folder.

## Reconciled counts

| Queue/status | Characters |
| --- | ---: |
| Master Catalog | 139 |
| Reference Approved Queue | 42 |
| Reference Production still outstanding | 97 |
| ├─ Previously active reference queue | 64 |
| └─ Previously deferred reference queue | 33 |

All 42 approved queue entries resolve to existing reference files, and their SHA-256 checksums match the recorded values. The queues track approved characters, not every image revision as a separate character.

The original reference active/deferred queues and the Master Catalog were not modified by the phase transition. The 97 outstanding records remain available to resume; none was removed or reclassified as canceled.

## 3D eligibility boundary

The 42 explicitly approved references are the selected 3D-active collection. The other 97 catalog records are not eligible for 3D until they have an approved reference and are explicitly selected for that queue. See `Character_3D_Active_Queue.json`.
