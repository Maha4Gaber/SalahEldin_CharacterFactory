# Batch 3D Production QC Checklist

## Identity and source

- [ ] Exact supplied Character ID matches Master Catalog and manifest.
- [ ] Approved reference path and SHA-256 are verified.
- [ ] Character Brief and Source Register are present and reviewed.
- [ ] Historical appearance, clothing, equipment, and confidence limits are
  recorded without unsupported additions.
- [ ] Existing assets are inventoried and protected from overwrite.

## Generation, rig, and animation

- [ ] Meshy settings and supported options were verified for this character.
- [ ] All required prices are current and operation-specific; unknown costs
  block authorization.
- [ ] GLB opens and contains expected geometry, scale, materials, UVs, and
  embedded textures.
- [ ] Rig type matches character; armature hierarchy, skin binding, and
  deformation are checked.
- [ ] Action IDs are verified, unique, mapped to actual clips, within service
  limits, and compatible with the rig.
- [ ] Frame ranges, curves, keyframes, evaluation, finite transforms, and
  suspicious displacements are checked.

## Visual and deformation review

- [ ] Clothing and equipment are assessed at sampled poses around shoulders,
  elbows, wrists, chest, waist, hips, knees, and ankles.
- [ ] Potential clipping and mesh separation are documented with frame and
  object/bone evidence when possible.
- [ ] Visual checks are labeled `PASS`, `FAIL`, `NEEDS VISUAL REVIEW`, or
  `NOT TESTED`; automated heuristics are not presented as visual proof.
- [ ] Per-animation evidence and a combined overview are saved and linked.
- [ ] Defects and safe recommendations are documented; no destructive changes
  were applied without a separate review.

## Delivery and acceptance

- [ ] Originals and previous versions remain unchanged.
- [ ] New outputs use stable, incremented names and per-character folders.
- [ ] Metadata, task IDs, costs, checksums, QC results, and errors are recorded.
- [ ] Completed Queue is updated only after all technical and visual gates pass
  and the user accepts the result.
- [ ] Batch continuation/stop state is recorded; no next batch starts
  automatically.
- [ ] Git/LFS changes are reviewed separately; no push without explicit
  delivery authorization.
