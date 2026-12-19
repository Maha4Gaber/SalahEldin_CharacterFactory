# Blender Automated QC System

## Supported runtime

Use Blender `3.6.23` and Blender 3.6-compatible Python APIs for automated
character QC. The workspace task now launches Blender 3.6. Do not assume a
newer Blender version is installed or use newer-only APIs without compatibility
tests.

## A01 baseline

The reusable script and evidence are under
`characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Reports/A01_ANIMATION_QC/`.
The primary target was `FINAL_v002.glb`; originals were not modified.

The last result is `ANIMATION_QC_NEEDS_VISUAL_REVIEW`: ten expected clips
found, one clip passed without metric flags, nine require visual review, and
there were no hard structural failures. A single armature and skinned mesh
were identified. Automated edge-length ratio checks are heuristics and are
not confirmed clothing defects.

Automated geometry checks cannot establish visual quality, cloth/body
intersections, semantic equipment attachment, or correct weapon/action
alignment. Record these as `NEEDS VISUAL REVIEW` or `NOT TESTED` unless there
is direct visual evidence. Do not mark the character complete from structural
checks alone.

## Batch QC requirements

- Run on a working copy or read-only import; never save over production GLBs.
- Record Blender version, exact input hash, action mapping source, sample
  frames, exceptions, and test limitations.
- Sample start, normalized intermediate points, end, and additional suspicious
  frames for each clip.
- Check armature/hierarchy, finite transforms and vertices, frame range,
  bounds, mesh binding, animation evaluation, and deformation heuristics.
- Generate per-animation evidence and a combined overview where possible;
  record rendering limitations and preserve source appearance.
- Separate `PASS`, `FAIL`, `NEEDS VISUAL REVIEW`, and `NOT TESTED`.
- Keep defects and recommendations in the report; do not make destructive
  mesh/rig changes automatically.

See `BATCH_PRODUCTION_QC_CHECKLIST.md` for acceptance criteria.
