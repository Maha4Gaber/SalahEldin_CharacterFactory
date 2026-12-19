import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG_REL = "project_config/3d-production.json";

function inside(root, relative) {
  const full = path.resolve(root, relative);
  const base = path.resolve(root) + path.sep;
  if (!full.startsWith(base) && full !== path.resolve(root)) {
    throw new Error(`Path escapes project workspace: ${relative}`);
  }
  return full;
}

function readJson(root, relative) {
  return JSON.parse(readFileSync(inside(root, relative), "utf8"));
}

function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

export function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

export function redactSecrets(text) {
  return String(text ?? "")
    .replace(/\bmsy_[A-Za-z0-9_-]{8,}\b/g, "[REDACTED]")
    .replace(/\b(Bearer\s+)[A-Za-z0-9._~+/=-]+/gi, "$1[REDACTED]")
    .replace(/\b(API[_-]?KEY|TOKEN|SECRET)\s*[:=]\s*[^\s]+/gi, "$1=[REDACTED]");
}

export function validateCharacterIds(ids, activeIds) {
  if (!Array.isArray(ids) || ids.length === 0) {
    throw new Error("Provide one or more Character IDs.");
  }
  const seen = new Set();
  for (const id of ids) {
    if (typeof id !== "string" || !/^(?:[A-Z]{3}|HIST|FIC)_[A-Z0-9]+(?:_[A-Z0-9]+)*$/.test(id)) {
      throw new Error(`Invalid stable Character ID: ${String(id)}`);
    }
    if (seen.has(id)) throw new Error(`Duplicate Character ID: ${id}`);
    if (!activeIds.has(id)) throw new Error(`Character is not in the approved 3D active queue: ${id}`);
    seen.add(id);
  }
  return ids;
}

export function parseDryRunEstimate(output) {
  const text = String(output ?? "");
  try {
    const parsed = JSON.parse(text);
    const found = [];
    const visit = (value) => {
      if (!value || typeof value !== "object") return;
      for (const [key, child] of Object.entries(value)) {
        if (/^(estimated_credits|estimatedCredits|credit_cost|credits_required)$/i.test(key) &&
            Number.isFinite(Number(child))) found.push(Number(child));
        else visit(child);
      }
    };
    visit(parsed);
    if (found.length) return found[0];
  } catch {
    const match = text.match(/estimated[_ ]credits?\s*[:=]\s*(\d+(?:\.\d+)?)/i);
    if (match) return Number(match[1]);
  }
  throw new Error("Meshy dry-run did not contain a valid estimated credit cost.");
}

export function buildDryRunArgs(operation, options = {}) {
  const common = ["--dry-run", "--format", "json"];
  if (operation === "image-to-3d") {
    if (!options.imagePath) throw new Error("Image-to-3D dry-run requires an image path.");
    return [
      "image-to-3d", "create",
      "--image-url", options.imagePath,
      "--ai-model", options.aiModel,
      "--texture-model", options.textureModel,
      "--target-polycount", String(options.targetPolycount),
      "--target-formats", "glb",
      ...common,
    ];
  }
  if (operation === "rigging") {
    if (!["biped", "quadruped"].includes(options.rigType)) {
      throw new Error("Rigging dry-run requires an explicitly configured rig type.");
    }
    return ["rigging", "create", "--input-task-id", "00000000-0000-4000-8000-000000000000",
      "--animation-type", options.rigType, ...common];
  }
  if (operation === "animation") {
    if (!Array.isArray(options.actionIds) || options.actionIds.length === 0) {
      throw new Error("Animation dry-run requires verified Meshy action IDs.");
    }
    if (options.actionIds.length > 10) throw new Error("Meshy accepts at most 10 action IDs.");
    if (new Set(options.actionIds).size !== options.actionIds.length) {
      throw new Error("Meshy action IDs must not contain duplicates.");
    }
    return ["animations", "create", "--rig-task-id", "00000000-0000-4000-8000-000000000000",
      "--action-ids", ...options.actionIds.map(String), ...common];
  }
  throw new Error(`Unsupported operation: ${operation}`);
}

export function parseApprovalPhrase(phrase) {
  const match = String(phrase ?? "").match(/^APPROVE COST:\s*(\d+)\s+FOR:\s*([A-Z0-9_, -]+)$/);
  if (!match) throw new Error("Approval must match: APPROVE COST: <credits> FOR: <ID1,ID2>");
  const ids = match[2].split(",").map((id) => id.trim()).filter(Boolean);
  if (!ids.length) throw new Error("Approval does not contain Character IDs.");
  return { credits: Number(match[1]), ids };
}

export function calculateWorkflowCost(root, characterId, operations) {
  const config = readJson(root, CONFIG_REL);
  const snapshot = config.pricing_snapshot?.credits;
  if (!snapshot) throw new Error("Published pricing snapshot is missing.");

  const published = {
    "image-to-3d": snapshot.image_to_3d_t2_5_n1,
    rigging: snapshot.biped_rigging,
  };
  let publishedCredits = 0;
  for (const operation of operations) {
    if (!["image-to-3d", "rigging", "animation"].includes(operation)) {
      throw new Error(`Unsupported workflow operation: ${operation}`);
    }
    if (operation === "image-to-3d" || operation === "rigging") {
      publishedCredits += published[operation];
    }
  }

  const packageConfig = config.animation_packages?.[characterId];
  if (operations.includes("animation")) {
    if (packageConfig && Number.isInteger(packageConfig.actions_per_task) &&
        Number.isFinite(packageConfig.credits_per_action)) {
      publishedCredits += packageConfig.actions_per_task * packageConfig.credits_per_action;
    }
  }

  const calibration = config.workflow_calibration_samples?.[characterId];
  const operationsMatchCalibration = calibration &&
    canonical(calibration.reported_workflow_operations) === canonical(operations);
  return {
    publishedStandaloneCredits: publishedCredits,
    characterCalibrationCredits: operationsMatchCalibration
      ? calibration.actual_reported_total_credits
      : null,
    characterCalibrationEvidence: operationsMatchCalibration
      ? calibration.evidence_type
      : null,
    characterCalibrationVerified: operationsMatchCalibration
      ? calibration.task_transaction_records_available === true
      : false,
    characterSpecificOnly: Boolean(operationsMatchCalibration),
  };
}

