import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  acceptBatchFinalQc,
  authorizeBatch,
  authorizeGitHubDelivery,
  batchStatus,
  createGitDeliveryPlan,
  deliverBatch,
  estimateBatch,
  executeBatch,
  isExpectedMeshyTaskType,
  parseBatchApprovalPhrase,
  parseCliJson,
  preflightBatch,
  recordVerifiedBatchBalance,
  runBatchQc,
  validateGitDeliveryPlan,
} from "./batch-production.mjs";
import { createFakeMeshyRunner } from "./fake-meshy-runner.mjs";

const BATCH_ID = "BATCH-TEST-001";
const SOURCE_ID = "REF-TEST-001";
const SOURCE_URL = "https://example.test/verified-source";
const TEST_IDS = [
  "EGY_TEST_CHARACTER_01",
  "EGY_TEST_CHARACTER_02",
  "EGY_TEST_CHARACTER_03",
];
const PRICE_CONFIG = {
  image_to_3d_configurations: {
    "meshy-t2.5/meshy-n1": {
      credits: 15,
      source: "https://docs.meshy.ai/en/api/pricing",
      verified: true,
    },
  },
  rigging_check: { credits: 1, source: "https://docs.meshy.ai/en/api/pricing", verified: true },
  rigging: { credits: 5, source: "https://docs.meshy.ai/en/api/pricing", verified: true },
  animation_per_action: { credits: 3, source: "https://docs.meshy.ai/en/api/pricing", verified: true },
};

