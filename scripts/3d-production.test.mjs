import assert from "node:assert/strict";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  approveEstimate,
  assertBudget,
  buildDryRunArgs,
  calculateWorkflowCost,
  createEstimate,
  inspectGlb,
  nextVersionPath,
  parseApprovalPhrase,
  parseDryRunEstimate,
  preflight,
  redactSecrets,
  validateCharacterIds,
  validateGlbFiles,
} from "./3d-production.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FIRST_ID = "EGY_1948_INFANTRY_SOLDIER_A01";

function createGlb() {
  const json = Buffer.from(JSON.stringify({
    asset: { version: "2.0" },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
    accessors: [{ count: 3 }],
    materials: [{}],
  }));
  const paddedLength = Math.ceil(json.length / 4) * 4;
  const paddedJson = Buffer.alloc(paddedLength, 0x20);
  json.copy(paddedJson);
  const totalLength = 12 + 8 + paddedLength;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);
  const chunkHeader = Buffer.alloc(8);
  chunkHeader.writeUInt32LE(paddedLength, 0);
  chunkHeader.writeUInt32LE(0x4e4f534a, 4);
  return Buffer.concat([header, chunkHeader, paddedJson]);
}

function makeFixture(t) {
  const root = mkdtempSync(path.join(os.tmpdir(), "character-factory-3d-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const relative of [
    "project_config/3d-production.json",
    "00_Project_Control/Character_Master_List.json",
    "00_Project_Control/Character_Reference_Completed_Queue.json",
    "00_Project_Control/Character_3D_Active_Queue.json",
    "00_Project_Control/Character_3D_Deferred_Queue.json",
    "00_Project_Control/Character_3D_Completed_Queue.json",
    "00_Project_Control/Character_Briefs/EGY_1948_INFANTRY_SOLDIER_A01_Character_Brief.md",
  ]) {
    const destination = path.join(root, relative);
    mkdirSync(path.dirname(destination), { recursive: true });
    copyFileSync(path.join(REPO, relative), destination);
  }
  const referenceRelative = "characters/egyptian/EGY_1948_INFANTRY_SOLDIER_A01/Reference/EGY_1948_INFANTRY_SOLDIER_A01_REFERENCE_v001.png";
  const referencePath = path.join(root, referenceRelative);
  mkdirSync(path.dirname(referencePath), { recursive: true });
  copyFileSync(path.join(REPO, referenceRelative), referencePath);
  return root;
}

test("stable IDs must be active and unique", () => {
  assert.deepEqual(validateCharacterIds([FIRST_ID], new Set([FIRST_ID])), [FIRST_ID]);
  assert.throws(() => validateCharacterIds(["EGY_1900_FUTURE_A01"], new Set([FIRST_ID])), /not in the approved 3D active queue/);
  assert.throws(() => validateCharacterIds([FIRST_ID, FIRST_ID], new Set([FIRST_ID])), /Duplicate/);
  assert.throws(() => validateCharacterIds(["EGY_1948_INVALID_v001"], new Set(["EGY_1948_INVALID_v001"])), /Invalid stable/);
});

test("preflight verifies approved reference, checksum, brief, source register, and missing reference", (t) => {
  const root = makeFixture(t);
  const report = preflight(root, [FIRST_ID], () => ({ ok: false, status: 1, stdout: "", stderr: "" }));
  assert.equal(report.characters[0].approvedReferenceExists, true);
  assert.equal(report.characters[0].approvedReferenceHashMatches, true);
  assert.equal(report.characters[0].briefExists, true);
  assert.equal(report.characters[0].sourceRegisterFound, true);
  assert.equal(report.meshy.installed, false);
  assert.equal(report.ready, false);
  const reference = path.join(root, report.characters[0].approvedReferencePath);
  rmSync(reference);
  const missing = preflight(root, [FIRST_ID], () => ({ ok: false, status: 1, stdout: "", stderr: "" }));
  assert.equal(missing.characters[0].approvedReferenceExists, false);
  assert.equal(missing.characters[0].approvedReferenceHashMatches, false);
});

test("Meshy dry-run estimates parse without invoking a paid operation", () => {
  assert.equal(parseDryRunEstimate('{"estimated_credits":15}'), 15);
  assert.equal(parseDryRunEstimate("estimated_credits: 5"), 5);
  assert.throws(() => parseDryRunEstimate("no price reported"), /did not contain/);
  const args = buildDryRunArgs("image-to-3d", {
    imagePath: "C:\\project\\reference.png",
    aiModel: "meshy-t2.5",
    textureModel: "meshy-n1",
    targetPolycount: 15000,
  });
  assert.ok(args.includes("--dry-run"));
  assert.ok(args.includes("meshy-t2.5"));
  assert.throws(() => buildDryRunArgs("animation", { actionIds: [] }), /verified Meshy action IDs/);
  assert.throws(() => buildDryRunArgs("animation", { actionIds: Array.from({ length: 11 }, (_, i) => i) }), /at most 10/);
});