export function assertBudget(approvedCredits, estimatedCredits, spentCredits = 0) {
  if (![approvedCredits, estimatedCredits, spentCredits].every(Number.isFinite) ||
      approvedCredits < 0 || estimatedCredits < 0 || spentCredits < 0) {
    throw new Error("Budget values must be finite, non-negative credits.");
  }
  if (spentCredits + estimatedCredits > approvedCredits) {
    throw new Error(`Budget limit exceeded: ${spentCredits} spent + ${estimatedCredits} planned > ${approvedCredits} approved.`);
  }
  return true;
}

export function nextVersionPath(directory, characterId, suffix) {
  let version = 1;
  let candidate;
  do {
    candidate = path.join(directory, `${characterId}_${suffix}_v${String(version).padStart(3, "0")}.glb`);
    version += 1;
  } while (existsSync(candidate));
  return candidate;
}

export function inspectGlb(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 20) {
    throw new Error("GLB file is too small to contain a valid header.");
  }
  if (buffer.readUInt32LE(0) !== 0x46546c67) throw new Error("Invalid GLB magic.");
  if (buffer.readUInt32LE(4) !== 2) throw new Error("Unsupported GLB version.");
  const declared = buffer.readUInt32LE(8);
  if (declared !== buffer.length) throw new Error("GLB length mismatch.");

  let offset = 12;
  let json = null;
  let binaryBytes = 0;
  while (offset + 8 <= buffer.length) {
    const length = buffer.readUInt32LE(offset);
    const type = buffer.readUInt32LE(offset + 4);
    offset += 8;
    if (offset + length > buffer.length) throw new Error("GLB chunk exceeds file length.");
    if (type === 0x4e4f534a) {
      if (json) throw new Error("GLB contains multiple JSON chunks.");
      const text = buffer.subarray(offset, offset + length).toString("utf8").replace(/\0+$/g, "").trim();
      try { json = JSON.parse(text); } catch { throw new Error("GLB JSON chunk is invalid."); }
    } else {
      binaryBytes += length;
    }
    offset += length;
  }
  if (offset !== buffer.length || !json) throw new Error("GLB has malformed chunk boundaries.");

  const meshes = Array.isArray(json.meshes) ? json.meshes : [];
  const skins = Array.isArray(json.skins) ? json.skins : [];
  const animations = Array.isArray(json.animations) ? json.animations : [];
  const materials = Array.isArray(json.materials) ? json.materials : [];
  const images = Array.isArray(json.images) ? json.images : [];
  const scenes = Array.isArray(json.scenes) ? json.scenes : [];
  let triangleCount = 0;
  for (const mesh of meshes) {
    for (const primitive of mesh.primitives ?? []) {
      if ((primitive.mode ?? 4) !== 4) continue;
      const accessor = json.accessors?.[primitive.indices ?? primitive.attributes?.POSITION];
      triangleCount += Math.floor((accessor?.count ?? 0) / 3);
    }
  }
  const warnings = [];
  if (!meshes.length) warnings.push("No meshes found.");
  if (!materials.length) warnings.push("No materials found.");
  if (!images.length) warnings.push("No embedded texture images found.");
  if (!scenes.length) warnings.push("No scenes found.");
  return {
    valid: true,
    version: 2,
    bytes: buffer.length,
    binaryBytes,
    sceneCount: scenes.length,
    meshCount: meshes.length,
    triangleCount,
    materialCount: materials.length,
    textureImageCount: images.length,
    skinCount: skins.length,
    animationCount: animations.length,
    warnings,
  };
}

export function validateGlbFiles(files) {
  return files.map((file) => {
    try {
      return { file, valid: true, ...inspectGlb(readFileSync(file)) };
    } catch (error) {
      return { file, valid: false, error: error.message };
    }
  });
}

function findCli() {
  if (process.platform === "win32") {
    const appData = process.env.APPDATA;
    if (appData) {
      const nativeCandidates = [
        path.join(appData, "npm", "node_modules", "meshy-cli", "node_modules", "@meshy-ai", "cli-win32-x64", "bin", "meshy.exe"),
        path.join(appData, "npm", "node_modules", "meshy-cli", "bin", "meshy.exe"),
      ];
      const native = nativeCandidates.find((candidate) => existsSync(candidate));
      if (native) return native;
    }
    const result = spawnSync("where.exe", ["meshy"], { encoding: "utf8", windowsHide: true });
    if (result.status === 0) {
      const match = result.stdout.trim().split(/\r?\n/)
        .map((line) => line.trim())
        .find((line) => /\.(cmd|exe)$/i.test(line));
      return match || null;
    }
  } else {
    const result = spawnSync("sh", ["-lc", "command -v meshy"], { encoding: "utf8" });
    if (result.status === 0) return result.stdout.trim() || null;
  }
  return null;
}

function runCli(args, timeout = 60000) {
  const cli = findCli();
  if (!cli) return { ok: false, status: 127, stdout: "", stderr: "Meshy CLI is not installed or not on PATH." };
  const command = process.platform === "win32" ? cli : cli;
  const result = spawnSync(command, args, {
    encoding: "utf8",
    timeout,
    windowsHide: true,
    cwd: ROOT,
    shell: false,
  });
  return {
    ok: result.status === 0,
    status: result.status,
    stdout: redactSecrets(result.stdout),
    stderr: redactSecrets(result.stderr),
  };
}