function digest(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function writeJson(file, value) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function buildProfile(actionCount = 10) {
  return {
    status: "CONFIGURED",
    rigType: "biped",
    operations: ["image-to-3d", "rigging-check", "rigging", "animation"],
    generation: {
      aiModel: "meshy-t2.5",
      textureModel: "meshy-n1",
      targetPolycount: 15000,
      outputFormat: "glb",
    },
    animationPackage: {
      verified: true,
      actions: Array.from({ length: actionCount }, (_, index) => ({
        actionId: index,
        name: `Test Action ${index}`,
        key: `Test_Action_${index}`,
        rigType: "biped",
        verified: true,
      })),
    },
  };
}

function makeFixture(ids = [TEST_IDS[0]], options = {}) {
  const root = mkdtempSync(path.join(os.tmpdir(), `batch-controller-${randomUUID()}-`));
  const catalogPath = "00_Project_Control/Character_Master_List.json";
  const referenceQueuePath = "00_Project_Control/Character_Reference_Completed_Queue.json";
  const activeQueuePath = "00_Project_Control/Character_3D_Active_Queue.json";
  const deferredQueuePath = "00_Project_Control/Character_3D_Deferred_Queue.json";
  const completedQueuePath = "00_Project_Control/Character_3D_Completed_Queue.json";
  const sourceRegisterPath = "research/source_register.csv";
  const records = [];
  const approvedReferences = [];
  const activeEntries = [];
  const profiles = {};
  for (const id of ids) {
    const referencePath = `characters/egyptian/${id}/Reference/${id}_REFERENCE_v001.png`;
    const referenceBuffer = Buffer.from(`reference:${id}`);
    mkdirSync(path.dirname(path.join(root, referencePath)), { recursive: true });
    writeFileSync(path.join(root, referencePath), referenceBuffer);
    const briefPath = `00_Project_Control/Character_Briefs/${id}_Character_Brief.md`;
    if (!options.missingBriefId || options.missingBriefId !== id) {
      mkdirSync(path.dirname(path.join(root, briefPath)), { recursive: true });
      writeFileSync(
        path.join(root, briefPath),
        `# ${id}\nSource: ${SOURCE_ID}\n${SOURCE_URL}\n`,
      );
    }
    records.push({
      "Character ID": id,
      "Main Category": "Military",
      Faction: "Test faction",
      "Historical Period": "Test period",
      Role: "Test role",
      "Outfit Requirements": "Supported test requirements",
      "Equipment Requirements": "None specified",
      "Weapon Requirements": "None specified",
      "Historical Confidence": "VERIFIED",
      "Evidence / Reference Requirements": SOURCE_ID,
    });
    approvedReferences.push({
      character_id: id,
      status: options.unapprovedReferenceId === id ? "REFERENCE_PENDING" : "REFERENCE_APPROVED",
      approved_reference_path: referencePath,
      version: "v001",
      sha256: digest(referenceBuffer),
    });
    activeEntries.push({ character_id: id, character_brief_path: briefPath });
    profiles[id] = options.configById?.[id] ?? buildProfile();
  }
  writeJson(path.join(root, catalogPath), { records });
  writeJson(path.join(root, referenceQueuePath), { entries: approvedReferences });
  writeJson(path.join(root, activeQueuePath), { entries: activeEntries });
  writeJson(path.join(root, deferredQueuePath), { entries: [] });
  writeJson(path.join(root, completedQueuePath), { entries: [] });
  mkdirSync(path.dirname(path.join(root, sourceRegisterPath)), { recursive: true });
  writeFileSync(
    path.join(root, sourceRegisterPath),
    `reference_id,title,creator,source_url\n${SOURCE_ID},Test source,Test creator,${SOURCE_URL}\n`,
  );
  const config = {
    catalog_path: catalogPath,
    approved_reference_queue_path: referenceQueuePath,
    active_3d_queue_path: activeQueuePath,
    deferred_3d_queue_path: deferredQueuePath,
    completed_3d_queue_path: completedQueuePath,
    source_register_path: sourceRegisterPath,
    batch_pricing: PRICE_CONFIG,
    batch_authorization_max_age_minutes: 60,
    character_profiles: profiles,
  };
  writeJson(path.join(root, "project_config/3d-production.json"), config);
  writeJson(path.join(root, "00_Project_Control/Character_3D_Batch_Manifest.json"), {
    schema_version: "2.0",
    project_plan_version: "4.0",
    batch_id: BATCH_ID,
    character_ids: ids,
    batch_status: "PREFLIGHT_PENDING",
    github_remote_name: "origin",
    github_branch: "main",
  });
  return { root, ids };
}

async function setupAuthorized(root, ids, options = {}) {
  const estimate = estimateBatch(root, BATCH_ID);
  assert.ok(Number.isFinite(estimate.totalCredits), JSON.stringify({
    costs: estimate.perCharacter,
    preflight: preflightBatch(root, BATCH_ID).report.characters,
  }, null, 2));
  const balanceRunner = options.balanceRunner ?? {
    async getBalance() { return { available_credits: options.balance ?? 2000 }; },
  };
  const balanced = await recordVerifiedBatchBalance(root, BATCH_ID, balanceRunner);
  const phrase = `APPROVE BATCH: ${BATCH_ID} CREDITS: ${options.approvedCredits ?? balanced.totalCredits} FOR: ${ids.join(",")}`;
  const approval = authorizeBatch(root, BATCH_ID, phrase);
  return { estimate: balanced, approval };
}

function withFixture(ids, options, callback) {
  const fixture = makeFixture(ids, options);
  return callback(fixture).finally(() => rmSync(fixture.root, { recursive: true, force: true }));
}

test("single-character batch executes with fake Meshy and records versioned outputs", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner();
    const result = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(result.status, "AWAITING_QC");
    assert.equal(result.spentCredits, 51);
    assert.equal(result.characterStates[0].status, "AWAITING_QC");
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 4);
    assert.ok(result.characterStates[0].tasks.every((task) => task.status === "SUCCEEDED"));
  });
});

test("multi-character production runs sequentially and isolates each state", async () => {
  await withFixture(TEST_IDS.slice(0, 2), {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner();
    const result = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.deepEqual(result.characterStates.map((item) => item.status), ["AWAITING_QC", "AWAITING_QC"]);
    assert.equal(result.spentCredits, 102);
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 8);
  });
});

test("full sixteen-character fake batch completes without real Meshy calls", async () => {
  const ids = Array.from({ length: 16 }, (_, index) => `EGY_TEST_CHARACTER_${String(index + 1).padStart(2, "0")}`);
  await withFixture(ids, {}, async ({ root }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner();
    const result = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(result.characterStates.length, 16);
    assert.ok(result.characterStates.every((item) => item.status === "AWAITING_QC"));
    assert.equal(result.spentCredits, 16 * 51);
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 64);
  });
});

