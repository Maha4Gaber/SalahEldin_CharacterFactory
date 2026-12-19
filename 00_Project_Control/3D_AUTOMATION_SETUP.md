# 3D Automation Setup

## Runtime prerequisites

- Node.js available in PATH.
- Meshy CLI `1.0.1` or newer.
- Meshy account with a paid plan and sufficient credits.
- User-owned explicit approval for each estimate.
- Character Reference, Character Brief, and source evidence present.

Official CLI setup:

```powershell
npm install -g meshy-cli
meshy --version
meshy doctor
meshy auth login
meshy auth status
meshy balance get --format json
```

## Verified setup status

- Meshy CLI `1.2.0` is installed and detected by the local controller.
- `meshy doctor` passed.
- OAuth device-code authentication is valid for the default profile.
- Live balance: 1,455 credits (1,240 monthly; 215 permanent).
- A01 preflight passes catalog, reference, SHA-256, brief, source-register, and output-path checks.
- A01 T2.5/N1 endpoint dry-run was valid and submitted no task.
- The exact live endpoint dry-run did not return an estimated-credit field, so approval remains blocked until the cost is available through a verified live estimate.
- No paid generation, rigging, animation, purchase, or subscription operation was executed.

Use the official browser device-code flow. Do not provide a password or API key to Copilot or place secrets in project files.

## Install after setup approval

Installing a package and authenticating are setup actions. They are not 3D generation and do not consume character-production credits, but they still require explicit user action.

Do not use `MESHY_API_KEY` in project configuration or logs.

## Animation catalog

The controller requires the future animation files to contain verified action IDs:

- `00_Project_Control/MASTER_ANIMATION_CATALOG.json`
- `00_Project_Control/ANIMATION_PRESETS.json`
- `00_Project_Control/CHARACTER_ANIMATION_MAP.json`
- `00_Project_Control/MESHY_ANIMATION_LIBRARY.json`

No catalog or action IDs were present during setup. Do not invent IDs or assign animations before querying the authenticated Meshy animation library.