test("batch estimates sum dry-run costs and remain request-bound", (t) => {
  const root = makeFixture(t);
  const secondId = "EGY_1948_INFANTRY_NCO_A01";
  const references = JSON.parse(readFileSync(path.join(root, "00_Project_Control/Character_Reference_Completed_Queue.json"), "utf8"));
  const active = JSON.parse(readFileSync(path.join(root, "00_Project_Control/Character_3D_Active_Queue.json"), "utf8"));
  const secondRef = references.entries.find((entry) => entry.character_id === secondId);
  const secondActive = active.entries.find((entry) => entry.character_id === secondId);
  assert.ok(secondRef);
  assert.ok(secondActive);
  const secondBrief = `00_Project_Control/Character_Briefs/${secondId}_Character_Brief.md`;
  const secondBriefPath = path.join(root, secondBrief);
  mkdirSync(path.dirname(secondBriefPath), { recursive: true });
  copyFileSync(path.join(REPO, secondBrief), secondBriefPath);
  const secondReferencePath = path.join(root, secondRef.approved_reference_path);
  mkdirSync(path.dirname(secondReferencePath), { recursive: true });
  copyFileSync(path.join(REPO, secondRef.approved_reference_path), secondReferencePath);
  const fakePreflight = {
    ready: true,
    meshy: { authenticated: true, availableCredits: 100 },
  };
  const request = createEstimate(
    root,
    [FIRST_ID, secondId],
    ["image-to-3d"],
    () => ({ ok: true, status: 0, stdout: '{"estimated_credits":15}', stderr: "" }),
    {
      cliAvailable: true,
      preflightResult: fakePreflight,
      now: new Date("2026-12-19T12:00:00.000Z"),
    },
  );
  assert.equal(request.totalCredits, 30);
  assert.equal(request.approvalReady, true);
  assert.equal(request.perCharacter.length, 2);
  assert.equal(request.perCharacter[0].estimates[0].liveDryRun, true);
  assert.equal(existsSync(path.join(root, "00_Project_Control/3D_Production_Requests", request.requestId, "estimate.json")), true);
});

test("budget approval must exactly match IDs and total and cannot exceed its limit", (t) => {
  const root = makeFixture(t);
  const request = createEstimate(
    root,
    [FIRST_ID],
    ["image-to-3d"],
    () => ({ ok: true, status: 0, stdout: '{"estimated_credits":15}', stderr: "" }),
    {
      cliAvailable: true,
      preflightResult: { ready: true, meshy: { authenticated: true, availableCredits: 50 } },
      now: new Date("2026-12-19T12:00:00.000Z"),
    },
  );
  assert.throws(
    () => approveEstimate(root, request.requestId, "APPROVE COST: 14 FOR: EGY_1948_INFANTRY_SOLDIER_A01", new Date(request.createdAt)),
    /must equal the estimate/,
  );
  assert.throws(
    () => approveEstimate(root, request.requestId, "APPROVE COST: 15 FOR: EGY_1948_INFANTRY_NCO_A01", new Date(request.createdAt)),
    /do not exactly match/,
  );
  const approved = approveEstimate(
    root,
    request.requestId,
    `APPROVE COST: 15 FOR: ${FIRST_ID}`,
    new Date(request.createdAt),
  );
  assert.equal(approved.approvedCredits, 15);
  assert.equal(approved.planHash, request.planHash);
  assert.throws(() => assertBudget(20, 6, 15), /Budget limit exceeded/);
  assert.deepEqual(parseApprovalPhrase(`APPROVE COST: 15 FOR: ${FIRST_ID}`).ids, [FIRST_ID]);
});

test("unverified estimates cannot be approved and paid execution is blocked without approval", (t) => {
  const root = makeFixture(t);
  const request = createEstimate(
    root,
    [FIRST_ID],
    ["image-to-3d", "rigging", "animation"],
    () => ({ ok: false, status: 1, stdout: "", stderr: "CLI missing" }),
    {
      cliAvailable: false,
      preflightResult: { ready: false, meshy: { authenticated: false, availableCredits: null } },
      now: new Date("2026-12-19T12:00:00.000Z"),
    },
  );
  assert.equal(request.totalCredits, null);
  assert.equal(request.approvalReady, false);
  assert.throws(
    () => approveEstimate(root, request.requestId, `APPROVE COST: 20 FOR: ${FIRST_ID}`, new Date(request.createdAt)),
    /not ready for approval/,
  );
});

test("version selection protects existing GLBs and validates GLB structure", (t) => {
  const directory = mkdtempSync(path.join(os.tmpdir(), "factory-glb-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const first = path.join(directory, `${FIRST_ID}_GENERATION_v001.glb`);
  writeFileSync(first, createGlb());
  const next = nextVersionPath(directory, FIRST_ID, "GENERATION");
  assert.equal(path.basename(next), `${FIRST_ID}_GENERATION_v002.glb`);
  const report = inspectGlb(readFileSync(first));
  assert.equal(report.valid, true);
  assert.equal(report.meshCount, 1);
  assert.equal(report.triangleCount, 1);
  assert.equal(validateGlbFiles([first])[0].valid, true);
  const corrupted = Buffer.from(createGlb());
  corrupted.writeUInt32LE(999, 8);
  assert.throws(() => inspectGlb(corrupted), /length mismatch/);
});

test("workflow calibration remains character-specific and separated from published standalone prices", (t) => {
  const root = makeFixture(t);
  const cost = calculateWorkflowCost(
    root,
    "EGY_1990_2011_INFANTRY_SOLDIER_A01",
    ["image-to-3d", "rigging", "animation"],
  );
  assert.equal(cost.publishedStandaloneCredits, 50);
  assert.equal(cost.characterCalibrationCredits, 30);
  assert.equal(cost.characterCalibrationEvidence, "USER_REPORTED_MANUAL_PRODUCTION");
  assert.equal(cost.characterCalibrationVerified, false);
  assert.equal(cost.characterSpecificOnly, true);
});

test("logs redact credentials and operation dependencies are enforced by the CLI parser", () => {
  assert.equal(redactSecrets("MESHY_API_KEY=msy_abcdefghijk123456"), "MESHY_API_KEY=[REDACTED]");
  assert.throws(
    () => buildDryRunArgs("rigging", { rigType: "unknown" }),
    /explicitly configured/,
  );
});