test("missing approved reference blocks local preflight", async () => {
  await withFixture([TEST_IDS[0]], { unapprovedReferenceId: TEST_IDS[0] }, async ({ root }) => {
    const { report } = preflightBatch(root, BATCH_ID);
    assert.equal(report.characters[0].status, "BLOCKED");
    assert.ok(report.characters[0].blockers.includes("REFERENCE_EXISTS_BUT_NOT_APPROVED"));
  });
});

test("missing brief blocks a character", async () => {
  await withFixture([TEST_IDS[0]], { missingBriefId: TEST_IDS[0] }, async ({ root }) => {
    const { report } = preflightBatch(root, BATCH_ID);
    assert.equal(report.characters[0].status, "MISSING_BRIEF");
    assert.ok(report.characters[0].blockers.includes("CHARACTER_BRIEF_MISSING"));
  });
});

test("unregistered source citation blocks a character", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root }) => {
    const brief = path.join(root, "00_Project_Control/Character_Briefs", `${TEST_IDS[0]}_Character_Brief.md`);
    writeFileSync(brief, "# Brief\nREF-NOT-REGISTERED\n");
    const { report } = preflightBatch(root, BATCH_ID);
    assert.equal(report.characters[0].status, "MISSING_SOURCE_REGISTER");
    assert.deepEqual(report.characters[0].sourceRegister.missingIds, ["REF-NOT-REGISTERED"]);
  });
});

test("registered Markdown source URLs retain balanced parentheses", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root }) => {
    const url = "https://example.test/archive_(catalog)/record";
    const brief = path.join(root, "00_Project_Control/Character_Briefs", `${TEST_IDS[0]}_Character_Brief.md`);
    writeFileSync(brief, `# Brief\n${SOURCE_ID}\n[Archive record](${url})\n`);
    writeFileSync(
      path.join(root, "research/source_register.csv"),
      `reference_id,title,creator,source_url\n${SOURCE_ID},Test source,Test creator,${url}\n`,
    );
    const { report } = preflightBatch(root, BATCH_ID);
    assert.deepEqual(report.characters[0].sourceRegister.missingUrls, []);
  });
});

test("duplicate IDs are flagged and cannot pass preflight", async () => {
  await withFixture([TEST_IDS[0], TEST_IDS[0]], {}, async ({ root }) => {
    const { report } = preflightBatch(root, BATCH_ID);
    assert.equal(report.uniqueCharacterCount, 1);
    assert.equal(report.readyCount, 0);
    assert.ok(report.characters.every((item) => item.blockers.includes("DUPLICATE_CHARACTER_ID")));
  });
});

test("invalid or non-catalog ID is blocked rather than substituted", async () => {
  await withFixture(["EGY_TEST_CHARACTER_01"], {}, async ({ root }) => {
    const manifestPath = path.join(root, "00_Project_Control/Character_3D_Batch_Manifest.json");
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    manifest.character_ids = ["EGY_TEST_CHARACTER_01", "EGY_TEST_CHARACTER_99"];
    writeJson(manifestPath, manifest);
    const { report } = preflightBatch(root, BATCH_ID);
    assert.equal(report.characters[1].catalogRecordExists, false);
    assert.ok(report.characters[1].blockers.includes("CHARACTER_ID_NOT_IN_MASTER_CATALOG"));
  });
});

test("partial batch costs and executes only eligible manifest IDs", async () => {
  const ids = [TEST_IDS[0], TEST_IDS[1]];
  await withFixture(ids, { unapprovedReferenceId: TEST_IDS[1] }, async ({ root }) => {
    const { report } = preflightBatch(root, BATCH_ID);
    assert.deepEqual(report.eligibleCharacterIds, [TEST_IDS[0]]);
    assert.deepEqual(report.excludedCharacterIds, [TEST_IDS[1]]);
    assert.equal(report.preflightStatus, "PARTIAL");

    const { estimate } = await setupAuthorized(root, ids, { approvedCredits: 816 });
    assert.equal(estimate.totalCredits, 51);
    assert.equal(estimate.perCharacter[0].status, "VERIFIED");
    assert.equal(estimate.perCharacter[1].status, "EXCLUDED");
    assert.deepEqual(estimate.eligibleCharacterIds, [TEST_IDS[0]]);
    assert.deepEqual(estimate.excludedCharacterIds, [TEST_IDS[1]]);

    const runner = createFakeMeshyRunner();
    const result = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.deepEqual(result.characterStates.map((item) => item.status), ["AWAITING_QC", "BLOCKED"]);
    assert.ok(runner.calls
      .filter((call) => call.type === "createTask")
      .every((call) => call.request.characterId === TEST_IDS[0]));
  });
});