function sourceRegisterFound(root, briefPath) {
  if (!existsSync(briefPath)) return false;
  const text = readFileSync(briefPath, "utf8");
  return /REF-[A-Z0-9][A-Z0-9_-]*|Evidence and reference research|Sources|Historical references/i.test(text);
}

export function preflight(root = ROOT, ids, cliRunner = runCli) {
  const config = readJson(root, CONFIG_REL);
  const master = readJson(root, config.catalog_path);
  const active = readJson(root, config.active_3d_queue_path);
  const refs = readJson(root, config.approved_reference_queue_path);
  const activeIds = new Set(active.entries.map((entry) => entry.character_id));
  const masterById = new Map(master.records.map((record) => [record["Character ID"], record]));
  const refById = new Map(refs.entries.map((entry) => [entry.character_id, entry]));
  validateCharacterIds(ids, activeIds);

  const characters = ids.map((id) => {
    const activeEntry = active.entries.find((entry) => entry.character_id === id);
    const ref = refById.get(id);
    const briefRel = activeEntry?.character_brief_path ||
      `00_Project_Control/Character_Briefs/${id}_Character_Brief.md`;
    const briefPath = inside(root, briefRel);
    const referencePath = ref ? inside(root, ref.approved_reference_path) : null;
    const exists = Boolean(referencePath && existsSync(referencePath));
    const hashMatches = exists && sha256(readFileSync(referencePath)).toLowerCase() === ref.sha256.toLowerCase();
    const sourceFound = sourceRegisterFound(root, briefPath);
    const nationFolder = referencePath ? path.relative(root, referencePath).split(path.sep)[1] : null;
    const generationDir = nationFolder
      ? inside(root, `characters/${nationFolder}/${id}/Generation`)
      : inside(root, `characters/${id}/Generation`);
    const target = nextVersionPath(generationDir, id, "GENERATION");
    return {
      characterId: id,
      catalogRecordExists: masterById.has(id),
      approvedReferenceExists: exists,
      approvedReferenceHashMatches: hashMatches,
      approvedReferencePath: referencePath ? path.relative(root, referencePath).split(path.sep).join("/") : null,
      briefExists: existsSync(briefPath),
      briefPath: path.relative(root, briefPath).split(path.sep).join("/"),
      sourceRegisterFound: sourceFound,
      initialOutputPath: path.relative(root, target).split(path.sep).join("/"),
      outputPathAvailable: !existsSync(target),
    };
  });

  const cliPath = findCli();
  let version = null;
  let doctorPassed = false;
  let authenticated = false;
  let availableCredits = null;
  let installed = false;
  if (cliPath) {
    const versionResult = cliRunner(["--version"]);
    const versionMatch = `${versionResult.stdout}\n${versionResult.stderr}`.match(/(\d+\.\d+\.\d+)/);
    if (versionResult.ok) {
      installed = true;
      version = versionMatch?.[1] ?? null;
      const doctor = cliRunner(["doctor"]);
      doctorPassed = doctor.ok;
      const auth = cliRunner(["auth", "status"]);
      authenticated = auth.ok;
      if (authenticated) {
        const balance = cliRunner(["balance", "get", "--format", "json"]);
        if (balance.ok) {
          try {
            const parsed = JSON.parse(balance.stdout);
            const visit = (value) => {
              if (!value || typeof value !== "object") return null;
              for (const [key, child] of Object.entries(value)) {
                if (/^(available_credits|availableCredits|balance|credits)$/i.test(key) &&
                    Number.isFinite(Number(child))) return Number(child);
                const nested = visit(child);
                if (nested !== null) return nested;
              }
              return null;
            };
            availableCredits = visit(parsed);
          } catch {}
        }
      }
    }
  }

  const meshy = { installed, cliPath: installed ? cliPath : null, version, doctorPassed, authenticated, availableCredits };
  const ready = characters.every((item) =>
    item.catalogRecordExists &&
    item.approvedReferenceExists &&
    item.approvedReferenceHashMatches &&
    item.briefExists &&
    item.sourceRegisterFound &&
    item.outputPathAvailable) &&
    meshy.installed &&
    meshy.doctorPassed &&
    meshy.authenticated &&
    meshy.availableCredits !== null;
  return {
    checkedAt: new Date().toISOString(),
    ready,
    characterCount: characters.length,
    characters,
    meshy,
    limitations: [
      "No paid Meshy task is launched by preflight.",
      "A successful model, rig, or animation is not a final acceptance.",
    ],
  };
}

function writeExclusive(root, relative, value) {
  const full = inside(root, relative);
  mkdirSync(path.dirname(full), { recursive: true });
  if (existsSync(full)) throw new Error(`Refusing to overwrite existing file: ${relative}`);
  writeFileSync(full, typeof value === "string" ? value : `${JSON.stringify(value, null, 2)}\n`, { encoding: "utf8", flag: "wx" });
  return full;
}

