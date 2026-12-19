# 3D Production QC Checklist

## Controller

- [ ] Character ID stable and approved-reference eligible.
- [ ] Reference checksum matches.
- [ ] Character Brief and source evidence are present.
- [ ] Meshy CLI and authentication status verified separately.
- [ ] Request budget and exact operations are approved.
- [ ] Existing GLB target was not overwritten.

## Generated GLB

- [ ] Valid GLB 2 header and JSON/binary chunks.
- [ ] Intended mesh and scene are present.
- [ ] Scale and coordinate orientation inspected.
- [ ] Face and vertex counts suitable for the target.
- [ ] Materials, UV maps, and embedded textures preserved.
- [ ] No unexpected disconnected geometry or visible fused parts.
- [ ] Clothing, hands, shoes, face, and equipment match the approved reference.

## Rig

- [ ] Rigging eligibility check passed.
- [ ] biped/quadruped type matches the character.
- [ ] Armature exists and names/hierarchy are inspectable.
- [ ] Skin weights exist and joint deformation is tested.
- [ ] Model remains at the intended height and pivot.

## Animation

- [ ] Action IDs came from the current verified Meshy library.
- [ ] `rig_type` matches the rig.
- [ ] Not more than 10 unique IDs per request.
- [ ] Animation clips are present and named.
- [ ] Clip durations and intended poses are inspected.
- [ ] User reviews the final result before acceptance.
