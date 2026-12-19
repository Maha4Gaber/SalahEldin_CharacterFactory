# EGY_1990_2011_INFANTRY_SOLDIER_A01 — Revised Cost Calibration

**Revision:** v003
**Verification date:** 2026-12-19
**Status:** REVIEW ONLY — NO PAID TASK — NO PRODUCTION APPROVAL

## Character verification

- Master Catalog ID: `EGY_1990_2011_INFANTRY_SOLDIER_A01`
- 3D-active queue: eligible
- Approved reference: `characters/egyptian/EGY_1990_2011_INFANTRY_SOLDIER_A01/Reference/EGY_1990_2011_INFANTRY_SOLDIER_A01_REFERENCE_v001.png`
- Reference checksum: `6b6b27da273353237f593130d0100f478c31eb4eac8ff8c924f5eab8d099dbb3`
- Character Brief: `00_Project_Control/Character_Briefs/EGY_1990_2011_INFANTRY_SOLDIER_A01_Character_Brief.md`
- Source Register: `research/source_register.csv`, `REF-1990S-001`
- Character-folder GLB count: 0
- Workspace legacy GLB count: 3; no legacy file is this character's generation target and none was overwritten

Preflight passes catalog, reference existence, checksum, brief, source register, and target availability. No approval or paid task has been created.

## Meshy configuration

- Geometry: `meshy-t2.5`
- Texture: `meshy-n1`
- Output: GLB
- Target polycount: 15,000 triangles
- Rig: biped
- Candidate height: 1.75 m, only for a future actual rigging request
- Current CLI: `1.2.0`
- `meshy doctor`: passed
- Authentication: valid OAuth profile
- Live balance: 1,455 credits

## Current official pricing evidence

Official pricing checked on 2026-12-19:

| Operation | Published standalone price |
|---|---:|
| T2.5/N1 Image-to-3D | 15 credits |
| Rigging Check | 1 credit |
| Biped Rigging | 5 credits |
| 10-action Animation task | 30 credits (10 × 3) |

The live Image-to-3D endpoint dry-run was valid and submitted no task, but the returned data did not expose an exact estimated-credit field. The project snapshot therefore cannot claim a live exact account-specific estimate.

## 10-action package

The live biped library confirms:

| Package slot | Action | ID | Type |
|---|---|---:|---|
| Idle | Idle | 0 | Exact |
| Casual Walk | Casual Walk | 30 | Exact |
| Tactical Walk | Sneaky Walk | 559 | Closest alternative |
| Run | Run 2 | 14 | Exact |
| Sprint | Lean Forward Sprint | 509 | Closest alternative |
| Crouch Idle | Crouch and Step Back | 404 | Closest alternative |
| Crouch Walk | Cautious Crouch Walk Forward | 524 | Verified alternative |
| Aim Rifle | Rifle Aim Turn Right | 585 | Rifle-associated alternative |
| Reload Rifle | Standing Reload | 170 | Closest alternative |
| Hit Reaction | Hit Reaction | 178 | Exact |

Exact “Tactical Walk,” stationary “Crouch Idle,” exact stationary “Aim Rifle,” and exact “Reload Rifle” actions were not found. Weapon-associated alternatives require compatibility with the final modeled character and do not establish that a real weapon was documented.

## Previous estimate versus actual user report

- Previous standalone-line-item package: **51 credits**
  - 15 generation
  - 1 rigging check
  - 5 rigging
  - 30 animations
- User-reported manual complete result: **30 credits**
  - Complete model
  - Rigging
  - All 10 animations
- Difference: **21 credits below the previous standalone total**

## Difference investigation

The available evidence does **not** establish a verified explanation for the 21-credit difference.

Available evidence:

- User reports that the manual production result was complete and cost 30 credits.
- Live account task history contains no API task records for the character or workflow.
- No Meshy transaction/task receipt, rig task ID, animation task ID, operation journal, or manual workflow screenshot is present.
- The previous 51-credit figure is an additive official standalone-price package.
- Official current standalone prices are generation 15, rigging 5, and animation 30 for 10 actions.
- Rigging Check is 1 additional credit and is optional in automatic future workflow unless included by the project safety gate.
- Meshy may provide built-in walking/running animations with rigging; it may also apply web/manual package behavior not visible in the API task history. This is a hypothesis, not evidence.

Missing evidence needed to reconcile 30 credits exactly:

1. The manual run's task or operation IDs.
2. The selected manual generation model and texture model.
3. Whether generation used a 2K texture, mesh-only, or another configuration.
4. Whether a rigging task was separately billed or was included/bundled.
5. Whether 10 animation actions were actually billed or bundled.
6. Whether Meshy credited/refunded any operation.
7. Transaction history or invoice/usage breakdown.

Because that evidence is unavailable, the report does not claim the 30-credit result proves that standalone API prices are wrong, or that it is a guaranteed future package price.

## Controller calibration

The controller now records this result as a character-specific calibration sample only:

- Character: `EGY_1990_2011_INFANTRY_SOLDIER_A01`
- Evidence: user-reported manual complete workflow
- Reported total: 30 credits
- Transaction/task records: unavailable
- Operation breakdown: unavailable
- Applies universally: no
- ApprovalReady: no

It must not replace the published standalone price calculation for future characters or future unverified estimates.

## Corrected expected-cost views

### Standalone/API-style published-line-item estimate

| Package | Credits |
|---|---:|
| 10-action package: generation + rigging + 10 animations | 50 |
| Plus Rigging Check | 51 |

### Character-specific manual calibration

| Package | User-reported credits |
|---|---:|
| Complete model, rigging, 10 animations | 30 |

This is a real user-reported result, not an independently verified API transaction. It is retained for character-specific comparison only.

### 3-action previous package comparison

- Generation: 15
- Rigging: 5
- 3 animations: 9
- **Standalone total: 29**
- **Plus Rigging Check: 30**

## Remaining balance

Live Meshy balance: 1,455 credits.

| Package | Expected credits | Remaining balance |
|---|---:|---:|
| Character-specific 30-credit report | 30 | 1,425 |
| Standalone published core package | 50 | 1,405 |
| Standalone core plus Rigging Check | 51 | 1,404 |

The 30-credit remaining-balance view is not a guaranteed future package price.

## Remaining uncertainties

- Exact live T2.5/N1 price in a request-bound estimate.
- Manual workflow operation breakdown.
- Whether all 10 animations were separate operations.
- Whether rigging was separately billed.
- Whether a web/manual workflow used package/bundle behavior absent from API evidence.
- Whether a refund, credit, promotion, or plan credit affected the manual result.
- Whether future character retries or remesh operations add cost.

## Production stop

No model was generated.
No rigging or animation task was launched.
No credit was consumed.
No production approval was created.
The character remains ready for review, not production.