export function createEstimate(root = ROOT, ids, operations, cliRunner = runCli, options = {}) {
  const config = readJson(root, CONFIG_REL);
  if (!Array.isArray(operations) || operations.length === 0) {
    operations = Array.isArray(config.default_operations)
      ? [...config.default_operations]
      : ["image-to-3d"];
  }
  const active = readJson(root, config.active_3d_queue_path);
  const activeIds = new Set(active.entries.map((entry) => entry.character_id));
  validateCharacterIds(ids, activeIds);
  const allowed = new Set(["image-to-3d", "rigging", "animation"]);
  if (!Array.isArray(operations) || operations.length === 0 ||
      operations.some((operation) => !allowed.has(operation)) ||
      new Set(operations).size !== operations.length) {
    throw new Error("Operations must be a unique list containing image-to-3d, rigging, and/or animation.");
  }

  let preflightResult = options.preflightResult ?? preflight(root, ids, cliRunner);
  if (!preflightResult.characters) {
    const fullPreflight = preflight(root, ids, cliRunner);
    preflightResult = {
      ...preflightResult,
      characters: fullPreflight.characters,
      ready: preflightResult.ready ?? fullPreflight.ready,
    };
  }
  const perCharacter = [];
  for (const id of ids) {
    const char = preflightResult.characters.find((entry) => entry.characterId === id);
    if (!char) throw new Error(`Preflight did not return Character ID ${id}.`);
    const estimates = [];
    for (const operation of operations) {
      if (operation === "image-to-3d") {
        const args = buildDryRunArgs(operation, {
          imagePath: inside(root, char.approvedReferencePath),
          aiModel: config.image_to_3d.ai_model,
          textureModel: config.image_to_3d.texture_model,
          targetPolycount: config.image_to_3d.target_polycount,
        });
        const result = cliRunner(args);
        let credits = null;
        let error = null;
        if (result.ok) {
          try { credits = parseDryRunEstimate(result.stdout); } catch (caught) { error = caught.message; }
        } else error = redactSecrets(result.stderr || "Meshy dry-run failed.");
        estimates.push({ operation, credits, liveDryRun: Boolean(result.ok && credits !== null), error });
      } else if (operation === "rigging") {
        estimates.push({ operation, credits: null, liveDryRun: false,
          error: "Rigging cost requires a successful generated task ID and a live Meshy rigging dry-run." });
      } else {
        estimates.push({ operation, credits: null, liveDryRun: false,
          error: "Animation cost requires a verified current animation catalog and live action-ID rig compatibility." });
      }
    }
    perCharacter.push({ characterId: id, estimates });
  }

  const known = perCharacter.flatMap((item) => item.estimates)
    .filter((item) => Number.isFinite(item.credits)).map((item) => item.credits);
  const allKnown = known.length === perCharacter.length * operations.length;
  const totalCredits = allKnown ? known.reduce((sum, value) => sum + value, 0) : null;
  const snapshot = config.pricing_snapshot?.credits;
  const knownSnapshot = snapshot ? snapshot.image_to_3d_t2_5_n1 * ids.length +
    (operations.includes("rigging") ? snapshot.biped_rigging * ids.length : 0) : null;
  const workflowCalibration = ids.length === 1
    ? calculateWorkflowCost(root, ids[0], operations)
    : null;

  const now = options.now ?? new Date();
  const body = {
    schemaVersion: "1.0",
    createdAt: now.toISOString(),
    characterIds: ids,
    operations,
    totalCredits,
    snapshotEstimate: knownSnapshot,
    publishedStandaloneEstimate: workflowCalibration?.publishedStandaloneCredits ?? null,
    characterCalibrationCredits: workflowCalibration?.characterCalibrationCredits ?? null,
    characterCalibrationEvidence: workflowCalibration?.characterCalibrationEvidence ?? null,
    characterCalibrationVerified: workflowCalibration?.characterCalibrationVerified ?? false,
    characterSpecificOnly: workflowCalibration?.characterSpecificOnly ?? false,
    approvalReady: Boolean(totalCredits !== null && preflightResult.ready && preflightResult.meshy?.authenticated),
    perCharacter,
  };
  const planHash = sha256(canonical(body));
  const requestId = `REQ-${now.toISOString().replace(/[-:.TZ]/g, "").slice(0, 14)}-${planHash.slice(0, 8)}`;
  const request = { requestId, planHash, ...body };
  const dir = `${config.request_directory}/${requestId}`;
  writeExclusive(root, `${dir}/estimate.json`, request);
  writeExclusive(root, `${dir}/status.json`, {
    requestId, status: request.approvalReady ? "READY_FOR_APPROVAL" : "BLOCKED",
    createdAt: request.createdAt, tasks: [], completedCharacterIds: [], errors: [],
  });
  return request;
}

export function recordExplicitPackageApproval(root = ROOT, ids, approvedCredits, operations, now = new Date()) {
  const config = readJson(root, CONFIG_REL);
  validateCharacterIds(ids, new Set(readJson(root, config.active_3d_queue_path).entries.map((entry) => entry.character_id)));
  const exactOperations = Array.isArray(operations) && operations.length
    ? operations
    : ["image-to-3d", "rigging-check", "rigging", "animation"];
  const supported = new Set(["image-to-3d", "rigging-check", "rigging", "animation"]);
  if (exactOperations.some((operation) => !supported.has(operation)) ||
      new Set(exactOperations).size !== exactOperations.length) {
    throw new Error("Approved package operations contain an unsupported or duplicate operation.");
  }
  if (!Number.isInteger(approvedCredits) || approvedCredits < 0) {
    throw new Error("Approved credits must be a non-negative integer.");
  }
  const snapshot = config.pricing_snapshot?.credits;
  let published = snapshot
    ? snapshot.image_to_3d_t2_5_n1 * ids.length
      + (exactOperations.includes("rigging-check") ? snapshot.rigging_check * ids.length : 0)
      + (exactOperations.includes("rigging") ? snapshot.biped_rigging * ids.length : 0)
    : null;
  if (exactOperations.includes("animation")) {
    for (const characterId of ids) {
      const packageConfig = config.animation_packages?.[characterId];
      if (packageConfig && snapshot) {
        published += packageConfig.actions_per_task * packageConfig.credits_per_action;
      }
    }
  }
  const body = {
    schemaVersion: "1.0",
    createdAt: now.toISOString(),
    characterIds: ids,
    operations: exactOperations,
    totalCredits: approvedCredits,
    publishedStandaloneEstimate: published,
    exactLiveEstimateAvailable: false,
    approvalSource: "USER_EXPLICIT_COST_APPROVAL",
    approvalReady: true,
    perCharacter: ids.map((characterId) => ({ characterId })),
  };
  const planHash = sha256(canonical(body));
  const requestId = `REQ-${now.toISOString().replace(/[-:.TZ]/g, "").slice(0, 14)}-${planHash.slice(0, 8)}`;
  const dir = `${config.request_directory}/${requestId}`;
  const request = { requestId, planHash, ...body };
  writeExclusive(root, `${dir}/estimate.json`, request);
  writeExclusive(root, `${dir}/approval.json`, {
    requestId,
    planHash,
    approvedAt: now.toISOString(),
    approvedCredits: approvedCredits,
    characterIds: ids,
    operations: exactOperations,
    consumed: false,
  });
  writeExclusive(root, `${dir}/status.json`, {
    requestId,
    status: "APPROVED",
    createdAt: request.createdAt,
    approvedAt: now.toISOString(),
    tasks: [],
    completedCharacterIds: [],
    errors: [],
  });
  return request;
}