test("insufficient live balance cannot authorize a batch", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    const estimate = estimateBatch(root, BATCH_ID);
    const balanced = await recordVerifiedBatchBalance(root, BATCH_ID, {
      async getBalance() { return { available_credits: estimate.totalCredits - 1 }; },
    });
    assert.equal(balanced.authorizationReady, false);
    assert.throws(
      () => authorizeBatch(root, BATCH_ID, `APPROVE BATCH: ${BATCH_ID} CREDITS: 51 FOR: ${ids.join(",")}`),
      /blocked|budget|balance/i,
    );
  });
});

test("exact verified estimate and balance boundary can be authorized", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    const estimate = estimateBatch(root, BATCH_ID);
    const balanced = await recordVerifiedBatchBalance(root, BATCH_ID, {
      async getBalance() { return { available_credits: estimate.totalCredits }; },
    });
    const approval = authorizeBatch(
      root,
      BATCH_ID,
      `APPROVE BATCH: ${BATCH_ID} CREDITS: ${estimate.totalCredits} FOR: ${ids.join(",")}`,
    );
    assert.equal(balanced.authorizationReady, true);
    assert.equal(approval.approvedMaximumCredits, 51);
  });
});

test("unknown rig or animation settings block the estimate", async () => {
  const incomplete = buildProfile();
  incomplete.status = "NEEDS_CONFIGURATION";
  incomplete.rigType = null;
  incomplete.animationPackage = null;
  await withFixture([TEST_IDS[0]], {
    configById: { [TEST_IDS[0]]: incomplete },
  }, async ({ root }) => {
    const estimate = estimateBatch(root, BATCH_ID);
    assert.equal(estimate.costingReady, false);
    assert.equal(estimate.totalCredits, null);
    assert.equal(estimate.perCharacter[0].status, "EXCLUDED");
  });
});

test("unknown total remains blocked rather than reporting insufficient balance", async () => {
  const incomplete = buildProfile();
  incomplete.status = "NEEDS_CONFIGURATION";
  incomplete.rigType = null;
  incomplete.animationPackage = null;
  await withFixture([TEST_IDS[0]], {
    configById: { [TEST_IDS[0]]: incomplete },
  }, async ({ root }) => {
    const estimate = estimateBatch(root, BATCH_ID);
    assert.equal(estimate.totalCredits, null);
    const balanced = await recordVerifiedBatchBalance(root, BATCH_ID, {
      async getBalance() { return { available_credits: 1404 }; },
    });
    assert.equal(balanced.authorizationReady, false);
    assert.equal(balanced.totalCredits, null);
    assert.ok(!balanced.authorizationBlockers.includes("INSUFFICIENT_LIVE_BALANCE"));
    assert.equal(batchStatus(root, BATCH_ID).request.status, "BLOCKED");
  });
});

test("animation costs use actual action count and split requests at ten", async () => {
  await withFixture([TEST_IDS[0]], {
    configById: { [TEST_IDS[0]]: buildProfile(11) },
  }, async ({ root }) => {
    const estimate = estimateBatch(root, BATCH_ID);
    const animation = estimate.perCharacter[0].operations.find((item) => item.operation === "animation");
    assert.equal(animation.count, 11);
    assert.equal(animation.credits, 33);
    assert.deepEqual(animation.taskGroups.map((group) => group.length), [10, 1]);
  });
});

