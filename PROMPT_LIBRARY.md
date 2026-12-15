# Prompt Library

This file is the index for reusable prompts. The full prompt text and execution
safety requirements remain in the project user guide to avoid maintaining
duplicate copies.

## Reference image rule

- Use a full-body, straight-on front view for single-image Meshy input. The
  character must face the camera; do not use a profile or three-quarter view.
- Save each Meshy input image in `meshy/input_images/<CHARACTER_ID>/` using
  `<CHARACTER_ID>_REFERENCE_FRONT_vNNN.png`.
- Keep historical source images separate in the character's `references/`
  folder; generated concept images are not historical evidence.
- AI-generated concept images are modeling inputs, not historical evidence.

## Meshy prompts

See section 5, **Meshy AI Prompt Library**, in
`SALAH_EL_DIN_Character_Production_User_Guide.md`.

| ID | Purpose |
| --- | --- |
| M1 | Generate a character from a reference image |
| M2 | Generate a character from an approved description |
| M3 | Refine balloon-like clothing |
| M4 | Improve separation of merged parts |
| M5 | Improve materials while preserving approved design |
| M6 | Prepare a character for rigging |
| M7 | Create a controlled character variation |
| M8 | Apply negative constraints |

## Blender prompts

See section 7, **Using Copilot in Blender**, in
`SALAH_EL_DIN_Character_Production_User_Guide.md`.

| ID | Purpose |
| --- | --- |
| CP-01 | Inspect a Blender scene without modifying it |
| CP-02 | Create a non-destructive character QC report |
| CP-03 | Implement one specifically approved repair |
| CP-04 | Prepare an asset handoff report |

Always review generated scripts before running them. Follow the relevant
prompt's approval and non-destructive-operation requirements.