export function approveEstimate(root = ROOT, requestId, phrase, now = new Date()) {
  const config = readJson(root, CONFIG_REL);
  const dir = `${config.request_directory}/${requestId}`;
  const estimate = readJson(root, `${dir}/estimate.json`);
  if (!/^REQ-[A-Za-z0-9-]{10,64}$/.test(requestId)) throw new Error("Invalid request ID.");
  const status = readJson(root, `${dir}/status.json`);
  if (!estimate.approvalReady) throw new Error("Estimate is not ready for approval.");
  if (status.status !== "READY_FOR_APPROVAL") throw new Error("Estimate status is not ready for approval.");
  const expectedPlanBody = {
    schemaVersion: estimate.schemaVersion,
    createdAt: estimate.createdAt,
    characterIds: estimate.characterIds,
    operations: estimate.operations,
    totalCredits: estimate.totalCredits,
    snapshotEstimate: estimate.snapshotEstimate,
    publishedStandaloneEstimate: estimate.publishedStandaloneEstimate,
    characterCalibrationCredits: estimate.characterCalibrationCredits,
    characterCalibrationEvidence: estimate.characterCalibrationEvidence,
    characterCalibrationVerified: estimate.characterCalibrationVerified,
    characterSpecificOnly: estimate.characterSpecificOnly,
    approvalReady: estimate.approvalReady,
    perCharacter: estimate.perCharacter,
  };
  if (sha256(canonical(expectedPlanBody)) !== estimate.planHash) {
    throw new Error("Estimate manifest changed after creation.");
  }
  const age = (now.getTime() - Date.parse(estimate.createdAt)) / 60000;
  if (age < 0 || age > config.request_max_age_minutes) throw new Error("Estimate expired. Create a fresh estimate.");
  const approval = parseApprovalPhrase(phrase);
  if (approval.credits !== estimate.totalCredits) throw new Error("Approved cost must equal the estimate.");
  if (canonical(approval.ids) !== canonical(estimate.characterIds)) {
    throw new Error("Approved Character IDs do not exactly match the estimate.");
  }
  assertBudget(approval.credits, estimate.totalCredits, 0);
  const record = {
    requestId,
    planHash: estimate.planHash,
    approvedAt: now.toISOString(),
    approvedCredits: approval.credits,
    characterIds: approval.ids,
    operations: estimate.operations,
    consumed: false,
  };
  writeExclusive(root, `${dir}/approval.json`, record);
  writeJsonReplace(root, `${dir}/status.json`, { ...status, status: "APPROVED", approvedAt: record.approvedAt });
  return record;
}

function writeJsonReplace(root, relative, value) {
  const full = inside(root, relative);
  const temporary = `${full}.${randomUUID()}.tmp`;
  writeFileSync(temporary, `${JSON.stringify(value, null, 2)}\n`, "utf8");
  renameSync(temporary, full);
}

export function statusReport(root = ROOT, requestId) {
  const config = readJson(root, CONFIG_REL);
  const requestDir = inside(root, config.request_directory);
  if (!existsSync(requestDir)) return { requests: [] };
  const ids = requestId ? [requestId] : readdirSync(requestDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  return {
    requests: ids.map((id) => {
      const directory = inside(root, `${config.request_directory}/${id}`);
      if (!existsSync(directory)) return { requestId: id, status: "NOT_FOUND" };
      const status = existsSync(inside(directory, "status.json"))
        ? readJson(directory, "status.json")
        : { status: "UNKNOWN" };
      const estimate = existsSync(inside(directory, "estimate.json"))
        ? readJson(directory, "estimate.json")
        : null;
      const approval = existsSync(inside(directory, "approval.json"))
        ? readJson(directory, "approval.json")
        : null;
      return { requestId: id, status: status.status, estimate, approval };
    }),
  };
}

export function validateRequestFiles(root = ROOT, requestId) {
  const config = readJson(root, CONFIG_REL);
  const dir = inside(root, `${config.request_directory}/${requestId}`);
  if (!existsSync(dir)) throw new Error(`Request not found: ${requestId}`);
  const estimate = readJson(dir, "estimate.json");
  const status = readJson(dir, "status.json");
  const glbFiles = [];
  const characterDirectories = inside(root, "characters");
  function walk(directory) {
    if (!existsSync(directory)) return;
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && entry.name.toLowerCase().endsWith(".glb")) glbFiles.push(full);
    }
  }
  walk(characterDirectories);
  const selected = glbFiles.filter((file) => estimate.characterIds.some((id) => path.basename(file).includes(id)));
  return {
    requestId,
    status: status.status,
    estimateValid: Boolean(estimate.planHash && estimate.characterIds?.length),
    glbValidation: validateGlbFiles(selected),
  };
}