test("rig-incompatible action packages block costing", async () => {
  const profile = buildProfile();
  profile.animationPackage.actions[0].rigType = "quadruped";
  await withFixture([TEST_IDS[0]], {
    configById: { [TEST_IDS[0]]: profile },
  }, async ({ root }) => {
    const estimate = estimateBatch(root, BATCH_ID);
    assert.equal(estimate.costingReady, false);
    assert.equal(estimate.perCharacter[0].totalCredits, null);
  });
});

test("changed config invalidates the signed estimate before production", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const configPath = path.join(root, "project_config/3d-production.json");
    const config = JSON.parse(readFileSync(configPath, "utf8"));
    config.character_profiles[ids[0]].generation.targetPolycount += 1;
    writeJson(configPath, config);
    await assert.rejects(() => executeBatch(root, BATCH_ID, createFakeMeshyRunner()), /changed|configuration/i);
  });
});

test("execution without explicit authorization makes no task calls", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root }) => {
    estimateBatch(root, BATCH_ID);
    const runner = createFakeMeshyRunner();
    await assert.rejects(() => executeBatch(root, BATCH_ID, runner), /authorization/i);
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 0);
  });
});

test("ambiguous create response pauses and never resubmits that stage", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner({ ambiguousCreateAt: 1 });
    const first = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(first.status, "PAUSED");
    assert.equal(first.characterStates[0].status, "NEEDS_RECONCILIATION");
    const second = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(second.status, "PAUSED");
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 1);
  });
});

test("pending task resumes by task ID instead of another paid submission", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner({ pendingFirstTask: true });
    const getTask = runner.getTask.bind(runner);
    let hold = true;
    runner.getTask = async (id) => {
      if (hold) {
        hold = false;
        runner.calls.push({ type: "getTask", taskId: id });
        return { id, status: "IN_PROGRESS", consumed_credits: null };
      }
      return getTask(id);
    };
    const first = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(first.status, "PAUSED");
    const second = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(second.status, "AWAITING_QC");
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 4);
  });
});

test("confirmed task failure is isolated and does not retry", async () => {
  await withFixture(TEST_IDS.slice(0, 2), {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner({
      failOperation: "rigging",
      failCharacterId: ids[0],
    });
    const result = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(result.characterStates[0].status, "FAILED");
    assert.equal(result.characterStates[1].status, "AWAITING_QC");
    assert.equal(runner.calls.filter((call) => call.type === "createTask" && call.request.characterId === ids[0]).length, 3);
    assert.equal(runner.calls.filter((call) => call.type === "createTask" && call.request.characterId === ids[1]).length, 4);
  });
});

test("actual task cost above the approved maximum pauses the batch immediately", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids, { approvedCredits: 51 });
    const runner = createFakeMeshyRunner({ costs: { animation: 40 } });
    const result = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(result.status, "PAUSED");
    assert.equal(result.characterStates[0].status, "BLOCKED_BY_BUDGET");
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 4);
    assert.equal(result.spentCredits, 61);
  });
});

test("failed rigging check prevents rigging and animation tasks", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner({ riggable: false });
    const result = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(result.characterStates[0].status, "BLOCKED");
    assert.deepEqual(
      runner.calls.filter((call) => call.type === "createTask").map((call) => call.request.operation),
      ["image-to-3d", "rigging-check"],
    );
  });
});

test("transient GLB download resumes without a second paid task", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner({ downloadFailures: 1 });
    const first = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(first.status, "PAUSED");
    assert.equal(first.spentCredits, 15);
    const second = await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(second.status, "AWAITING_QC");
    assert.equal(second.spentCredits, 51);
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 4);
  });
});

test("untracked existing GLB is protected and blocks production", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    const extraGlb = path.join(root, "characters/egyptian", ids[0], "Generation", `${ids[0]}_GENERATION_v001.glb`);
    mkdirSync(path.dirname(extraGlb), { recursive: true });
    writeFileSync(extraGlb, Buffer.from("preserve-me"));
    const before = digest(readFileSync(extraGlb));
    const { report } = preflightBatch(root, BATCH_ID);
    assert.equal(report.characters[0].status, "EXISTING_OUTPUT_REQUIRES_RECONCILIATION");
    assert.equal(digest(readFileSync(extraGlb)), before);
  });
});