export function produceApprovedRequest(root = ROOT, requestId, cliRunner = runCli) {
  const config = readJson(root, CONFIG_REL);
  const dir = `${config.request_directory}/${requestId}`;
  if (!existsSync(inside(root, dir))) throw new Error(`Request not found: ${requestId}`);
  const status = readJson(root, `${dir}/status.json`);
  const approvalPath = inside(root, `${dir}/approval.json`);
  if (!existsSync(approvalPath)) {
    throw new Error("Paid production is blocked: no one-time budget approval exists.");
  }
  if (!["APPROVED", "RUNNING", "AWAITING_FINAL_USER_QC"].includes(status.status)) {
    throw new Error("Paid production is blocked: approval is not active.");
  }
  const approval = readJson(root, `${dir}/approval.json`);
  if (approval.consumed) throw new Error("Paid production is blocked: this approval was already consumed.");
  if (approval.approvedCredits !== 51) {
    throw new Error("Paid production is blocked: only the explicit 51-credit A01 package is enabled.");
  }
  if (approval.characterIds?.length !== 1 ||
      approval.characterIds[0] !== "EGY_1990_2011_INFANTRY_SOLDIER_A01") {
    throw new Error("Paid production is blocked: this approval does not contain the authorized A01 Character ID.");
  }
  const requiredOperations = ["image-to-3d", "rigging-check", "rigging", "animation"];
  if (canonical(approval.operations) !== canonical(requiredOperations)) {
    throw new Error("Paid production is blocked: approved operations do not match the 51-credit package.");
  }

  const active = readJson(root, config.active_3d_queue_path);
  const refs = readJson(root, config.approved_reference_queue_path);
  const characterId = approval.characterIds[0];
  const activeEntry = active.entries.find((entry) => entry.character_id === characterId);
  const refEntry = refs.entries.find((entry) => entry.character_id === characterId);
  if (!activeEntry || !refEntry) throw new Error("Paid production stopped: active queue or approved reference entry is missing.");
  const refPath = inside(root, refEntry.approved_reference_path);
  if (!existsSync(refPath)) throw new Error("Paid production stopped: approved reference is missing.");
  if (sha256(readFileSync(refPath)).toLowerCase() !== refEntry.sha256.toLowerCase()) {
    throw new Error("Paid production stopped: approved reference checksum changed.");
  }

  const briefPath = inside(root, activeEntry.character_brief_path);
  if (!existsSync(briefPath) || !sourceRegisterFound(root, briefPath)) {
    throw new Error("Paid production stopped: Character Brief or source register evidence is missing.");
  }

  const nationRelative = path.relative(root, refPath).split(path.sep)[1];
  const characterRoot = inside(root, `characters/${nationRelative}/${characterId}`);
  const generationDir = inside(characterRoot, "Generation");
  const riggingDir = inside(characterRoot, "Rigging");
  const animationDir = inside(characterRoot, "Animation");
  const reportsDir = inside(characterRoot, "Reports");
  mkdirSync(generationDir, { recursive: true });
  mkdirSync(riggingDir, { recursive: true });
  mkdirSync(animationDir, { recursive: true });
  mkdirSync(reportsDir, { recursive: true });

  const existingGenerationTask = (status.tasks ?? []).find((task) => task.stage === "image-to-3d");
  const generationPath = existingGenerationTask?.outputPath
    ? inside(root, existingGenerationTask.outputPath)
    : nextVersionPath(generationDir, characterId, "GENERATION");
  const riggingPath = nextVersionPath(riggingDir, characterId, "RIGGED");
  const animatedPath = nextVersionPath(animationDir, characterId, "ANIMATED");
  const tasks = Array.isArray(status.tasks) ? [...status.tasks] : [];
  let spentCredits = Number.isFinite(status.spentCredits)
    ? status.spentCredits
    : tasks.reduce((sum, task) => sum + (Number(task.cost) || 0), 0);

  const balanceResult = cliRunner(["balance", "get", "--format", "json"]);
  if (!balanceResult.ok) throw new Error("Paid production stopped: live balance could not be verified.");
  let balance = null;
  try {
    const balanceJson = JSON.parse(balanceResult.stdout);
    const visitBalance = (value) => {
      if (!value || typeof value !== "object") return null;
      for (const [key, child] of Object.entries(value)) {
        if (/^(available_credits|availableCredits|balance|credits)$/i.test(key) &&
            Number.isFinite(Number(child))) return Number(child);
        const nested = visitBalance(child);
        if (nested !== null) return nested;
      }
      return null;
    };
    balance = visitBalance(balanceJson);
  } catch {
    throw new Error("Paid production stopped: live balance JSON was invalid.");
  }
  if (!Number.isFinite(balance) || balance < approval.approvedCredits) {
    throw new Error(`Paid production stopped: live balance ${balance ?? "unknown"} is below approved 51 credits.`);
  }

  const updateStatus = (stageStatus, extra = {}) => {
    writeJsonReplace(root, `${dir}/status.json`, {
      ...status,
      status: stageStatus,
      tasks,
      spentCredits: spentCredits,
      remainingApprovedCredits: approval.approvedCredits - spentCredits,
      ...extra,
    });
  };

  const findTaskId = (output) => {
    const parsed = JSON.parse(output);
    const visit = (value) => {
      if (!value || typeof value !== "object") return null;
      for (const [key, child] of Object.entries(value)) {
        if (key === "id" && typeof child === "string" &&
            /^[0-9a-f-]{36}$/i.test(child)) return child;
        const nested = visit(child);
        if (nested) return nested;
      }
      return null;
    };
    return visit(parsed);
  };

  // Stage 1: Image-to-3D
  const existingGeneration = tasks.find((task) => task.stage === "image-to-3d");
  let generationTaskId = existingGeneration?.taskId ?? null;
  if (!existingGeneration) {
    assertBudget(approval.approvedCredits, 15, spentCredits);
    const generationOperationId = `${characterId.toLowerCase()}-generation-v1`.replace(/_/g, "-");
    const generationResult = cliRunner([
      "image-to-3d", "create",
      "--image-url", refPath,
      "--ai-model", config.image_to_3d.ai_model,
      "--texture-model", config.image_to_3d.texture_model,
      "--target-polycount", String(config.image_to_3d.target_polycount),
      "--target-formats", "glb",
      "--pose-mode", "a-pose",
      "--should-texture",
      "--texture-resolution", "2k",
      "--operation-id", generationOperationId,
      "--wait",
      "--timeout", "3600",
      "--output", generationPath,
      "--format", "json",
    ], 3_660_000);
    if (!generationResult.ok) {
      throw new Error(`PAID_STAGE_FAILED: Image-to-3D failed or became uncertain. ${redactSecrets(generationResult.stderr || "No details.")}`);
    }
    try { generationTaskId = findTaskId(generationResult.stdout); }
    catch { throw new Error("PAID_STAGE_UNCERTAIN: generation completed without a recognizable task ID."); }
    if (!generationTaskId) throw new Error("PAID_STAGE_UNCERTAIN: generation response contained no task ID.");
    if (!existsSync(generationPath)) throw new Error("PAID_STAGE_UNCERTAIN: generation completed but the required GLB was not saved.");
    spentCredits += 15;
    tasks.push({ stage: "image-to-3d", taskId: generationTaskId, cost: 15, outputPath: path.relative(root, generationPath).split(path.sep).join("/") });
    updateStatus("RUNNING", { spentCredits, remainingApprovedCredits: approval.approvedCredits - spentCredits });
  } else if (!existsSync(generationPath)) {
    throw new Error("PAID_STAGE_UNCERTAIN: existing generation task has no saved GLB.");
  }

  // Stage 2: Rigging Check
  const existingRigCheck = tasks.find((task) => task.stage === "rigging-check");
  if (approval.operations.includes("rigging-check") && !existingRigCheck) {
    assertBudget(approval.approvedCredits, 1, spentCredits);
    const checkOperationId = `${characterId.toLowerCase().replace(/_/g, "-")}-rig-check-v1`;
    const rigCheck = cliRunner([
      "rigging", "check", "create",
      "--input-task-id", generationTaskId,
      "--operation-id", checkOperationId,
      "--wait",
      "--timeout", "3600",
      "--format", "json",
    ], 3_660_000);
    if (!rigCheck.ok) throw new Error(`PAID_STAGE_FAILED: Rigging Check failed or became uncertain. ${redactSecrets(rigCheck.stderr || "No details.")}`);
    const rigCheckTaskId = findTaskId(rigCheck.stdout);
    if (!rigCheckTaskId) throw new Error("PAID_STAGE_UNCERTAIN: Rigging Check returned no task ID.");
    let rigCheckText = rigCheck.stdout.toLowerCase();
    if (!rigCheckText.includes("riggable") && !rigCheckText.includes("biped") && !rigCheckText.includes("quadruped")) {
      throw new Error("PAID_STAGE_UNCERTAIN: Rigging Check result did not provide a readable rig type.");
    }
    if (rigCheckText.includes("riggable") && rigCheckText.includes("false")) {
      throw new Error("PAID_STAGE_STOP: model was not riggable; rigging and animation were not launched.");
    }
    spentCredits += 1;
    tasks.push({ stage: "rigging-check", taskId: rigCheckTaskId, cost: 1 });
    updateStatus("RUNNING", { spentCredits, remainingApprovedCredits: approval.approvedCredits - spentCredits });
  }

  // Stage 3: Biped Rigging
  const existingRig = tasks.find((task) => task.stage === "rigging");
  let rigTaskId = existingRig?.taskId ?? null;
  if (!existingRig) {
    assertBudget(approval.approvedCredits, 5, spentCredits);
    const rigOperationId = `${characterId.toLowerCase().replace(/_/g, "-")}-rig-v1`;
    const rig = cliRunner([
      "rigging", "create",
      "--input-task-id", generationTaskId,
      "--animation-type", "biped",
      "--height-meters", "1.75",
      "--include-fingers",
      "--skeleton-template", "mixamo",
      "--operation-id", rigOperationId,
      "--wait",
      "--timeout", "3600",
      "--output", riggingPath,
      "--format", "json",
    ], 3_660_000);
    if (!rig.ok) throw new Error(`PAID_STAGE_FAILED: Rigging failed or became uncertain. ${redactSecrets(rig.stderr || "No details.")}`);
    rigTaskId = findTaskId(rig.stdout);
    if (!rigTaskId) throw new Error("PAID_STAGE_UNCERTAIN: Rigging returned no recognizable task ID.");
    if (!existsSync(riggingPath)) throw new Error("PAID_STAGE_UNCERTAIN: Rigging did not save the expected GLB.");
    spentCredits += 5;
    tasks.push({ stage: "rigging", taskId: rigTaskId, cost: 5, outputPath: path.relative(root, riggingPath).split(path.sep).join("/") });
    updateStatus("RUNNING", { spentCredits, remainingApprovedCredits: approval.approvedCredits - spentCredits });
  }

  // Stage 4: 10 biped animation actions in one task
  const existingAnimation = tasks.find((task) => task.stage === "animation");
  if (!existingAnimation) {
    if (!approval.operations.includes("animation")) throw new Error("Paid production stopped: animation was not approved.");
    assertBudget(approval.approvedCredits, 30, spentCredits);
    const packageConfig = config.animation_packages?.[characterId];
    if (!packageConfig || packageConfig.action_ids.length !== 10) {
      throw new Error("Paid production stopped: verified 10-action package is missing.");
    }
    const animationOperationId = `${characterId.toLowerCase().replace(/_/g, "-")}-animation-v1`;
    const animation = cliRunner([
      "animations", "create",
      "--rig-task-id", rigTaskId,
      "--action-ids", packageConfig.action_ids.join(","),
      "--operation-id", animationOperationId,
      "--wait",
      "--timeout", "3600",
      "--output", animatedPath,
      "--format", "json",
    ], 3_660_000);
    if (!animation.ok) throw new Error(`PAID_STAGE_FAILED: Animation failed or became uncertain. ${redactSecrets(animation.stderr || "No details.")}`);
    const animationTaskId = findTaskId(animation.stdout);
    if (!animationTaskId) throw new Error("PAID_STAGE_UNCERTAIN: Animation returned no recognizable task ID.");
    if (!existsSync(animatedPath)) throw new Error("PAID_STAGE_UNCERTAIN: Animation did not save the expected GLB.");
    spentCredits += 30;
    tasks.push({ stage: "animation", taskId: animationTaskId, cost: 30, actionIds: packageConfig.action_ids, outputPath: path.relative(root, animatedPath).split(path.sep).join("/") });
  }
  updateStatus("AWAITING_FINAL_USER_QC", {
    spentCredits,
    remainingApprovedCredits: approval.approvedCredits - spentCredits,
  });

  const approvalUpdate = { ...approval, consumed: true, consumedAt: new Date().toISOString(), spentCredits: spentCredits };
  writeJsonReplace(root, `${dir}/approval.json`, approvalUpdate);
  return {
    status: "AWAITING_FINAL_USER_QC",
    characterId,
    tasks,
    spentCredits,
    remainingApprovedCredits: approval.approvedCredits - spentCredits,
    generationPath: path.relative(root, generationPath).split(path.sep).join("/"),
    riggedPath: path.relative(root, riggingPath).split(path.sep).join("/"),
    animatedPath: path.relative(root, animatedPath).split(path.sep).join("/"),
  };
}