test("read-only preflight can be repeated without invoking the Meshy runner", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root }) => {
    const first = preflightBatch(root, BATCH_ID).report;
    const second = preflightBatch(root, BATCH_ID).report;
    assert.equal(first.characters[0].status, "READY");
    assert.equal(second.characters[0].status, "READY");
  });
});

test("successful Blender QC is recorded but not final-accepted automatically", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner();
    await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    const result = await runBatchQc(root, BATCH_ID, ids[0], async ({ inputs, actionPackage }) => ({
      status: "PASS",
      automatedStatus: "PASS",
      inputs: inputs.length,
      actionCount: actionPackage.actions.length,
      actionIds: inputs[0].actionIds,
    }));
    assert.equal(result.status, "PASS");
    assert.deepEqual(result.actionIds, batchStatus(root, BATCH_ID).request.characterStates[0]
      .tasks.find((task) => task.operation === "animation").actionIds);
    assert.equal(batchStatus(root, BATCH_ID).request.characterStates[0].status, "QC_PASSED");
    const manifest = JSON.parse(readFileSync(path.join(root, "00_Project_Control/Character_3D_Batch_Manifest.json"), "utf8"));
    assert.equal(manifest.final_acceptance, undefined);
  });
});

test("batch QC refuses to run when animation task action IDs are missing", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    await executeBatch(root, BATCH_ID, createFakeMeshyRunner(), { maxPolls: 1, pollIntervalMs: 0 });
    const state = batchStatus(root, BATCH_ID);
    const animationTask = state.request.characterStates[0].tasks
      .find((task) => task.operation === "animation");
    delete animationTask.actionIds;
    writeFileSync(
      path.join(root, "00_Project_Control/3D_Batch_Requests", BATCH_ID, state.request.requestId, "status.json"),
      `${JSON.stringify(state.request, null, 2)}\n`,
    );
    let runnerCalled = false;
    await assert.rejects(
      () => runBatchQc(root, BATCH_ID, ids[0], async () => {
        runnerCalled = true;
        return { status: "PASS" };
      }),
      /action IDs are missing/i,
    );
    assert.equal(runnerCalled, false);
  });
});

test("batch QC can be rerun after a visual-review result without new Meshy tasks", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    const runner = createFakeMeshyRunner();
    await executeBatch(root, BATCH_ID, runner, { maxPolls: 1, pollIntervalMs: 0 });
    const review = await runBatchQc(root, BATCH_ID, ids[0], async () => ({
      status: "NEEDS_VISUAL_REVIEW",
      automatedStatus: "PASS",
    }));
    assert.equal(review.status, "NEEDS_VISUAL_REVIEW");
    const rerun = await runBatchQc(root, BATCH_ID, ids[0], async ({ inputs }) => ({
      status: "PASS",
      automatedStatus: "PASS",
      inputs: inputs.length,
    }));
    assert.equal(rerun.status, "PASS");
    assert.equal(runner.calls.filter((call) => call.type === "createTask").length, 4);
  });
});

test("failed Blender QC prevents final acceptance and delivery planning", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    await executeBatch(root, BATCH_ID, createFakeMeshyRunner(), { maxPolls: 1, pollIntervalMs: 0 });
    await runBatchQc(root, BATCH_ID, ids[0], async () => ({ status: "FAIL", failures: ["bad mesh"] }));
    assert.throws(
      () => acceptBatchFinalQc(root, BATCH_ID, `ACCEPT BATCH: ${BATCH_ID} FOR: ${ids.join(",")}`),
      /pass Blender QC/i,
    );
    assert.throws(() => createGitDeliveryPlan(root, BATCH_ID), /pass QC|acceptance/i);
  });
});

test("delivery plan requires explicit user acceptance", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    await executeBatch(root, BATCH_ID, createFakeMeshyRunner(), { maxPolls: 1, pollIntervalMs: 0 });
    await runBatchQc(root, BATCH_ID, ids[0], async () => ({ status: "PASS" }));
    assert.throws(() => createGitDeliveryPlan(root, BATCH_ID), /explicit final acceptance/i);
  });
});