function readJsonFromDirectory(directory, relative) {
  return JSON.parse(readFileSync(inside(directory, relative), "utf8"));
}

function parseIds(value) {
  return String(value ?? "").split(",").map((id) => id.trim()).filter(Boolean);
}

function printJson(value) {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

export async function main(argv = process.argv.slice(2), root = ROOT) {
  const [command, ...args] = argv;
  const getArg = (name) => {
    const index = args.indexOf(`--${name}`);
    return index >= 0 ? args[index + 1] : null;
  };
  try {
    if (!command) throw new Error("Usage: preflight|estimate|approve-package|approve|produce|status|validate|report");
    if (command === "preflight") {
      const ids = parseIds(getArg("ids"));
      printJson(preflight(root, ids));
      return 0;
    }
    if (command === "estimate") {
      const ids = parseIds(getArg("ids"));
      const operations = getArg("operations")?.split(",").map((item) => item.trim()).filter(Boolean);
      printJson(createEstimate(root, ids, operations, runCli));
      return 0;
    }
    if (command === "approve-package") {
      const ids = parseIds(getArg("ids"));
      const credits = Number(getArg("credits"));
      if (ids.length !== 1 || ids[0] !== "EGY_1990_2011_INFANTRY_SOLDIER_A01") {
        throw new Error("This explicit package approval is limited to EGY_1990_2011_INFANTRY_SOLDIER_A01.");
      }
      if (credits !== 51) throw new Error("This explicit package approval is limited to 51 credits.");
      printJson(recordExplicitPackageApproval(
        root,
        ids,
        credits,
        ["image-to-3d", "rigging-check", "rigging", "animation"],
      ));
      return 0;
    }
    if (command === "approve-package") {
      const ids = parseIds(getArg("ids"));
      const credits = Number(getArg("credits"));
      if (ids.length !== 1 || ids[0] !== "EGY_1990_2011_INFANTRY_SOLDIER_A01") {
        throw new Error("This explicit package approval is limited to EGY_1990_2011_INFANTRY_SOLDIER_A01.");
      }
      if (credits !== 51) throw new Error("This explicit package approval is limited to 51 credits.");
      printJson(recordExplicitPackageApproval(
        root,
        ids,
        credits,
        ["image-to-3d", "rigging-check", "rigging", "animation"],
      ));
      return 0;
    }
    if (command === "approve") {
      const requestId = getArg("request-id");
      const phrase = getArg("phrase");
      if (!requestId || !phrase) throw new Error("approve requires --request-id and --phrase.");
      printJson(approveEstimate(root, requestId, phrase));
      return 0;
    }
    if (command === "produce") {
      const requestId = getArg("request-id");
      if (!requestId) throw new Error("produce requires --request-id.");
      printJson(produceApprovedRequest(root, requestId));
      return 0;
    }
    if (command === "status") {
      printJson(statusReport(root, getArg("request-id")));
      return 0;
    }
    if (command === "validate") {
      const requestId = getArg("request-id");
      if (!requestId) throw new Error("validate requires --request-id.");
      printJson(validateRequestFiles(root, requestId));
      return 0;
    }
    if (command === "report") {
      const requestId = getArg("request-id");
      if (!requestId) throw new Error("report requires --request-id.");
      printJson({ requestId, status: statusReport(root, requestId), validation: validateRequestFiles(root, requestId) });
      return 0;
    }
    throw new Error(`Unknown command: ${command}`);
  } catch (error) {
    process.stderr.write(`${redactSecrets(error.message)}\n`);
    return 1;
  }
}

export { statusReport as statusReportAlias };

function parseApprovalPhraseRecord(phrase) {
  const match = String(phrase ?? "").match(/^APPROVE COST:\s*(\d+)\s+FOR:\s*([A-Z0-9_, -]+)$/);
  if (!match) throw new Error("Approval must match: APPROVE COST: <credits> FOR: <ID1,ID2>");
  const ids = match[2].split(",").map((id) => id.trim()).filter(Boolean);
  if (!ids.length) throw new Error("Approval does not contain Character IDs.");
  return { credits: Number(match[1]), ids };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then((code) => {
    process.exitCode = code;
  });
}