test("unapproved Git delivery does not invoke a push runner", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root }) => {
    let called = false;
    await assert.rejects(() => deliverBatch(root, BATCH_ID, {
      async pushAndVerify() { called = true; return { verified: true, commitHash: "abc", branch: "main" }; },
    }), /authorization/i);
    assert.equal(called, false);
  });
});

test("Git delivery plan rejects traversal paths and requires authorization", async () => {
  assert.throws(
    () => validateGitDeliveryPlan({ batchId: BATCH_ID }, ["../outside.glb"], {
      authorized: true, remoteName: "origin", branch: "main",
    }),
    /unsafe path/i,
  );
  assert.throws(
    () => validateGitDeliveryPlan({ batchId: BATCH_ID }, ["asset.glb"], {
      remoteName: "origin", branch: "main",
    }),
    /authorization/i,
  );
});

test("Git delivery runner failure is surfaced without a success-shaped report", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    await executeBatch(root, BATCH_ID, createFakeMeshyRunner(), { maxPolls: 1, pollIntervalMs: 0 });
    await runBatchQc(root, BATCH_ID, ids[0], async () => ({ status: "PASS" }));
    acceptBatchFinalQc(root, BATCH_ID, `ACCEPT BATCH: ${BATCH_ID} FOR: ${ids.join(",")}`);
    const plan = createGitDeliveryPlan(root, BATCH_ID);
    authorizeGitHubDelivery(
      root,
      BATCH_ID,
      `APPROVE GITHUB DELIVERY: ${BATCH_ID} BRANCH: ${plan.branch} PLAN: ${plan.planHash}`,
    );
    await assert.rejects(() => deliverBatch(root, BATCH_ID, {
      async pushAndVerify() { throw new Error("simulated push failure"); },
    }), /simulated push failure/);
  });
});

test("verified Git runner must confirm remote commit and every file checksum", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    await executeBatch(root, BATCH_ID, createFakeMeshyRunner(), { maxPolls: 1, pollIntervalMs: 0 });
    await runBatchQc(root, BATCH_ID, ids[0], async () => ({ status: "PASS" }));
    acceptBatchFinalQc(root, BATCH_ID, `ACCEPT BATCH: ${BATCH_ID} FOR: ${ids.join(",")}`);
    const plan = createGitDeliveryPlan(root, BATCH_ID);
    authorizeGitHubDelivery(
      root,
      BATCH_ID,
      `APPROVE GITHUB DELIVERY: ${BATCH_ID} BRANCH: ${plan.branch} PLAN: ${plan.planHash}`,
    );
    await assert.rejects(() => deliverBatch(root, BATCH_ID, {
      async pushAndVerify() {
        return { verified: false, commitHash: "abc123", branch: plan.branch, verifiedFiles: [] };
      },
    }), /verification/i);
  });
});

test("successful fake Git/LFS delivery records exact remote verification", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    await setupAuthorized(root, ids);
    await executeBatch(root, BATCH_ID, createFakeMeshyRunner(), { maxPolls: 1, pollIntervalMs: 0 });
    await runBatchQc(root, BATCH_ID, ids[0], async () => ({ status: "PASS" }));
    acceptBatchFinalQc(root, BATCH_ID, `ACCEPT BATCH: ${BATCH_ID} FOR: ${ids.join(",")}`);
    const plan = createGitDeliveryPlan(root, BATCH_ID);
    authorizeGitHubDelivery(
      root,
      BATCH_ID,
      `APPROVE GITHUB DELIVERY: ${BATCH_ID} BRANCH: ${plan.branch} PLAN: ${plan.planHash}`,
    );
    const requestId = batchStatus(root, BATCH_ID).request.requestId;
    const manifestPath = path.join(root, "00_Project_Control/Character_3D_Batch_Manifest.json");
    const approvalPath = path.join(root, "00_Project_Control/3D_Batch_Requests", BATCH_ID, requestId, "authorization.json");
    const manifestBefore = readFileSync(manifestPath);
    const approvalBefore = readFileSync(approvalPath);
    const result = await deliverBatch(root, BATCH_ID, {
      async pushAndVerify(deliveryPlan) {
        return {
          verified: true,
          branch: deliveryPlan.branch,
          commitHash: "a".repeat(40),
          verifiedFiles: deliveryPlan.files.map((file) => ({
            path: file,
            sha256: digest(readFileSync(path.join(root, file))),
          })),
        };
      },
    });
    assert.equal(result.verified, true);
    assert.equal(result.tracking, "LOCAL_ONLY");
    assert.equal(result.verifiedFiles.length, plan.files.length);
    assert.equal(readFileSync(manifestPath).equals(manifestBefore), true);
    assert.equal(readFileSync(approvalPath).equals(approvalBefore), true);
    assert.equal(
      JSON.parse(readFileSync(path.join(root, result.reportPath), "utf8")).commitHash,
      result.commitHash,
    );
    let duplicatePushCalled = false;
    await assert.rejects(() => deliverBatch(root, BATCH_ID, {
      async pushAndVerify() { duplicatePushCalled = true; },
    }), /already been verified/i);
    assert.equal(duplicatePushCalled, false);
  });
});

test("Meshy CLI v2 JSON envelopes are unwrapped and failures stay explicit", () => {
  const task = { id: "mesh-task-001", status: "PENDING" };
  const envelope = {
    schema_version: "meshy.cli/v2",
    command: "image-to-3d",
    ok: true,
    result: { task },
    error: null,
  };
  assert.deepEqual(parseCliJson(JSON.stringify(envelope), "Meshy CLI"), { task });
  assert.deepEqual(parseCliJson(JSON.stringify(task), "Meshy CLI"), task);
  assert.throws(
    () => parseCliJson(JSON.stringify({
      schema_version: "meshy.cli/v2",
      ok: false,
      result: null,
      error: { message: "Create failed." },
    }), "Meshy CLI"),
    /reported failure: Create failed/i,
  );
});

test("Meshy animation task type matches the API response, not the CLI command name", () => {
  assert.equal(isExpectedMeshyTaskType("animation", "animate"), true);
  assert.equal(isExpectedMeshyTaskType("animation", "animations"), false);
  assert.equal(isExpectedMeshyTaskType("animation", "rig"), false);
});

test("approval parser rejects duplicate and malformed IDs", () => {
  assert.throws(() => parseBatchApprovalPhrase("APPROVE COST: 50 FOR: A,B"), /APPROVE BATCH/i);
  assert.throws(
    () => parseBatchApprovalPhrase(`APPROVE BATCH: ${BATCH_ID} CREDITS: 51 FOR: ${TEST_IDS[0]},${TEST_IDS[0]}`),
    /unique/i,
  );
});

test("approval cannot substitute or reorder manifest IDs", async () => {
  await withFixture(TEST_IDS.slice(0, 2), {}, async ({ root, ids }) => {
    const estimate = estimateBatch(root, BATCH_ID);
    await recordVerifiedBatchBalance(root, BATCH_ID, {
      async getBalance() { return { available_credits: estimate.totalCredits }; },
    });
    assert.throws(
      () => authorizeBatch(
        root,
        BATCH_ID,
        `APPROVE BATCH: ${BATCH_ID} CREDITS: 102 FOR: ${ids[1]},${ids[0]}`,
      ),
      /exactly match/i,
    );
  });
});

test("approved references remain byte-identical after fake production", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root, ids }) => {
    const referencePath = path.join(root, "characters/egyptian", ids[0], "Reference", `${ids[0]}_REFERENCE_v001.png`);
    const before = digest(readFileSync(referencePath));
    await setupAuthorized(root, ids);
    await executeBatch(root, BATCH_ID, createFakeMeshyRunner(), { maxPolls: 1, pollIntervalMs: 0 });
    assert.equal(digest(readFileSync(referencePath)), before);
  });
});

test("balance runner response without a credit field is not accepted", async () => {
  await withFixture([TEST_IDS[0]], {}, async ({ root }) => {
    estimateBatch(root, BATCH_ID);
    await assert.rejects(() => recordVerifiedBatchBalance(root, BATCH_ID, {
      async getBalance() { return { account: { state: "active" } }; },
    }), /available-credit/i);
  });
});
