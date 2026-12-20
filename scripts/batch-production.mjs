import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createHash, randomUUID } from "node:crypto";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { inspectGlb, redactSecrets } from "./3d-production.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG_REL = "project_config/3d-production.json";
const MANIFEST_REL = "00_Project_Control/Character_3D_Batch_Manifest.json";
const PREFLIGHT_REL = "00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.json";
const PREFLIGHT_CSV_REL = "00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.csv";
const PREFLIGHT_MD_REL = "00_Project_Control/BATCH_16_CHARACTER_PREFLIGHT.md";
const BATCH_REQUESTS_REL = "00_Project_Control/3D_Batch_Requests";
const VALID_ID = /^(?:[A-Z]{3}|HIST|FIC)_[A-Z0-9]+(?:_[A-Z0-9]+)*$/;
const FINAL_TASK_STATUSES = new Set(["SUCCEEDED", "FAILED", "CANCELED"]);
const ANIMATION_CHUNK_SIZE = 10;

function inside(root, relative) {
  const resolvedRoot = path.resolve(root);
  const full = path.resolve(resolvedRoot, relative);
  if (full !== resolvedRoot && !full.startsWith(`${resolvedRoot}${path.sep}`)) {
    throw new Error(`Path escapes project workspace: ${relative}`);
  }
  return full;
}

function readJson(root, relative) {
  return JSON.parse(readFileSync(inside(root, relative), "utf8"));
}

function writeJsonAtomic(root, relative, value) {
  const destination = inside(root, relative);
  mkdirSync(path.dirname(destination), { recursive: true });
  const temporary = `${destination}.${randomUUID()}.tmp`;
  writeFileSync(temporary, `${JSON.stringify(value, null, 2)}\n`, { flag: "wx" });
  renameSync(temporary, destination);
}

function writeJsonExclusive(root, relative, value) {
  const destination = inside(root, relative);
  mkdirSync(path.dirname(destination), { recursive: true });
  writeFileSync(destination, `${JSON.stringify(value, null, 2)}\n`, { flag: "wx" });
}

function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort()
      .map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

function hash(value) {
  const input = Buffer.isBuffer(value)
    ? value
    : typeof value === "string" ? value : canonical(value);
  return createHash("sha256").update(input).digest("hex");
}

function walkFiles(directory, result = []) {
  if (!existsSync(directory)) return result;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walkFiles(fullPath, result);
    else if (entry.isFile()) result.push(fullPath);
  }
  return result;
}

function parseCsvLine(line) {
  const values = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (char === '"' && quoted && line[index + 1] === '"') {
      value += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      values.push(value);
      value = "";
    } else {
      value += char;
    }
  }
  values.push(value);
  return values;
}

function readSourceRegister(root, relative) {
  const fullPath = inside(root, relative);
  if (!existsSync(fullPath)) return { available: false, ids: new Set(), urls: new Set() };
  const rows = readFileSync(fullPath, "utf8").split(/\r?\n/).filter(Boolean);
  const ids = new Set();
  const urls = new Set();
  for (const row of rows.slice(1)) {
    const values = parseCsvLine(row);
    if (values[0]) ids.add(values[0].trim());
    if (values[3]) urls.add(values[3].trim());
  }
  return { available: true, ids, urls };
}

function extractUrls(text) {
  const found = new Set();
  const excluded = [];
  for (let index = 0; index < text.length - 1; index += 1) {
    if (!text.startsWith("](", index)) continue;
    const start = index + 2;
    if (!/^https?:\/\//i.test(text.slice(start))) continue;
    let depth = 0;
    let cursor = start;
    for (; cursor < text.length; cursor += 1) {
      const char = text[cursor];
      if (/\s/.test(char)) break;
      if (char === "(") depth += 1;
      else if (char === ")") {
        if (depth === 0) break;
        depth -= 1;
      }
    }
    const url = text.slice(start, cursor).replace(/[.,;]+$/, "");
    if (url) found.add(url);
    if (text[cursor] === ")") {
      excluded.push([index, cursor + 1]);
      index = cursor;
    }
  }
  const plainText = [...excluded].reverse().reduce((result, [start, end]) =>
    result.slice(0, start) + " ".repeat(end - start) + result.slice(end), text);
  const plainUrls = plainText.match(/https?:\/\/[^\s<>]+/g) ?? [];
  for (const url of plainUrls) found.add(url.replace(/[.,;)\]]+$/, ""));
  return [...found];
}

function sourceEvidence(root, briefText, registerPath, catalogRefs = []) {
  const register = readSourceRegister(root, registerPath);
  const sourceIds = [...new Set([
    ...(briefText.match(/\bREF-[A-Z0-9][A-Z0-9_-]*/g) ?? []),
    ...catalogRefs,
  ])];
  const urls = extractUrls(briefText);
  const matchedIds = sourceIds.filter((id) => register.ids.has(id));
  const missingIds = sourceIds.filter((id) => !register.ids.has(id));
  const matchedUrls = urls.filter((url) => register.urls.has(url));
  const missingUrls = urls.filter((url) => !register.urls.has(url));
  return {
    registerPath,
    registerExists: register.available,
    sourceIds,
    matchedIds,
    missingIds,
    sourceUrls: urls,
    matchedUrls,
    missingUrls,
    ready: register.available &&
      (sourceIds.length + urls.length > 0) &&
      missingIds.length === 0 &&
      missingUrls.length === 0 &&
      matchedIds.length + matchedUrls.length > 0,
  };
}

function parseSourceRefsFromCatalog(record) {
  return String(record?.["Evidence / Reference Requirements"] ?? "")
    .match(/\bREF-[A-Z0-9][A-Z0-9_-]*/g) ?? [];
}

function requestRecords(root, characterId) {
  const requestsPath = inside(root, "00_Project_Control/3D_Production_Requests");
  if (!existsSync(requestsPath)) return [];
  const results = [];
  for (const entry of readdirSync(requestsPath, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const base = `00_Project_Control/3D_Production_Requests/${entry.name}`;
    const estimatePath = inside(root, `${base}/estimate.json`);
    const statusPath = inside(root, `${base}/status.json`);
    if (!existsSync(estimatePath)) continue;
    try {
      const estimate = JSON.parse(readFileSync(estimatePath, "utf8"));
      if (!(estimate.characterIds ?? []).includes(characterId)) continue;
      const status = existsSync(statusPath)
        ? JSON.parse(readFileSync(statusPath, "utf8")).status
        : "UNKNOWN";
      results.push({ requestId: entry.name, status });
    } catch (error) {
      results.push({ requestId: entry.name, status: "UNREADABLE", error: error.message });
    }
  }
  return results;
}

function getBatch(root, batchId) {
  const manifest = readJson(root, MANIFEST_REL);
  if (batchId && manifest.batch_id !== batchId) {
    throw new Error(`Batch ID does not match the project manifest: ${batchId}`);
  }
  if (!manifest.batch_id || !Array.isArray(manifest.character_ids)) {
    throw new Error("Batch manifest must contain batch_id and character_ids.");
  }
  return { manifest, batchId: manifest.batch_id, ids: manifest.character_ids };
}

function classifyCharacter(record) {
  if (!record.catalogRecordExists) return "BLOCKED";
  if (record.completed) return "BLOCKED";
  if (record.reference.status === "MISSING") return "MISSING_REFERENCE";
  if (record.reference.status !== "REFERENCE_APPROVED" ||
      !record.reference.checksumMatches ||
      !record.reference.overrideMatches) return "BLOCKED";
  if (!record.brief.exists) return "MISSING_BRIEF";
  if (!record.sourceRegister.ready) return "MISSING_SOURCE_REGISTER";
  if (record.existing.glbFiles.length || record.existing.tasks.length) {
    return "EXISTING_OUTPUT_REQUIRES_RECONCILIATION";
  }
  if (record.deferred || !record.active3d) return "BLOCKED";
  if (record.configuration.status !== "CONFIGURED") return "NEEDS_CONFIGURATION";
  return "READY";
}

function preflightEvidenceFingerprint(characters) {
  return hash(characters.map((character) => ({
    characterId: character.characterId,
    idFormatValid: character.idFormatValid,
    duplicateId: character.duplicateId,
    catalogRecordExists: character.catalogRecordExists,
    characterType: character.characterType,
    faction: character.faction,
    historicalPeriod: character.historicalPeriod,
    role: character.role,
    clothingRequirements: character.clothingRequirements,
    equipmentRequirements: character.equipmentRequirements,
    weaponRequirements: character.weaponRequirements,
    historicalConfidence: character.historicalConfidence,
    catalogSourceRefs: character.catalogSourceRefs,
    active3d: character.active3d,
    deferred: character.deferred,
    completed: character.completed,
    reference: {
      status: character.reference.status,
      path: character.reference.path,
      version: character.reference.version,
      exists: character.reference.exists,
      checksumMatches: character.reference.checksumMatches,
      expectedSha256: character.reference.expectedSha256,
      override: character.reference.override,
      overrideMatches: character.reference.overrideMatches,
    },
    brief: character.brief,
    sourceRegister: character.sourceRegister,
    configuration: character.configuration,
  })));
}

export function preflightBatch(root = ROOT, batchId) {
  const { manifest, batchId: id, ids } = getBatch(root, batchId);
  const config = readJson(root, CONFIG_REL);
  const master = readJson(root, config.catalog_path);
  const referenceQueue = readJson(root, config.approved_reference_queue_path);
  const activeQueue = readJson(root, config.active_3d_queue_path);
  const deferredQueue = readJson(root, config.deferred_3d_queue_path);
  const completedQueue = readJson(root, config.completed_3d_queue_path);
  const catalogById = new Map(master.records.map((entry) => [entry["Character ID"], entry]));
  const referenceById = new Map(referenceQueue.entries.map((entry) => [entry.character_id, entry]));
  const activeById = new Map(activeQueue.entries.map((entry) => [entry.character_id, entry]));
  const deferredIds = new Set(deferredQueue.entries.map((entry) => entry.character_id));
  const completedIds = new Set(completedQueue.entries.map((entry) => entry.character_id));
  const sourceRegisterPath = config.source_register_path || "research/source_register.csv";
  const characterFiles = walkFiles(inside(root, "characters"));
  const duplicateIds = new Set(ids.filter((item, index) => ids.indexOf(item) !== index));
  const characters = ids.map((characterId, index) => {
    const catalogRecord = catalogById.get(characterId);
    const referenceEntry = referenceById.get(characterId);
    const activeEntry = activeById.get(characterId);
    const briefRelative = activeEntry?.character_brief_path ||
      `00_Project_Control/Character_Briefs/${characterId}_Character_Brief.md`;
    const briefPath = inside(root, briefRelative);
    const briefExists = existsSync(briefPath);
    const briefText = briefExists ? readFileSync(briefPath, "utf8") : "";
    const referencePath = referenceEntry
      ? inside(root, referenceEntry.approved_reference_path)
      : null;
    const referenceExists = Boolean(referencePath && existsSync(referencePath));
    const checksumMatches = referenceExists &&
      hash(readFileSync(referencePath)) === String(referenceEntry.sha256 ?? "").toLowerCase();
    const referenceOverride = manifest.reference_version_overrides?.[characterId] ?? null;
    const overrideMatches = !referenceOverride ||
      (referenceEntry?.approved_reference_path === referenceOverride.selected_reference_path &&
       referenceEntry?.version === referenceOverride.selected_version);
    const candidates = characterFiles
      .filter((file) => path.basename(file).toLowerCase().includes(characterId.toLowerCase()))
      .filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
      .map((file) => path.relative(root, file).split(path.sep).join("/"));
    const source = sourceEvidence(
      root,
      briefText,
      sourceRegisterPath,
      parseSourceRefsFromCatalog(catalogRecord),
    );
    const glbFiles = characterFiles
      .filter((file) => path.basename(file).toLowerCase().includes(characterId.toLowerCase()))
      .filter((file) => file.toLowerCase().endsWith(".glb"))
      .map((file) => path.relative(root, file).split(path.sep).join("/"));
    const tasks = requestRecords(root, characterId);
    const profile = config.character_profiles?.[characterId];
    const record = {
      index: index + 1,
      characterId,
      idFormatValid: VALID_ID.test(characterId),
      duplicateId: duplicateIds.has(characterId),
      catalogRecordExists: Boolean(catalogRecord),
      characterType: catalogRecord?.["Main Category"] ?? null,
      faction: catalogRecord?.Faction ?? null,
      historicalPeriod: catalogRecord?.["Historical Period"] ?? null,
      role: catalogRecord?.Role ?? null,
      clothingRequirements: catalogRecord?.["Outfit Requirements"] ?? null,
      equipmentRequirements: catalogRecord?.["Equipment Requirements"] ?? null,
      weaponRequirements: catalogRecord?.["Weapon Requirements"] ?? null,
      historicalConfidence: catalogRecord?.["Historical Confidence"] ?? null,
      catalogSourceRefs: [...new Set(parseSourceRefsFromCatalog(catalogRecord))],
      active3d: Boolean(activeEntry),
      deferred: deferredIds.has(characterId),
      completed: completedIds.has(characterId),
      reference: {
        status: referenceEntry?.status ?? (candidates.length ? "UNAPPROVED_CANDIDATE_FOUND" : "MISSING"),
        path: referenceEntry?.approved_reference_path ?? null,
        version: referenceEntry?.version ?? null,
        exists: referenceExists,
        checksumMatches: Boolean(checksumMatches),
        expectedSha256: referenceEntry?.sha256 ?? null,
        override: referenceOverride,
        overrideMatches,
        candidateFiles: candidates,
      },
      brief: {
        path: briefRelative,
        exists: briefExists,
      },
      sourceRegister: source,
      configuration: profile ?? {
        status: "NEEDS_CONFIGURATION",
        rigType: null,
        animationPackage: null,
        operationPrices: null,
      },
      existing: {
        glbFiles,
        tasks,
      },
      blockers: [],
    };
    if (!record.idFormatValid) record.blockers.push("INVALID_CHARACTER_ID_FORMAT");
    if (record.duplicateId) record.blockers.push("DUPLICATE_CHARACTER_ID");
    if (!record.catalogRecordExists) record.blockers.push("CHARACTER_ID_NOT_IN_MASTER_CATALOG");
    if (record.deferred || !record.active3d) record.blockers.push("NOT_IN_ACTIVE_3D_QUEUE_OR_DEFERRED");
    if (record.completed) record.blockers.push("CHARACTER_ALREADY_COMPLETED");
    if (!referenceEntry) {
      record.blockers.push(candidates.length ? "REFERENCE_EXISTS_BUT_NOT_APPROVED" : "APPROVED_REFERENCE_MISSING");
    } else if (referenceEntry.status !== "REFERENCE_APPROVED") {
      record.blockers.push("REFERENCE_EXISTS_BUT_NOT_APPROVED");
    } else if (!referenceExists) {
      record.blockers.push("APPROVED_REFERENCE_FILE_MISSING");
    } else if (!checksumMatches) {
      record.blockers.push("APPROVED_REFERENCE_CHECKSUM_MISMATCH");
    }
    if (!overrideMatches) record.blockers.push("REFERENCE_VERSION_OVERRIDE_MISMATCH");
    if (!record.brief.exists) record.blockers.push("CHARACTER_BRIEF_MISSING");
    if (!source.ready) record.blockers.push("SOURCE_REGISTER_ENTRY_MISSING_OR_UNMATCHED");
    if (glbFiles.length) record.blockers.push("EXISTING_GLB_REQUIRES_RECONCILIATION");
    if (tasks.length) record.blockers.push("EXISTING_TASK_RECORD_REQUIRES_RECONCILIATION");
    if (record.configuration.status !== "CONFIGURED") record.blockers.push("CHARACTER_CONFIGURATION_INCOMPLETE");
    record.status = classifyCharacter(record);
    if (!record.idFormatValid || record.duplicateId || !record.catalogRecordExists) {
      record.status = "BLOCKED";
    }
    return record;
  });
  const readyCount = characters.filter((character) => character.status === "READY").length;
  const approvedReferenceCount = characters.filter((character) =>
    character.reference.status === "REFERENCE_APPROVED" &&
    character.reference.exists &&
    character.reference.checksumMatches).length;
  const referenceEligibleCount = characters.filter((character) =>
    character.catalogRecordExists &&
    character.active3d &&
    !character.deferred &&
    !character.completed &&
    character.reference.status === "REFERENCE_APPROVED" &&
    character.reference.exists &&
    character.reference.checksumMatches).length;
  const eligibleCharacterIds = characters
    .filter((character) => character.status === "READY")
    .map((character) => character.characterId);
  const report = {
    schemaVersion: "1.0",
    batchId: id,
    checkedAt: new Date().toISOString(),
    requestedCharacterCount: ids.length,
    uniqueCharacterCount: new Set(ids).size,
    masterCatalogRecordCount: master.records.length,
    approvedReferenceCount,
    active3dCount: characters.filter((character) => character.active3d).length,
    referenceEligibleCount,
    readyCount,
    needsConfigurationCount: characters.filter((character) => character.status === "NEEDS_CONFIGURATION").length,
    missingSourceRegisterCount: characters.filter((character) => character.status === "MISSING_SOURCE_REGISTER").length,
    missingBriefCount: characters.filter((character) => character.status === "MISSING_BRIEF").length,
    deferredCount: characters.filter((character) => character.deferred).length,
    invalidCatalogIdCount: characters.filter((character) => !character.catalogRecordExists).length,
    existingGlbCount: characters.reduce((sum, character) => sum + character.existing.glbFiles.length, 0),
    existingTaskCount: characters.reduce((sum, character) => sum + character.existing.tasks.length, 0),
    blockedCount: characters.length - readyCount,
    eligibleCharacterIds,
    excludedCharacterIds: characters
      .filter((character) => character.status !== "READY")
      .map((character) => character.characterId),
    partial: readyCount > 0 && readyCount < ids.length,
    preflightStatus: readyCount === 0 ? "BLOCKED"
      : readyCount < ids.length ? "PARTIAL" : "READY",
    authorizationReady: readyCount > 0,
    characters,
    noExternalMeshyRequests: true,
  };
  return { report, manifest };
}

function actionChunks(actions) {
  const groups = [];
  for (let index = 0; index < actions.length; index += ANIMATION_CHUNK_SIZE) {
    groups.push(actions.slice(index, index + ANIMATION_CHUNK_SIZE));
  }
  return groups;
}

function getPrice(config, key) {
  const entry = key.startsWith("image:")
    ? config.batch_pricing?.image_to_3d_configurations?.[key.slice("image:".length)]
    : config.batch_pricing?.[key];
  return entry && Number.isFinite(entry.credits) && entry.credits >= 0
    ? { credits: entry.credits, source: entry.source ?? null, verified: entry.verified === true }
    : { credits: null, source: entry?.source ?? null, verified: false };
}

function characterCostPlan(config, characterId, preflightCharacter) {
  const profile = config.character_profiles?.[characterId];
  if (!profile || profile.status !== "CONFIGURED") {
    return {
      characterId,
      status: "UNKNOWN",
      totalCredits: null,
      operations: [],
      reason: "Character production configuration is missing or not verified.",
    };
  }
  const operations = Array.isArray(profile.operations) ? profile.operations : [];
  const items = [];
  let unknown = false;
  const supportedOperations = new Set(["image-to-3d", "rigging-check", "rigging", "animation"]);
  if (!operations.length || new Set(operations).size !== operations.length ||
      operations.some((operation) => !supportedOperations.has(operation))) {
    unknown = true;
    items.push({
      operation: "workflow-configuration",
      credits: null,
      publishedSnapshotCredits: null,
      pricingStatus: "UNKNOWN_OR_UNVERIFIED",
      reason: "Required operation list is empty, duplicated, or contains an unsupported operation.",
    });
  }
  if (!operations.includes("image-to-3d") ||
      (operations.includes("rigging-check") && !operations.includes("image-to-3d")) ||
      (operations.includes("rigging") && !operations.includes("image-to-3d")) ||
      (operations.includes("animation") && !operations.includes("rigging"))) {
    unknown = true;
    items.push({
      operation: "workflow-dependencies",
      credits: null,
      publishedSnapshotCredits: null,
      pricingStatus: "UNKNOWN_OR_UNVERIFIED",
      reason: "Image-to-3D, rigging, and animation dependencies are incomplete.",
    });
  }
  const add = (name, priceKey, count = 1, metadata = {}) => {
    const price = getPrice(config, priceKey);
    const credits = price.credits === null ? null : price.credits * count;
    if (!price.verified || credits === null) unknown = true;
    items.push({
      operation: name,
      count,
      credits: price.verified ? credits : null,
      publishedSnapshotCredits: credits,
      pricingStatus: price.verified ? "OFFICIAL_PUBLISHED_PRICE" : "UNKNOWN_OR_UNVERIFIED",
      priceSource: price.source,
      ...metadata,
    });
  };
  if (operations.includes("image-to-3d")) {
    const generation = profile.generation;
    const match = config.batch_pricing?.image_to_3d_configurations?.[
      `${generation?.aiModel}/${generation?.textureModel}`
    ];
    if (!generation || !match ||
        !Number.isInteger(generation.targetPolycount) || generation.targetPolycount <= 0 ||
        generation.outputFormat !== "glb") {
      unknown = true;
      items.push({
        operation: "image-to-3d",
        count: 1,
        credits: null,
        publishedSnapshotCredits: null,
        pricingStatus: "UNKNOWN_OR_UNVERIFIED",
        reason: "Generation configuration has no verified matching price.",
      });
    } else {
      add("image-to-3d", `image:${generation.aiModel}/${generation.textureModel}`, 1, {
        configuration: generation,
      });
    }
  }
  if (operations.includes("rigging") && !["biped", "quadruped"].includes(profile.rigType)) {
    unknown = true;
  }
  if (operations.includes("rigging-check")) add("rigging-check", "rigging_check");
  if (operations.includes("rigging")) {
    if (!["biped", "quadruped"].includes(profile.rigType)) {
      unknown = true;
      items.push({
        operation: "rigging",
        count: 1,
        credits: null,
        publishedSnapshotCredits: null,
        pricingStatus: "UNKNOWN_OR_UNVERIFIED",
        reason: "Rig type is not configured.",
      });
    } else add("rigging", "rigging");
  }
  if (operations.includes("animation")) {
    const packageConfig = profile.animationPackage;
    const actions = packageConfig?.actions ?? [];
    const compatible = Array.isArray(actions) && actions.length > 0 &&
      new Set(actions.map((action) => action.actionId)).size === actions.length &&
      actions.every((action) =>
        Number.isInteger(action.actionId) &&
        typeof action.name === "string" &&
        typeof action.key === "string" &&
        action.verified === true &&
        action.rigType === profile.rigType) &&
      packageConfig.verified === true;
    if (!compatible) {
      unknown = true;
      items.push({
        operation: "animation",
        count: actions.length,
        credits: null,
        publishedSnapshotCredits: null,
        pricingStatus: "UNKNOWN_OR_UNVERIFIED",
        reason: "Animation package is missing, unverified, duplicated, or rig-incompatible.",
      });
    } else {
      const groups = actionChunks(actions);
      add("animation", "animation_per_action", actions.length, {
        actionIds: actions.map((action) => action.actionId),
        taskGroups: groups.map((group) => group.map((action) => action.actionId)),
        rigType: profile.rigType,
        maxActionsPerTask: ANIMATION_CHUNK_SIZE,
      });
    }
  }
  if ((profile.additionalOperations ?? []).length) {
    unknown = true;
    items.push({
      operation: "additional-paid-operation",
      credits: null,
      publishedSnapshotCredits: null,
      pricingStatus: "UNKNOWN_OR_UNVERIFIED",
      reason: "Additional paid operations are not supported by this executor.",
    });
  }
  const optionalOperations = (profile.optionalOperations ?? []).map((extra) => {
    const price = extra.priceKey ? getPrice(config, extra.priceKey) : { credits: null, source: null, verified: false };
    return {
      operation: extra.operation,
      credits: price.verified ? price.credits : null,
      publishedSnapshotCredits: price.credits,
      pricingStatus: price.verified ? "OFFICIAL_PUBLISHED_PRICE" : "UNKNOWN_OR_UNVERIFIED",
      priceSource: price.source,
      selected: false,
    };
  });
  const optionalTotalCredits = optionalOperations.every((item) => Number.isFinite(item.credits))
    ? optionalOperations.reduce((sum, item) => sum + item.credits, 0)
    : null;
  const standaloneTotal = unknown ? null : items.reduce((sum, item) => sum + item.credits, 0);
  const snapshotTotal = items.every((item) => Number.isFinite(item.publishedSnapshotCredits))
    ? items.reduce((sum, item) => sum + item.publishedSnapshotCredits, 0)
    : null;
  const combinedPrice = profile.combinedWorkflowPrice;
  const combinedPriceMatches = combinedPrice?.verified === true &&
    Number.isInteger(combinedPrice.credits) &&
    combinedPrice.credits >= 0 &&
    typeof combinedPrice.source === "string" &&
    canonical(combinedPrice.operations) === canonical(operations);
  const calibration = config.workflow_calibration_samples?.[characterId];
  const calibrationMatches = calibration &&
    canonical(calibration.reported_workflow_operations) === canonical(operations);
  const calibrationComparison = calibrationMatches ? {
    evidenceType: calibration.evidence_type,
    reportedActualCredits: calibration.actual_reported_total_credits,
    independentlyVerified: calibration.task_transaction_records_available === true,
    useForAuthorization: false,
    note: "Character-specific calibration evidence; not a universal or verified price.",
  } : null;
  const verifiedTotal = unknown ? null
    : combinedPriceMatches ? combinedPrice.credits : standaloneTotal;
  return {
    characterId,
    status: unknown || !preflightCharacter || preflightCharacter.status !== "READY" ? "BLOCKED" : "VERIFIED",
    totalCredits: verifiedTotal,
    pricingBasis: combinedPriceMatches ? "VERIFIED_COMBINED_WORKFLOW" : "VERIFIED_STANDALONE_OPERATIONS",
    combinedWorkflowPrice: combinedPriceMatches ? {
      credits: combinedPrice.credits,
      source: combinedPrice.source,
      operations: combinedPrice.operations,
    } : null,
    standaloneTotalCredits: standaloneTotal,
    calibrationComparison,
    publishedSnapshotCredits: snapshotTotal,
    optionalOperations,
    optionalTotalCredits,
    operations: items,
    rigType: profile.rigType,
    animationPackage: profile.animationPackage
      ? {
          verified: profile.animationPackage.verified === true,
          actionIds: profile.animationPackage.actions?.map((action) => action.actionId) ?? [],
          actionCount: profile.animationPackage.actions?.length ?? 0,
          taskCount: actionChunks(profile.animationPackage.actions ?? []).length,
        }
      : null,
  };
}

function getBatchRequestPath(root, batchId, requestId, file) {
  return `00_Project_Control/3D_Batch_Requests/${batchId}/${requestId}/${file}`;
}

export function estimateBatch(root = ROOT, batchId) {
  const { report: preflight } = preflightBatch(root, batchId);
  const config = readJson(root, CONFIG_REL);
  const { batchId: id, ids, manifest } = getBatch(root, batchId);
  const eligibleIds = new Set(preflight.eligibleCharacterIds);
  const perCharacter = ids.map((characterId) => {
    const preflightCharacter = preflight.characters.find((character) => character.characterId === characterId);
    if (!eligibleIds.has(characterId)) {
      return {
        characterId,
        status: "EXCLUDED",
        totalCredits: null,
        operations: [],
        excludedFromSpend: true,
        blockers: preflightCharacter?.blockers ?? ["CHARACTER_NOT_PRODUCTION_READY"],
      };
    }
    return characterCostPlan(config, characterId, preflightCharacter);
  });
  const costedCharacters = perCharacter.filter((character) => !character.excludedFromSpend);
  const allKnown = costedCharacters.length > 0 && costedCharacters.every((character) =>
    character.status === "VERIFIED" && Number.isFinite(character.totalCredits));
  const totalCredits = allKnown
    ? costedCharacters.reduce((sum, character) => sum + character.totalCredits, 0)
    : null;
  const publishedSnapshotCredits = costedCharacters.length > 0 && costedCharacters.every((character) =>
    Number.isFinite(character.publishedSnapshotCredits))
    ? costedCharacters.reduce((sum, character) => sum + character.publishedSnapshotCredits, 0)
    : null;
  const profileFingerprint = hash(ids.map((characterId) => [
    characterId, config.character_profiles?.[characterId] ?? null,
  ]));
  const preflightFingerprint = preflightEvidenceFingerprint(preflight.characters);
  const createdAt = new Date().toISOString();
  const planBody = {
    schemaVersion: "1.0",
    batchId: id,
    characterIds: ids,
    eligibleCharacterIds: preflight.eligibleCharacterIds,
    excludedCharacterIds: preflight.excludedCharacterIds,
    partial: preflight.partial,
    operationsByCharacter: perCharacter.map((character) => ({
      characterId: character.characterId,
      operations: character.operations,
    })),
    totalCredits,
    publishedSnapshotCredits,
    profileFingerprint,
    preflightFingerprint,
    createdAt,
  };
  const planHash = hash(planBody);
  const requestId = `${id}-${planHash.slice(0, 10)}`;
  const request = {
    ...planBody,
    requestId,
    planHash,
    costingReady: allKnown,
    preflightReady: preflight.authorizationReady,
    authorizationReady: false,
    authorizationBlockers: [
      ...(!allKnown ? ["UNKNOWN_OR_UNVERIFIED_REQUIRED_COST"] : []),
      ...(!preflight.authorizationReady ? ["PREFLIGHT_BLOCKED"] : []),
      "LIVE_MESHY_BALANCE_NOT_CHECKED",
    ],
    balance: {
      status: "NOT_CHECKED",
      availableCredits: null,
      observedAt: null,
    },
    perCharacter,
  };
  const dir = getBatchRequestPath(root, id, requestId, "estimate.json").replace(/[/\\]estimate\.json$/, "");
  const estimatePath = `${dir}/estimate.json`;
  if (!existsSync(inside(root, estimatePath))) {
    writeJsonExclusive(root, estimatePath, request);
    writeJsonExclusive(root, `${dir}/status.json`, {
      batchId: id,
      requestId,
      planHash,
      status: request.costingReady && request.preflightReady ? "READY_FOR_BALANCE_CHECK" : "BLOCKED",
      eligibleCharacterIds: request.eligibleCharacterIds,
      excludedCharacterIds: request.excludedCharacterIds,
      characterStates: ids.map((characterId) => ({
        characterId,
        status: eligibleIds.has(characterId) ? "READY" : "BLOCKED",
        blockers: preflight.characters.find((character) => character.characterId === characterId)?.blockers ?? [],
        tasks: [],
      })),
      spentCredits: 0,
      errors: [],
    });
  } else {
    const existing = readJson(root, estimatePath);
    if (existing.planHash !== planHash) {
      throw new Error("Estimate request ID collision; refusing to overwrite the existing estimate.");
    }
    return existing;
  }
  writeJsonAtomic(root, MANIFEST_REL, {
    ...manifest,
    latest_estimate_request_id: requestId,
    batch_status: request.costingReady && request.preflightReady
      ? "READY_FOR_BALANCE_CHECK" : "PREFLIGHT_BLOCKED",
  });
  return request;
}

function findCredits(value) {
  if (!value || typeof value !== "object") return null;
  for (const [key, child] of Object.entries(value)) {
    if (/^(available_credits|availableCredits|credits_available|balance)$/i.test(key) &&
        Number.isFinite(Number(child)) && Number(child) >= 0) {
      return Number(child);
    }
    const nested = findCredits(child);
    if (nested !== null) return nested;
  }
  return null;
}

export async function recordVerifiedBatchBalance(root = ROOT, batchId, balanceRunner, now = new Date()) {
  if (!balanceRunner || typeof balanceRunner.getBalance !== "function") {
    throw new Error("A read-only Meshy balance runner is required.");
  }
  const { manifest, batchId: id } = getBatch(root, batchId);
  const requestId = manifest.latest_estimate_request_id;
  if (!requestId) throw new Error("Create an estimate before checking balance.");
  const dir = requestDirectory(root, id, requestId);
  const estimate = readJson(root, `${dir}/estimate.json`);
  const currentPreflight = preflightBatch(root, id).report;
  const config = readJson(root, CONFIG_REL);
  const profileFingerprint = hash(estimate.characterIds.map((characterId) => [
    characterId, config.character_profiles?.[characterId] ?? null,
  ]));
  if (preflightEvidenceFingerprint(currentPreflight.characters) !== estimate.preflightFingerprint ||
      profileFingerprint !== estimate.profileFingerprint) {
    throw new Error("Batch plan changed after estimation; generate a new estimate before checking balance.");
  }
  const rawBalance = await balanceRunner.getBalance();
  const availableCredits = findCredits(rawBalance);
  if (!Number.isFinite(availableCredits)) {
    throw new Error("Meshy balance response did not contain a verified available-credit value.");
  }
  const balance = {
    status: "LIVE_VERIFIED",
    availableCredits,
    observedAt: now.toISOString(),
    responseSha256: hash(rawBalance),
    source: "OFFICIAL_MESHY_CLI_BALANCE_GET",
  };
  const authorizationReady = estimate.costingReady &&
    estimate.preflightReady &&
    Number.isFinite(estimate.totalCredits) &&
    availableCredits >= estimate.totalCredits;
  const insufficientBalance = Number.isFinite(estimate.totalCredits) &&
    availableCredits < estimate.totalCredits;
  const updatedEstimate = {
    ...estimate,
    balance,
    authorizationReady,
    authorizationBlockers: [
      ...(!estimate.costingReady ? ["UNKNOWN_OR_UNVERIFIED_REQUIRED_COST"] : []),
      ...(!estimate.preflightReady ? ["PREFLIGHT_BLOCKED"] : []),
      ...(insufficientBalance ? ["INSUFFICIENT_LIVE_BALANCE"] : []),
    ],
  };
  writeJsonAtomic(root, `${dir}/estimate.json`, updatedEstimate);
  const status = readJson(root, `${dir}/status.json`);
  writeJsonAtomic(root, `${dir}/status.json`, {
    ...status,
    status: authorizationReady ? "READY_FOR_APPROVAL"
      : insufficientBalance ? "INSUFFICIENT_BALANCE" : "BLOCKED",
    balance,
  });
  writeJsonAtomic(root, MANIFEST_REL, {
    ...manifest,
    batch_status: authorizationReady ? "READY_FOR_APPROVAL"
      : insufficientBalance ? "INSUFFICIENT_BALANCE" : "PREFLIGHT_BLOCKED",
  });
  return updatedEstimate;
}

export function parseBatchApprovalPhrase(phrase) {
  const match = String(phrase ?? "").match(
    /^APPROVE BATCH:\s*(BATCH-[A-Z0-9-]+)\s+CREDITS:\s*(\d+)\s+FOR:\s*([A-Z0-9_, -]+)$/,
  );
  if (!match) {
    throw new Error("Approval must match: APPROVE BATCH: <BATCH_ID> CREDITS: <MAX> FOR: <ID1,ID2>");
  }
  const ids = match[3].split(",").map((id) => id.trim()).filter(Boolean);
  if (!ids.length || new Set(ids).size !== ids.length) {
    throw new Error("Batch approval IDs must be present and unique.");
  }
  return { batchId: match[1], maxCredits: Number(match[2]), characterIds: ids };
}

function requestDirectory(root, batchId, requestId) {
  return `00_Project_Control/3D_Batch_Requests/${batchId}/${requestId}`;
}

export function authorizeBatch(root = ROOT, batchId, phrase, now = new Date()) {
  const { manifest, batchId: id, ids } = getBatch(root, batchId);
  const parsed = parseBatchApprovalPhrase(phrase);
  if (parsed.batchId !== id) throw new Error("Approval Batch ID does not match the manifest.");
  if (canonical(parsed.characterIds) !== canonical(ids)) {
    throw new Error("Approval Character IDs do not exactly match the manifest order.");
  }
  const requestId = manifest.latest_estimate_request_id;
  if (!requestId) throw new Error("Create a batch estimate before authorization.");
  const dir = requestDirectory(root, id, requestId);
  const estimate = readJson(root, `${dir}/estimate.json`);
  const status = readJson(root, `${dir}/status.json`);
  if (!estimate.authorizationReady || status.status !== "READY_FOR_APPROVAL") {
    throw new Error("Batch estimate is blocked; unknown costs, missing configuration, or preflight blockers remain.");
  }
  const config = readJson(root, CONFIG_REL);
  const profileFingerprint = hash(ids.map((characterId) => [
    characterId, config.character_profiles?.[characterId] ?? null,
  ]));
  if (profileFingerprint !== estimate.profileFingerprint ||
      preflightEvidenceFingerprint(preflightBatch(root, id).report.characters) !== estimate.preflightFingerprint) {
    throw new Error("Batch inputs changed after estimation; generate a new estimate before authorization.");
  }
  const maxAge = Number(readJson(root, CONFIG_REL).batch_authorization_max_age_minutes ?? 60);
  const ageMinutes = (now.getTime() - Date.parse(estimate.createdAt)) / 60000;
  if (!Number.isFinite(ageMinutes) || ageMinutes < 0 || ageMinutes > maxAge) {
    throw new Error("Batch estimate expired; refresh the estimate before authorization.");
  }
  if (!Number.isInteger(parsed.maxCredits) || parsed.maxCredits < estimate.totalCredits) {
    throw new Error("Approved budget must be an integer at least as large as the verified estimate.");
  }
  if (estimate.balance.status !== "LIVE_VERIFIED" ||
      !Number.isFinite(estimate.balance.availableCredits) ||
      parsed.maxCredits > estimate.balance.availableCredits) {
    throw new Error("A fresh live balance verification is required and the budget cannot exceed it.");
  }
  if (existsSync(inside(root, `${dir}/authorization.json`))) {
    throw new Error("This batch estimate already has an authorization record.");
  }
  const approval = {
    schemaVersion: "1.0",
    batchId: id,
    requestId,
    planHash: estimate.planHash,
    manifestCharacterIds: ids,
    characterIds: parsed.characterIds,
    eligibleCharacterIds: estimate.eligibleCharacterIds,
    excludedCharacterIds: estimate.excludedCharacterIds,
    operationsByCharacter: estimate.operationsByCharacter,
    perCharacterCosts: estimate.perCharacter.map((character) => ({
      characterId: character.characterId,
      totalCredits: character.totalCredits,
      animationPackage: character.animationPackage,
    })),
    approvedMaximumCredits: parsed.maxCredits,
    authorizedAt: now.toISOString(),
    projectPlanVersion: manifest.project_plan_version,
    controllerVersion: "1.0.0",
    balanceEvidence: estimate.balance,
    consumed: false,
  };
  writeJsonExclusive(root, `${dir}/authorization.json`, approval);
  writeJsonAtomic(root, `${dir}/status.json`, { ...status, status: "APPROVED", authorizedAt: approval.authorizedAt });
  writeJsonAtomic(root, MANIFEST_REL, {
    ...manifest,
    authorization_active: true,
    batch_status: "AUTHORIZED",
  });
  return approval;
}

export function validateBatchAuthorization(root, batchId, now = new Date()) {
  const { manifest, batchId: id, ids } = getBatch(root, batchId);
  const requestId = manifest.latest_estimate_request_id;
  if (!requestId) throw new Error("Batch estimate is missing.");
  const dir = requestDirectory(root, id, requestId);
  const approvalPath = inside(root, `${dir}/authorization.json`);
  if (!existsSync(approvalPath)) throw new Error("Batch authorization is missing.");
  const approval = readJson(root, `${dir}/authorization.json`);
  const estimate = readJson(root, `${dir}/estimate.json`);
  const status = readJson(root, `${dir}/status.json`);
  if (approval.consumed) throw new Error("Batch authorization has already been consumed.");
  if (approval.batchId !== id || approval.requestId !== requestId) {
    throw new Error("Authorization Batch ID or request ID does not match.");
  }
  if (canonical(approval.characterIds) !== canonical(ids) ||
      canonical(approval.manifestCharacterIds) !== canonical(ids)) {
    throw new Error("Authorized Character IDs differ from the current manifest.");
  }
  if (canonical(approval.eligibleCharacterIds) !== canonical(estimate.eligibleCharacterIds) ||
      canonical(approval.excludedCharacterIds) !== canonical(estimate.excludedCharacterIds)) {
    throw new Error("Authorized eligible-character scope differs from the estimate.");
  }
  if (approval.planHash !== estimate.planHash || status.planHash !== estimate.planHash) {
    throw new Error(`Authorization plan hash does not match the estimate (approval=${approval.planHash}, estimate=${estimate.planHash}, status=${status.planHash}).`);
  }
  const config = readJson(root, CONFIG_REL);
  const profileFingerprint = hash(ids.map((characterId) => [
    characterId, config.character_profiles?.[characterId] ?? null,
  ]));
  if (profileFingerprint !== estimate.profileFingerprint) {
    throw new Error("Character configuration or animation package changed after authorization.");
  }
  const preflightFingerprint = preflightEvidenceFingerprint(preflightBatch(root, id).report.characters);
  if (preflightFingerprint !== estimate.preflightFingerprint) {
    throw new Error("Character preflight evidence changed after authorization.");
  }
  const age = (now.getTime() - Date.parse(approval.authorizedAt)) / 60000;
  if (age < 0 || age > Number(config.batch_authorization_max_age_minutes ?? 60)) {
    throw new Error("Batch authorization expired.");
  }
  if (!Number.isInteger(approval.approvedMaximumCredits) ||
      approval.approvedMaximumCredits < estimate.totalCredits ||
      approval.approvedMaximumCredits > approval.balanceEvidence.availableCredits) {
    throw new Error("Batch authorization budget is invalid or exceeds verified balance.");
  }
  return { approval, estimate, status, requestDirectory: dir };
}

function safeBatchStatusPath(batchId, requestId) {
  return `00_Project_Control/3D_Batch_Requests/${batchId}/${requestId}/status.json`;
}

function characterRootFromReference(root, referencePath, characterId) {
  const parts = referencePath.split(/[\\/]/);
  const characterIndex = parts.findIndex((part) => part === characterId);
  if (characterIndex >= 0) {
    return parts.slice(0, characterIndex + 1).join(path.sep);
  }
  throw new Error(`Cannot determine character output root for ${characterId}.`);
}

function outputPathFor(root, character, suffix, groupIndex = null, groupCount = 1) {
  const characterRoot = characterRootFromReference(root, character.reference.path, character.characterId);
  const folder = suffix === "GENERATION" ? "Generation"
    : suffix === "RIGGED" ? "Rigging" : "Animation";
  const label = suffix === "ANIMATED" && groupCount > 1
    ? `ANIMATED_SET_${String(groupIndex).padStart(2, "0")}`
    : suffix;
  const directory = inside(root, path.join(characterRoot, folder));
  mkdirSync(directory, { recursive: true });
  let version = 1;
  let candidate;
  do {
    candidate = path.join(directory, `${character.characterId}_${label}_v${String(version).padStart(3, "0")}.glb`);
    version += 1;
  } while (existsSync(candidate));
  return path.relative(root, candidate).split(path.sep).join("/");
}

function taskPlanForCharacter(profile) {
  const tasks = [];
  const operations = profile.operations ?? [];
  if (operations.includes("image-to-3d")) tasks.push({ key: "image-to-3d", operation: "image-to-3d" });
  if (operations.includes("rigging-check")) tasks.push({ key: "rigging-check", operation: "rigging-check" });
  if (operations.includes("rigging")) tasks.push({ key: "rigging", operation: "rigging" });
  if (operations.includes("animation")) {
    const groups = actionChunks(profile.animationPackage.actions);
    groups.forEach((actions, index) => tasks.push({
      key: `animation-${String(index + 1).padStart(2, "0")}`,
      operation: "animation",
      actionIds: actions.map((action) => action.actionId),
    }));
  }
  return tasks;
}

function updateRequestStatus(root, batchId, requestId, status) {
  writeJsonAtomic(root, safeBatchStatusPath(batchId, requestId), status);
}

function getTaskCost(task) {
  const cost = Number(task?.consumed_credits ?? task?.consumedCredits);
  return Number.isInteger(cost) && cost >= 0 ? cost : null;
}

async function waitForTask(runner, taskId, options) {
  const maxPolls = options.maxPolls ?? 100000;
  const pollIntervalMs = options.pollIntervalMs ?? 5000;
  const sleep = options.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  for (let count = 0; count < maxPolls; count += 1) {
    const task = await runner.getTask(taskId);
    if (!task || !FINAL_TASK_STATUSES.has(task.status) &&
        !["PENDING", "IN_PROGRESS"].includes(task.status)) {
      return { status: "NEEDS_RECONCILIATION", task };
    }
    if (FINAL_TASK_STATUSES.has(task.status)) return { status: task.status, task };
    if (count + 1 < maxPolls) await sleep(pollIntervalMs);
  }
  return { status: "IN_PROGRESS", task: await runner.getTask(taskId) };
}

function taskArgs(stage, character, profile, parentIds, outputRelative) {
  if (stage.operation === "image-to-3d") {
    const generation = profile.generation;
    return [
      "image-to-3d", "create",
      "--image-url", character.reference.absolutePath,
      "--ai-model", generation.aiModel,
      "--texture-model", generation.textureModel,
      "--target-polycount", String(generation.targetPolycount),
      "--target-formats", "glb",
      "--format", "json",
    ];
  }
  if (stage.operation === "rigging-check") {
    return ["rigging", "check", "create", "--input-task-id", parentIds.generation, "--format", "json"];
  }
  if (stage.operation === "rigging") {
    const args = [
      "rigging", "create",
      "--input-task-id", parentIds.generation,
      "--animation-type", profile.rigType,
      "--format", "json",
    ];
    if (Number.isFinite(profile.heightMeters)) args.push("--height-meters", String(profile.heightMeters));
    if (profile.skeletonTemplate && profile.rigType === "biped") {
      args.push("--skeleton-template", profile.skeletonTemplate);
    }
    if (profile.includeFingers === true && profile.rigType === "biped") args.push("--include-fingers");
    return args;
  }
  if (stage.operation === "animation") {
    return [
      "animations", "create",
      "--rig-task-id", parentIds.rigging,
      "--action-ids", stage.actionIds.join(","),
      "--format", "json",
    ];
  }
  throw new Error(`Unsupported paid operation: ${stage.operation}`);
}

async function completeStage(root, runner, status, characterState, stage, profile, estimate, approval, options) {
  const existing = characterState.tasks.find((task) => task.key === stage.key);
  if (existing?.status === "SUCCEEDED") {
    if (existing.outputPath && !existsSync(inside(root, existing.outputPath))) {
      characterState.status = "NEEDS_RECONCILIATION";
      throw new Error(`Recorded output is missing for ${characterState.characterId} ${stage.key}.`);
    }
    return existing;
  }
  if (existing && ["SUBMITTING", "NEEDS_RECONCILIATION"].includes(existing.status) && !existing.taskId) {
    characterState.status = "NEEDS_RECONCILIATION";
    throw new Error(`Task submission for ${characterState.characterId} ${stage.key} has no saved task ID; refusing duplicate submission.`);
  }
  const profileConfig = profile;
  const preflightCharacter = options.preflight.characters.find((item) => item.characterId === characterState.characterId);
  const referenceAbsolute = inside(root, preflightCharacter.reference.path);
  const character = {
    characterId: characterState.characterId,
    reference: { ...preflightCharacter.reference, absolutePath: referenceAbsolute },
  };
  const stageRecord = existing ?? {
    key: stage.key,
    operation: stage.operation,
    status: "NOT_SUBMITTED",
  };
  if (stage.operation === "animation") {
    if (existing?.actionIds && canonical(existing.actionIds) !== canonical(stage.actionIds)) {
      characterState.status = "NEEDS_RECONCILIATION";
      throw new Error(`Recorded animation actions do not match the authorized package for ${character.characterId}.`);
    }
    stageRecord.actionIds = [...stage.actionIds];
  }
  if (!existing) {
    const outputSuffix = stage.operation === "image-to-3d" ? "GENERATION"
      : stage.operation === "rigging" ? "RIGGED"
        : stage.operation === "animation" ? "ANIMATED" : null;
    if (outputSuffix) {
      stageRecord.outputPath = outputPathFor(
        root,
        { ...character, reference: preflightCharacter.reference },
        outputSuffix,
        Number(stage.key.slice(-2)),
        taskPlanForCharacter(profileConfig).filter((task) => task.operation === "animation").length,
      );
    }
    characterState.tasks.push(stageRecord);
  }
  let meshTask = null;
  const parentIds = {
    generation: characterState.tasks.find((task) => task.operation === "image-to-3d")?.taskId,
    rigging: characterState.tasks.find((task) => task.operation === "rigging")?.taskId,
  };
  if (stage.operation === "rigging-check" || stage.operation === "rigging") {
    if (!parentIds.generation) throw new Error(`Generation task ID is missing for ${character.characterId}.`);
  }
  if (stage.operation === "animation" && !parentIds.rigging) {
    throw new Error(`Rigging task ID is missing for ${character.characterId}.`);
  }
  if (stageRecord.taskId) {
    meshTask = await runner.getTask(stageRecord.taskId);
  } else {
    const costLine = estimate.perCharacter
      .find((item) => item.characterId === character.characterId)?.operations
      .find((item) => item.operation === stage.operation);
    const expectedCost = stage.operation === "animation"
      ? stage.actionIds.length * (readJson(root, CONFIG_REL).batch_pricing.animation_per_action.credits)
      : costLine?.credits;
    if (!Number.isFinite(expectedCost)) {
      throw new Error(`Verified cost is missing for ${character.characterId} ${stage.key}.`);
    }
    const reserved = Number(status.spentCredits) +
      status.characterStates.flatMap((item) => item.tasks ?? [])
        .filter((task) => ["SUBMITTING", "PENDING", "IN_PROGRESS"].includes(task.status))
        .reduce((sum, task) => sum + (Number(task.reservedCredits) || 0), 0);
    if (reserved + expectedCost > approval.approvedMaximumCredits) {
      characterState.status = "BLOCKED_BY_BUDGET";
      throw new Error(`Approved batch budget would be exceeded by ${character.characterId} ${stage.key}.`);
    }
    stageRecord.status = "SUBMITTING";
    stageRecord.operationKey = `${character.characterId}:${stage.key}`;
    stageRecord.submittedAt = new Date().toISOString();
    stageRecord.reservedCredits = expectedCost;
    updateRequestStatus(root, approval.batchId, approval.requestId, status);
    try {
      const submitted = await runner.createTask({
        operation: stage.operation,
        args: taskArgs(stage, character, profileConfig, parentIds, stageRecord.outputPath),
        characterId: character.characterId,
        actionIds: stage.actionIds ?? [],
        inputTaskId: stage.operation === "animation" ? parentIds.rigging : parentIds.generation,
      });
      if (!submitted?.id) throw new Error("Meshy returned no task ID.");
      stageRecord.taskId = submitted.id;
      stageRecord.status = "SUBMITTED";
      stageRecord.lastKnownStatus = submitted.status ?? "UNKNOWN";
      stageRecord.submittedAt = new Date().toISOString();
      updateRequestStatus(root, approval.batchId, approval.requestId, status);
      meshTask = submitted;
    } catch (error) {
      stageRecord.status = "NEEDS_RECONCILIATION";
      stageRecord.error = redactSecrets(error.message);
      characterState.status = "NEEDS_RECONCILIATION";
      updateRequestStatus(root, approval.batchId, approval.requestId, status);
      throw new Error(`Submission state is uncertain for ${character.characterId} ${stage.key}; no retry will be attempted.`);
    }
  }
  let result;
  if (FINAL_TASK_STATUSES.has(meshTask?.status)) {
    result = { status: meshTask.status, task: meshTask };
  } else {
    result = await waitForTask(runner, stageRecord.taskId, options);
  }
  if (!FINAL_TASK_STATUSES.has(result.status)) {
    stageRecord.status = "NEEDS_RECONCILIATION";
    stageRecord.lastKnownStatus = result.task?.status ?? result.status;
    characterState.status = "NEEDS_RECONCILIATION";
    updateRequestStatus(root, approval.batchId, approval.requestId, status);
    throw new Error(`Task ${stageRecord.taskId} is not in a confirmed final state; batch paused.`);
  }
  const actualCost = getTaskCost(result.task);
  if (actualCost === null) {
    stageRecord.status = "NEEDS_RECONCILIATION";
    characterState.status = "NEEDS_RECONCILIATION";
    updateRequestStatus(root, approval.batchId, approval.requestId, status);
    throw new Error(`Meshy reported no reliable consumed-credit value for ${stageRecord.taskId}.`);
  }
  if (stageRecord.costRecorded && stageRecord.actualCredits !== actualCost) {
    stageRecord.status = "NEEDS_RECONCILIATION";
    characterState.status = "NEEDS_RECONCILIATION";
    updateRequestStatus(root, approval.batchId, approval.requestId, status);
    throw new Error(`Consumed-credit value changed for task ${stageRecord.taskId}; batch paused for reconciliation.`);
  }
  if (!stageRecord.costRecorded) {
    stageRecord.actualCredits = actualCost;
    stageRecord.costRecorded = true;
    status.spentCredits += actualCost;
  }
  stageRecord.lastKnownStatus = result.status;
  stageRecord.completedAt = new Date().toISOString();
  stageRecord.reservedCredits = 0;
  stageRecord.status = result.status === "SUCCEEDED" ? "TASK_SUCCEEDED" : result.status;
  updateRequestStatus(root, approval.batchId, approval.requestId, status);
  if (result.status !== "SUCCEEDED") {
    stageRecord.error = result.task?.task_error ?? null;
    characterState.status = "FAILED";
    status.errors.push({
      characterId: character.characterId,
      stage: stage.key,
      status: result.status,
      taskError: result.task?.task_error ?? null,
    });
    updateRequestStatus(root, approval.batchId, approval.requestId, status);
    return stageRecord;
  }
  if (status.spentCredits > approval.approvedMaximumCredits) {
    stageRecord.status = "BUDGET_EXCEEDED";
    characterState.status = "BLOCKED_BY_BUDGET";
    updateRequestStatus(root, approval.batchId, approval.requestId, status);
    throw new Error("Actual Meshy consumption exceeded the approved maximum; batch paused immediately.");
  }
  if (stage.operation === "rigging-check") {
    const output = result.task.output ?? {};
    if (output.riggable !== true || output.animation_type !== profileConfig.rigType) {
      stageRecord.status = "MODEL_NOT_RIGGABLE";
      characterState.status = "BLOCKED";
      stageRecord.riggingCheck = output;
      updateRequestStatus(root, approval.batchId, approval.requestId, status);
      return stageRecord;
    }
    stageRecord.riggingCheck = output;
  }
  if (stageRecord.outputPath) {
    let buffer;
    try {
      buffer = await runner.downloadTask(stageRecord.taskId);
    } catch (error) {
      stageRecord.status = "DOWNLOAD_PENDING";
      stageRecord.downloadError = redactSecrets(error.message);
      characterState.status = "NEEDS_RECONCILIATION";
      updateRequestStatus(root, approval.batchId, approval.requestId, status);
      throw new Error(`Task succeeded but output download must be resumed safely: ${stageRecord.taskId}.`);
    }
    if (!Buffer.isBuffer(buffer)) {
      stageRecord.status = "DOWNLOAD_PENDING";
      characterState.status = "NEEDS_RECONCILIATION";
      updateRequestStatus(root, approval.batchId, approval.requestId, status);
      throw new Error(`Download did not return bytes for ${stageRecord.taskId}; no new paid task will be submitted.`);
    }
    const glb = inspectGlb(buffer);
    if (!glb.valid) {
      stageRecord.status = "INVALID_OUTPUT";
      stageRecord.error = "Downloaded GLB failed structural validation.";
      characterState.status = "FAILED";
      updateRequestStatus(root, approval.batchId, approval.requestId, status);
      throw new Error(`Downloaded GLB failed structural validation: ${stageRecord.taskId}`);
    }
    const outputFull = inside(root, stageRecord.outputPath);
    mkdirSync(path.dirname(outputFull), { recursive: true });
    try {
      writeFileSync(outputFull, buffer, { flag: "wx" });
    } catch (error) {
      stageRecord.status = "NEEDS_RECONCILIATION";
      stageRecord.error = `Output path was not written: ${redactSecrets(error.message)}`;
      characterState.status = "NEEDS_RECONCILIATION";
      updateRequestStatus(root, approval.batchId, approval.requestId, status);
      throw new Error(`Output path conflict; existing file preserved: ${stageRecord.outputPath}`);
    }
    stageRecord.outputSha256 = hash(buffer);
    stageRecord.glbValidation = {
      valid: glb.valid,
      meshCount: glb.meshCount,
      skinCount: glb.skinCount,
      animationCount: glb.animationCount,
    };
  }
  stageRecord.status = "SUCCEEDED";
  updateRequestStatus(root, approval.batchId, approval.requestId, status);
  return stageRecord;
}

export async function executeBatch(root = ROOT, batchId, runner, options = {}) {
  if (!runner || typeof runner.createTask !== "function" ||
      typeof runner.getTask !== "function" ||
      typeof runner.downloadTask !== "function") {
    throw new Error("A Meshy task runner with createTask, getTask, and downloadTask is required.");
  }
  const validated = validateBatchAuthorization(root, batchId, options.now ?? new Date());
  const { approval, estimate, status, requestDirectory: dir } = validated;
  if (!["APPROVED", "RUNNING", "PAUSED"].includes(status.status)) {
    throw new Error(`Batch cannot execute from status ${status.status}.`);
  }
  const currentPreflight = preflightBatch(root, batchId).report;
  assertExecutionPreflight(root, currentPreflight, status, estimate);
  status.status = "RUNNING";
  status.startedAt ??= new Date().toISOString();
  updateRequestStatus(root, batchId, estimate.requestId, status);
  const config = readJson(root, CONFIG_REL);
  for (const characterState of status.characterStates) {
    if (["AWAITING_QC", "QC_PASSED", "COMPLETED", "FAILED", "BLOCKED"].includes(characterState.status)) {
      continue;
    }
    const profile = config.character_profiles?.[characterState.characterId];
    const plan = taskPlanForCharacter(profile);
    characterState.status = "RUNNING";
    try {
      for (const stage of plan) {
        await completeStage(root, runner, status, characterState, stage, profile, estimate, approval, {
          ...options,
          preflight: currentPreflight,
        });
        if (["FAILED", "BLOCKED", "BLOCKED_BY_BUDGET"].includes(characterState.status)) break;
      }
      if (characterState.status === "RUNNING") characterState.status = "AWAITING_QC";
    } catch (error) {
      characterState.error = redactSecrets(error.message);
      if (characterState.status !== "NEEDS_RECONCILIATION" &&
          characterState.status !== "BLOCKED_BY_BUDGET") {
        characterState.status = "FAILED";
      }
      status.errors.push({
        characterId: characterState.characterId,
        error: characterState.error,
      });
      updateRequestStatus(root, batchId, estimate.requestId, status);
      if (characterState.status === "NEEDS_RECONCILIATION" ||
          characterState.status === "BLOCKED_BY_BUDGET") {
        status.status = "PAUSED";
        updateRequestStatus(root, batchId, estimate.requestId, status);
        return status;
      }
    }
    updateRequestStatus(root, batchId, estimate.requestId, status);
  }
  const allDoneOrFailed = status.characterStates.every((character) =>
    ["AWAITING_QC", "QC_PASSED", "COMPLETED", "FAILED", "BLOCKED", "BLOCKED_BY_BUDGET"].includes(character.status));
  status.status = allDoneOrFailed ? "AWAITING_QC" : "PAUSED";
  updateRequestStatus(root, batchId, estimate.requestId, status);
  if (allDoneOrFailed) {
    writeJsonAtomic(root, `${dir}/authorization.json`, {
      ...approval,
      consumed: true,
      consumedAt: new Date().toISOString(),
      actualSpentCredits: status.spentCredits,
    });
  }
  return status;
}

function assertExecutionPreflight(root, report, status, estimate) {
  if (preflightEvidenceFingerprint(report.characters) !== estimate.preflightFingerprint) {
    throw new Error("Character source, reference, brief, catalog, or configuration evidence changed after authorization.");
  }
  const eligibleIds = new Set(estimate.eligibleCharacterIds);
  for (const character of report.characters) {
    if (!eligibleIds.has(character.characterId)) continue;
    if (!character.idFormatValid || character.duplicateId ||
        !character.catalogRecordExists || character.completed ||
        !character.active3d || character.deferred ||
        character.reference.status !== "REFERENCE_APPROVED" ||
        !character.reference.exists || !character.reference.checksumMatches ||
        !character.reference.overrideMatches ||
        !character.brief.exists || !character.sourceRegister.ready ||
        character.configuration.status !== "CONFIGURED") {
      throw new Error(`Character ${character.characterId} no longer passes production preflight.`);
    }
    if (character.existing.tasks.length) {
      throw new Error(`Historical task records require reconciliation for ${character.characterId}.`);
    }
    const state = status.characterStates.find((item) => item.characterId === character.characterId);
    const recordedOutputs = new Map((state?.tasks ?? [])
      .filter((task) => task.outputPath && task.outputSha256)
      .map((task) => [task.outputPath, task.outputSha256]));
    for (const outputPath of character.existing.glbFiles) {
      const expectedHash = recordedOutputs.get(outputPath);
      if (!expectedHash || hash(readFileSync(inside(root, outputPath))) !== expectedHash) {
        throw new Error(`Untracked or changed existing GLB requires reconciliation: ${outputPath}`);
      }
    }
  }
}

export function batchStatus(root = ROOT, batchId) {
  const { manifest, batchId: id } = getBatch(root, batchId);
  const requestId = manifest.latest_estimate_request_id;
  if (!requestId) return { batchId: id, status: manifest.batch_status, request: null };
  const pathToStatus = safeBatchStatusPath(id, requestId);
  return {
    batchId: id,
    status: existsSync(inside(root, pathToStatus))
      ? readJson(root, pathToStatus).status
      : "ESTIMATE_MISSING",
    request: existsSync(inside(root, pathToStatus))
      ? readJson(root, pathToStatus)
      : null,
  };
}

export function acceptBatchFinalQc(root = ROOT, batchId, phrase, now = new Date()) {
  const { manifest, batchId: id } = getBatch(root, batchId);
  const match = String(phrase ?? "").match(
    /^ACCEPT BATCH:\s*(BATCH-[A-Z0-9-]+)\s+FOR:\s*([A-Z0-9_, -]+)$/,
  );
  if (!match) {
    throw new Error("Final acceptance must match: ACCEPT BATCH: <BATCH_ID> FOR: <ID1,ID2>");
  }
  const acceptedIds = match[2].split(",").map((value) => value.trim()).filter(Boolean);
  const status = batchStatus(root, id);
  if (!status.request) throw new Error("Batch QC status is unavailable.");
  const estimate = readJson(root, getBatchRequestPath(root, id, status.request.requestId, "estimate.json"));
  const eligibleIds = estimate.eligibleCharacterIds;
  const uniqueAcceptedIds = new Set(acceptedIds);
  if (match[1] !== id || acceptedIds.length === 0 ||
      uniqueAcceptedIds.size !== acceptedIds.length ||
      acceptedIds.some((characterId) => !eligibleIds.includes(characterId))) {
    throw new Error("Final acceptance must list unique eligible Character IDs from this batch.");
  }
  const acceptedStates = acceptedIds.map((characterId) =>
    status.request.characterStates.find((item) => item.characterId === characterId));
  if (acceptedStates.some((item) => item?.status !== "QC_PASSED")) {
    throw new Error("Every accepted character must pass Blender QC before final acceptance.");
  }
  const acceptance = {
    batchId: id,
    characterIds: acceptedIds,
    requestId: status.request.requestId,
    acceptedAt: now.toISOString(),
    qcStatus: "QC_PASSED",
  };
  writeJsonAtomic(root, MANIFEST_REL, {
    ...manifest,
    final_accepted_character_ids: acceptedIds,
    final_acceptance: acceptance,
  });
  return acceptance;
}

export async function runBatchQc(root = ROOT, batchId, characterId, qcRunner) {
  if (typeof qcRunner !== "function") throw new Error("A Blender 3.6 QC runner is required.");
  const state = batchStatus(root, batchId);
  const characterState = state.request?.characterStates.find((item) => item.characterId === characterId);
  if (!characterState || !["AWAITING_QC", "NEEDS_VISUAL_REVIEW"].includes(characterState.status)) {
    throw new Error(`Character ${characterId} is not eligible for QC.`);
  }
  const estimate = readJson(root, getBatchRequestPath(root, batchId, state.request.requestId, "estimate.json"));
  const profile = readJson(root, CONFIG_REL).character_profiles?.[characterId];
  const expectedActions = profile?.animationPackage?.actions;
  const animationTasks = characterState.tasks
    .filter((task) => task.operation === "animation" && task.outputPath);
  if (!Array.isArray(expectedActions) || !expectedActions.length ||
      profile.animationPackage.verified !== true) {
    throw new Error(`Verified animation actions are missing for ${characterId}.`);
  }
  if (!animationTasks.length) throw new Error(`No animated GLB outputs exist for ${characterId}.`);
  if (animationTasks.some((task) => !Array.isArray(task.actionIds) || !task.actionIds.length)) {
    throw new Error(`Recorded animation task action IDs are missing for ${characterId}; reconcile them before QC.`);
  }
  const expectedActionIds = expectedActions.map((action) => action.actionId);
  const recordedActionIds = animationTasks.flatMap((task) => task.actionIds);
  if (canonical(recordedActionIds) !== canonical(expectedActionIds)) {
    throw new Error(`Recorded animation task action IDs do not match the verified package for ${characterId}.`);
  }
  const inputs = animationTasks.map((task) => ({
    path: inside(root, task.outputPath),
    actionIds: task.actionIds,
  }));
  const actionPackage = {
    ...profile.animationPackage,
    actions: expectedActions,
  };
  const preflightCharacter = preflightBatch(root, batchId).report.characters
    .find((entry) => entry.characterId === characterId);
  const characterRoot = characterRootFromReference(root, preflightCharacter.reference.path, characterId);
  const result = await qcRunner({
    characterId,
    inputs,
    actionPackage,
    outputDirectory: inside(root, path.join(characterRoot, "Reports", "BATCH_QC", estimate.requestId)),
    blenderVersion: "3.6",
  });
  if (!result || !["PASS", "FAIL", "NEEDS_VISUAL_REVIEW", "NOT_TESTED"].includes(result.status)) {
    throw new Error("Blender QC runner returned an invalid status.");
  }
  const status = state.request;
  const item = status.characterStates.find((entry) => entry.characterId === characterId);
  item.qc = result;
  item.status = result.status === "PASS" ? "QC_PASSED"
    : result.status === "FAIL" ? "QC_FAILED" : "NEEDS_VISUAL_REVIEW";
  updateRequestStatus(root, batchId, state.request.requestId, status);
  return result;
}

function findBlender36(root) {
  const config = readJson(root, CONFIG_REL);
  const configured = config.blender_36_executable_path;
  if (configured && existsSync(configured)) return configured;
  if (process.platform === "win32") {
    const result = spawnSync("where.exe", ["blender.exe"], { encoding: "utf8", windowsHide: true });
    if (result.status === 0) {
      const candidates = result.stdout.trim().split(/\r?\n/).map((value) => value.trim());
      for (const candidate of candidates) {
        if (!existsSync(candidate)) continue;
        const version = spawnSync(candidate, ["--version"], {
          encoding: "utf8",
          timeout: 30000,
          windowsHide: true,
        });
        if (version.status === 0 && /^Blender 3\.6\./m.test(version.stdout)) return candidate;
      }
    }
  }
  throw new Error("Blender 3.6 executable was not found; configure blender_36_executable_path.");
}

export function createBlenderQcRunner(root = ROOT) {
  const blender = findBlender36(root);
  const script = inside(root, "blender/scripts/batch_animation_qc.py");
  if (!existsSync(script)) throw new Error("Generic Blender batch QC script is missing.");
  const version = spawnSync(blender, ["--version"], {
    encoding: "utf8",
    timeout: 30000,
    windowsHide: true,
  });
  if (version.status !== 0 || !/^Blender 3\.6\./m.test(version.stdout)) {
    throw new Error("Configured Blender executable is not a verified Blender 3.6 runtime.");
  }
  return async ({ characterId, inputs, actionPackage, outputDirectory }) => {
    const outputRoot = outputDirectory;
    let attempt = 1;
    let attemptDirectory = outputRoot;
    while (existsSync(attemptDirectory)) {
      attemptDirectory = `${outputRoot}_attempt_${String(attempt).padStart(2, "0")}`;
      attempt += 1;
    }
    mkdirSync(attemptDirectory, { recursive: true });
    const metadataPath = path.join(attemptDirectory, "BATCH_ANIMATION_QC_INPUT.json");
    const metadata = {
      schemaVersion: "1.0",
      characterId,
      rigType: actionPackage?.rigType ?? null,
      expectedActions: actionPackage?.actions ?? [],
      inputs,
    };
    writeFileSync(metadataPath, `${JSON.stringify(metadata, null, 2)}\n`, { flag: "wx" });
    const child = spawnSync(blender, [
      "--background",
      "--factory-startup",
      "--python", script,
      "--",
      "--metadata", metadataPath,
      "--output-dir", attemptDirectory,
    ], {
      cwd: root,
      encoding: "utf8",
      timeout: 3600000,
      maxBuffer: 8 * 1024 * 1024,
      windowsHide: true,
      env: {
        ...process.env,
        BLENDER_USER_CONFIG: path.join(attemptDirectory, "blender-config"),
        BLENDER_USER_SCRIPTS: path.join(attemptDirectory, "blender-scripts"),
      },
    });
    if (child.error) throw new Error(`Blender QC could not run: ${redactSecrets(child.error.message)}`);
    const resultsPath = path.join(attemptDirectory, "BATCH_ANIMATION_QC_RESULTS.json");
    if (child.status !== 0 || !existsSync(resultsPath)) {
      throw new Error(`Blender QC failed; inspect ${resultsPath} and process output.`);
    }
    const result = JSON.parse(readFileSync(resultsPath, "utf8"));
    return {
      ...result,
      status: result.status,
      resultPath: resultsPath,
      reportPath: path.join(attemptDirectory, "BATCH_ANIMATION_QC_REPORT.md"),
      inventoryPath: path.join(attemptDirectory, "BATCH_ANIMATION_INVENTORY.csv"),
      defectsPath: path.join(attemptDirectory, "BATCH_ANIMATION_DEFECTS.md"),
      outputDirectory: attemptDirectory,
      blenderVersion: version.stdout.trim().split(/\r?\n/)[0],
    };
  };
}

export function validateGitDeliveryPlan(batchStatusReport, files, options = {}) {
  if (!batchStatusReport || !Array.isArray(files) || files.length === 0) {
    throw new Error("Git delivery requires a batch status and an explicit file allowlist.");
  }
  if (!options.authorized) throw new Error("GitHub delivery authorization is missing.");
  if (!options.remoteName || !options.branch) throw new Error("Configured remote and branch are required.");
  if (files.some((file) => path.isAbsolute(file) || file.split(/[\\/]/).includes(".."))) {
    throw new Error("Git delivery file list contains an unsafe path.");
  }
  return {
    batchId: batchStatusReport.batchId,
    remoteName: options.remoteName,
    branch: options.branch,
    files: [...new Set(files)].sort(),
  };
}

function deliveryFilesForCharacter(root, characterState) {
  const files = [];
  for (const task of characterState.tasks ?? []) {
    if (task.outputPath) files.push(task.outputPath);
  }
  const qcDirectory = characterState.qc?.outputDirectory;
  if (qcDirectory && existsSync(qcDirectory)) {
    for (const fullPath of walkFiles(qcDirectory)) {
      if (/\.(?:md|json|csv|png|svg)$/i.test(fullPath)) {
        files.push(path.relative(root, fullPath).split(path.sep).join("/"));
      }
    }
  }
  return files;
}

export function createGitDeliveryPlan(root = ROOT, batchId) {
  const { manifest, batchId: id } = getBatch(root, batchId);
  const report = batchStatus(root, id);
  const states = report.request?.characterStates ?? [];
  const acceptance = manifest.final_acceptance;
  const accepted = new Set(acceptance?.characterIds ?? []);
  const notAccepted = states.filter((item) =>
    item.status !== "QC_PASSED" || !accepted.has(item.characterId));
  if (!states.length || notAccepted.length ||
      acceptance?.batchId !== id ||
      acceptance?.requestId !== report.request?.requestId ||
      canonical(acceptance.characterIds) !== canonical(manifest.character_ids)) {
    throw new Error("Every character must pass QC and have explicit final acceptance before delivery.");
  }
  const files = [
    ...states.flatMap((item) => deliveryFilesForCharacter(root, item)),
    `${BATCH_REQUESTS_REL}/${id}/${report.request.requestId}/estimate.json`,
    `${BATCH_REQUESTS_REL}/${id}/${report.request.requestId}/status.json`,
    `${BATCH_REQUESTS_REL}/${id}/${report.request.requestId}/authorization.json`,
    MANIFEST_REL,
  ];
  const uniqueFiles = [...new Set(files)].sort();
  for (const relative of uniqueFiles) {
    if (!existsSync(inside(root, relative))) throw new Error(`Delivery plan references missing file: ${relative}`);
  }
  const checksums = uniqueFiles.map((relative) => ({
    path: relative,
    sha256: hash(readFileSync(inside(root, relative))),
  }));
  const remoteName = manifest.github_remote_name ?? "origin";
  const branch = manifest.github_branch ?? "main";
  const planHash = hash({ batchId: id, remoteName, branch, checksums });
  return { batchId: id, remoteName, branch, files: uniqueFiles, checksums, planHash };
}

export function authorizeGitHubDelivery(root = ROOT, batchId, phrase, now = new Date()) {
  const { manifest, batchId: id } = getBatch(root, batchId);
  const match = String(phrase ?? "").match(
    /^APPROVE GITHUB DELIVERY:\s*(BATCH-[A-Z0-9-]+)\s+BRANCH:\s*([A-Za-z0-9._/-]+)\s+PLAN:\s*([a-f0-9]{64})$/,
  );
  if (!match) {
    throw new Error("Delivery approval must match: APPROVE GITHUB DELIVERY: <BATCH_ID> BRANCH: <BRANCH> PLAN: <SHA256>");
  }
  if (match[1] !== id) throw new Error("Delivery approval Batch ID does not match.");
  const plan = createGitDeliveryPlan(root, id);
  if (match[2] !== plan.branch || match[3] !== plan.planHash) {
    throw new Error("Delivery approval branch or plan hash does not match the reviewed delivery plan.");
  }
  const authorization = {
    schemaVersion: "1.0",
    batchId: id,
    remoteName: plan.remoteName,
    branch: plan.branch,
    planHash: plan.planHash,
    files: plan.checksums,
    authorizedAt: now.toISOString(),
    consumed: false,
  };
  const status = batchStatus(root, id);
  const authorizationPath = `${BATCH_REQUESTS_REL}/${id}/${status.request.requestId}/delivery-authorization.json`;
  if (existsSync(inside(root, authorizationPath))) {
    throw new Error("GitHub delivery is already authorized for this batch request.");
  }
  writeJsonExclusive(root, authorizationPath, authorization);
  return authorization;
}

function runGit(root, args, timeout = 120000) {
  const result = spawnSync("git", args, {
    cwd: root,
    encoding: "utf8",
    timeout,
    windowsHide: true,
    shell: false,
  });
  if (result.error || result.status !== 0) {
    throw new Error(`Git delivery step failed (${args[0]}); review local Git/LFS diagnostics.`);
  }
  return result.stdout.trim();
}

function createGitRunner(root = ROOT) {
  return {
    async pushAndVerify(plan) {
      const currentBranch = runGit(root, ["branch", "--show-current"]);
      if (currentBranch !== plan.branch) throw new Error("Current branch does not match the approved delivery branch.");
      const remotes = runGit(root, ["remote"]).split(/\r?\n/).filter(Boolean);
      if (!remotes.includes(plan.remoteName)) throw new Error("Approved Git remote is not configured.");
      const stagedChanges = spawnSync("git", ["diff", "--cached", "--quiet"], { cwd: root, windowsHide: true });
      if (stagedChanges.status !== 0) throw new Error("Pre-existing staged changes block delivery.");
      const statusText = runGit(root, ["status", "--porcelain=v1", "-z", "--untracked-files=all"]);
      const changedPaths = statusText.split("\0").filter(Boolean).map((entry) => entry.slice(3));
      const allowlist = new Set(plan.files);
      if (changedPaths.some((file) => !allowlist.has(file))) {
        throw new Error("Unrelated worktree changes block isolated batch delivery.");
      }
      const attributes = runGit(root, ["check-attr", "-z", "filter", "--", ...plan.files]);
      const attributeParts = attributes.split("\0");
      for (let index = 0; index + 2 < attributeParts.length; index += 3) {
        const relative = attributeParts[index];
        const filter = attributeParts[index + 2];
        if (/\.(glb|blend|fbx|png|jpe?g|webp)$/i.test(relative) && filter !== "lfs") {
          throw new Error(`Large asset is not configured for Git LFS: ${relative}`);
        }
      }
      runGit(root, ["fetch", plan.remoteName, plan.branch], 300000);
      const remoteRef = `refs/remotes/${plan.remoteName}/${plan.branch}`;
      const remoteHead = runGit(root, ["rev-parse", remoteRef]);
      const localHead = runGit(root, ["rev-parse", "HEAD"]);
      const remoteAncestor = spawnSync("git", ["merge-base", "--is-ancestor", remoteHead, localHead], {
        cwd: root,
        windowsHide: true,
      });
      if (remoteAncestor.status !== 0) {
        throw new Error("Remote branch is not an ancestor of local HEAD; refusing a non-fast-forward delivery.");
      }
      runGit(root, ["add", "--", ...plan.files]);
      runGit(root, ["diff", "--cached", "--check"]);
      const staged = runGit(root, ["diff", "--cached", "--name-only"]).split(/\r?\n/).filter(Boolean);
      if (staged.some((file) => !allowlist.has(file))) {
        throw new Error("Staged diff contains a path outside the approved delivery allowlist.");
      }
      const stagedCheck = spawnSync("git", ["diff", "--cached", "--quiet"], { cwd: root, windowsHide: true });
      if (stagedCheck.status === 0) {
        throw new Error("No new approved files are staged; refusing an empty delivery commit.");
      }
      const commitMessage = `Deliver approved 3D batch ${plan.batchId}`;
      runGit(root, ["commit", "-m", commitMessage], 300000);
      const commitHash = runGit(root, ["rev-parse", "HEAD"]);
      runGit(root, ["push", plan.remoteName, `HEAD:refs/heads/${plan.branch}`], 600000);
      const remoteLine = runGit(root, ["ls-remote", plan.remoteName, `refs/heads/${plan.branch}`]);
      if (remoteLine.split(/\s+/)[0] !== commitHash) {
        throw new Error("Remote branch verification did not match the delivered commit.");
      }
      const lfsPaths = plan.files.filter((file) => /\.(glb|blend|fbx|png|jpe?g|webp)$/i.test(file));
      if (lfsPaths.length) {
        runGit(root, ["lfs", "fetch", "--include", lfsPaths.join(","), "--exclude", "", plan.remoteName, plan.branch], 600000);
        runGit(root, ["lfs", "fsck", "--objects", plan.branch], 600000);
      }
      return {
        verified: true,
        branch: plan.branch,
        commitHash,
        verifiedFiles: plan.files.map((file) => ({
          path: file,
          sha256: hash(readFileSync(inside(root, file))),
          lfs: lfsPaths.includes(file),
        })),
      };
    },
  };
}

export async function deliverBatch(root = ROOT, batchId, gitRunner, options = {}) {
  if (!gitRunner || typeof gitRunner.pushAndVerify !== "function") {
    throw new Error("A GitHub delivery runner is required.");
  }
  const { manifest, batchId: id } = getBatch(root, batchId);
  const requestId = manifest.latest_estimate_request_id;
  if (!requestId) throw new Error("GitHub delivery authorization is missing.");
  const authorizationPath = `${BATCH_REQUESTS_REL}/${id}/${requestId}/delivery-authorization.json`;
  if (!existsSync(inside(root, authorizationPath))) {
    throw new Error("GitHub delivery authorization is missing.");
  }
  const reportPath = `00_Project_Control/3D_Batch_Requests/${id}/remote-verification.json`;
  if (existsSync(inside(root, reportPath))) {
    throw new Error("GitHub delivery has already been verified for this batch.");
  }
  const authorization = readJson(root, authorizationPath);
  if (authorization.consumed || authorization.batchId !== id) {
    throw new Error("GitHub delivery authorization record is invalid or already consumed.");
  }
  const statusReport = batchStatus(root, id);
  if (!statusReport.request) throw new Error("Batch execution status is missing.");
  const currentPlan = createGitDeliveryPlan(root, id);
  const files = currentPlan.files;
  const plan = validateGitDeliveryPlan(statusReport, files, {
    authorized: true,
    remoteName: currentPlan.remoteName,
    branch: currentPlan.branch,
  });
  const checksums = plan.files.map((relative) => ({
    path: relative,
    sha256: hash(readFileSync(inside(root, relative))),
  }));
  const currentPlanHash = hash({
    batchId: id,
    remoteName: plan.remoteName,
    branch: plan.branch,
    checksums,
  });
  if (authorization.planHash !== currentPlanHash ||
      canonical(authorization.files) !== canonical(checksums)) {
    throw new Error("Approved delivery files changed after authorization.");
  }
  for (const relative of plan.files) {
    if (!existsSync(inside(root, relative))) throw new Error(`Approved delivery file is missing: ${relative}`);
  }
  const result = await gitRunner.pushAndVerify(plan);
  if (result?.verified !== true || !result.commitHash || !result.branch) {
    throw new Error("Remote commit or LFS asset verification did not pass.");
  }
  const verifiedFiles = (result.verifiedFiles ?? []).map((item) => ({
    path: item.path,
    sha256: item.sha256,
  })).sort((left, right) => left.path.localeCompare(right.path));
  if (canonical(verifiedFiles) !== canonical([...checksums].sort((left, right) =>
    left.path.localeCompare(right.path)))) {
    throw new Error("Remote delivery verification did not confirm every authorized file checksum.");
  }
  const deliveryReport = {
    schemaVersion: "1.0",
    batchId: id,
    remoteName: plan.remoteName,
    branch: result.branch,
    commitHash: result.commitHash,
    verifiedFiles: result.verifiedFiles ?? [],
    verified: true,
    tracking: "LOCAL_ONLY",
    reportPath,
    verifiedAt: new Date().toISOString(),
  };
  writeJsonExclusive(root, reportPath, deliveryReport);
  return deliveryReport;
}

function findMeshyExecutable() {
  if (process.platform === "win32" && process.env.APPDATA) {
    const candidates = [
      path.join(process.env.APPDATA, "npm", "node_modules", "meshy-cli", "node_modules", "@meshy-ai", "cli-win32-x64", "bin", "meshy.exe"),
      path.join(process.env.APPDATA, "npm", "node_modules", "meshy-cli", "node_modules", "@meshy-ai", "cli-win32-arm64", "bin", "meshy.exe"),
    ];
    const found = candidates.find((candidate) => existsSync(candidate));
    if (found) return found;
    return null;
  }
  const result = spawnSync("sh", ["-lc", "command -v meshy"], { encoding: "utf8" });
  return result.status === 0 ? result.stdout.trim() : null;
}

export function parseCliJson(stdout, context) {
  let response;
  try {
    response = JSON.parse(stdout);
  } catch {
    throw new Error(`${context} returned invalid JSON.`);
  }
  if (response?.schema_version === "meshy.cli/v2") {
    if (response.ok !== true) {
      const detail = typeof response.error === "string"
        ? response.error : response.error?.message ?? response.error?.code;
      throw new Error(`${context} reported failure${detail ? `: ${redactSecrets(detail)}` : "."}`);
    }
    return response.result;
  }
  return response;
}

const TASK_TYPES_BY_OPERATION = Object.freeze({
  "image-to-3d": "image-to-3d",
  "rigging-check": "rigging",
  rigging: "rigging",
  animation: "animate",
});

export function isExpectedMeshyTaskType(operation, type) {
  const expected = TASK_TYPES_BY_OPERATION[operation];
  return type === expected ||
    (operation === "rigging-check" && type === "rig-check") ||
    (operation === "rigging" && type === "rig");
}

export function createMeshyRunner(root = ROOT, options = {}) {
  const executable = findMeshyExecutable();
  if (!executable) throw new Error("Meshy native executable was not found; no command was run.");
  const cli = (args, timeout = 60000) => {
    const result = spawnSync(executable, args, {
      cwd: root,
      encoding: "utf8",
      timeout,
      windowsHide: true,
      env: { ...process.env, MESHY_CATALOG: "embedded" },
      shell: false,
    });
    if (result.error) throw new Error(`Meshy CLI failed locally: ${redactSecrets(result.error.message)}`);
    if (result.status !== 0) {
      throw new Error(`Meshy CLI command failed: ${redactSecrets(result.stderr || "No details.")}`);
    }
    return parseCliJson(result.stdout, "Meshy CLI");
  };
  return {
    async createTask({ operation, args }) {
      const result = cli(args, options.createTimeoutMs ?? 120000);
      const task = result?.task ?? result;
      if (task?.type && !isExpectedMeshyTaskType(operation, task.type)) {
        throw new Error(`Meshy returned unexpected task type for ${operation}.`);
      }
      return task;
    },
    async getTask(taskId) {
      const result = cli(["tasks", "get", taskId, "--format", "json"], options.readTimeoutMs ?? 60000);
      return result?.task ?? result;
    },
    async getBalance() {
      return cli(["balance", "get", "--format", "json"], options.readTimeoutMs ?? 60000);
    },
    async downloadTask(taskId) {
      const temporary = path.join(os.tmpdir(), `meshy-batch-${randomUUID()}`);
      mkdirSync(temporary, { recursive: false });
      try {
        cli(["download", taskId, "-o", temporary, "--format", "json"], options.downloadTimeoutMs ?? 300000);
        const glb = walkFiles(temporary).filter((file) => file.toLowerCase().endsWith(".glb"));
        if (glb.length !== 1) {
          throw new Error(`Expected one GLB from task ${taskId}; found ${glb.length}.`);
        }
        return readFileSync(glb[0]);
      } finally {
        rmSync(temporary, { recursive: true, force: true });
      }
    },
  };
}

function parseArgs(args) {
  const result = {};
  for (let index = 0; index < args.length; index += 1) {
    if (args[index].startsWith("--")) result[args[index].slice(2)] = args[index + 1];
  }
  return result;
}

function printJson(value) {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

function csvCell(value) {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function writePreflightArtifacts(root, report) {
  const headers = [
    "order", "character_id", "status", "catalog_record", "active_3d",
    "deferred", "reference_status", "reference_path", "reference_version",
    "reference_checksum_matches", "brief_path", "brief_exists",
    "source_register_ready", "matched_source_ids", "missing_source_ids",
    "unregistered_source_urls", "rig_type", "configuration_status",
    "existing_glbs", "existing_tasks", "blockers",
  ];
  const csvRows = [headers.join(",")];
  for (const character of report.characters) {
    csvRows.push([
      character.index,
      character.characterId,
      character.status,
      character.catalogRecordExists,
      character.active3d,
      character.deferred,
      character.reference.status,
      character.reference.path,
      character.reference.version,
      character.reference.checksumMatches,
      character.brief.path,
      character.brief.exists,
      character.sourceRegister.ready,
      character.sourceRegister.matchedIds.join("|"),
      character.sourceRegister.missingIds.join("|"),
      character.sourceRegister.missingUrls.join("|"),
      character.configuration.rigType,
      character.configuration.status,
      character.existing.glbFiles.join("|"),
      character.existing.tasks.map((task) => `${task.requestId}:${task.status}`).join("|"),
      character.blockers.join("|"),
    ].map(csvCell).join(","));
  }
  writeFileSync(inside(root, PREFLIGHT_CSV_REL), `${csvRows.join("\n")}\n`);
  const lines = [
    "# 16-Character Batch Preflight",
    "",
    `- Batch: \`${report.batchId}\``,
    `- Checked: ${report.checkedAt}`,
    `- Master catalog records: ${report.masterCatalogRecordCount}`,
    `- Supplied IDs: ${report.requestedCharacterCount} (${report.uniqueCharacterCount} unique)`,
    `- Approved reference files with matching checksums: ${report.approvedReferenceCount}`,
    `- Selected active 3D queue entries: ${report.active3dCount}`,
    `- Reference/queue-eligible candidates: ${report.referenceEligibleCount}`,
    `- Production-ready: ${report.readyCount}`,
    `- Preflight scope: ${report.preflightStatus}`,
    `- Eligible for this estimate: ${report.eligibleCharacterIds.join(", ") || "none"}`,
    `- Excluded and still blocked: ${report.excludedCharacterIds.join(", ") || "none"}`,
    `- Missing source-register coverage: ${report.missingSourceRegisterCount}`,
    `- Missing brief: ${report.missingBriefCount}`,
    `- Needs rig/animation configuration: ${report.needsConfigurationCount}`,
    `- Deferred: ${report.deferredCount}`,
    `- Existing GLBs / task records: ${report.existingGlbCount} / ${report.existingTaskCount}`,
    "- Paid Meshy tasks submitted by preflight: no",
    "",
    "| # | Character ID | Preflight | Reference | Brief | Source register | Configuration | Blockers |",
    "|---:|---|---|---|---|---|---|---|",
  ];
  for (const character of report.characters) {
    const blockers = character.blockers.length ? character.blockers.join(", ") : "none";
    const sources = [
      ...character.sourceRegister.missingIds.map((id) => `missing ${id}`),
      ...character.sourceRegister.missingUrls.map((url) => `unregistered ${url}`),
      ...(character.sourceRegister.ready ? ["registered; evidence limitations remain"] : []),
    ].join("<br>");
    lines.push([
      character.index,
      `\`${character.characterId}\``,
      character.status,
      `${character.reference.status}<br>${character.reference.path ?? "no approved path"}<br>checksum ${character.reference.checksumMatches ? "matches" : "not verified"}`,
      `${character.brief.exists ? "present" : "missing"}<br>${character.brief.path}`,
      sources || "no matching source entry",
      `${character.configuration.status}<br>rig: ${character.configuration.rigType ?? "unknown"}`,
      blockers,
    ].map((cell) => String(cell).replace(/\|/g, "\\|")).join(" | ").replace(/^/, "| ").concat(" |"));
  }
  lines.push(
    "",
    "## Stop conditions",
    "",
    "- No character has a paid-production authorization from preflight alone.",
    "- Only IDs in the eligible estimate scope may be costed or executed; excluded IDs remain blocked and are not substituted.",
    "- Each eligible character still requires a verified cost and a valid batch authorization within the approved cap and live balance.",
    "- The reference list and historical assets were read only; no reference or production asset was changed.",
    "",
  );
  writeFileSync(inside(root, PREFLIGHT_MD_REL), `${lines.join("\n")}\n`);
}

export async function main(argv = process.argv.slice(2), root = ROOT) {
  const [command, ...args] = argv;
  const options = parseArgs(args);
  try {
    if (command === "preflight") {
      const result = preflightBatch(root, options["batch-id"]);
      writeJsonAtomic(root, PREFLIGHT_REL, result.report);
      writePreflightArtifacts(root, result.report);
      writeJsonAtomic(root, MANIFEST_REL, {
        ...result.manifest,
        preflight_report_path: PREFLIGHT_REL,
        preflight_csv_path: PREFLIGHT_CSV_REL,
        preflight_markdown_path: PREFLIGHT_MD_REL,
        character_preflight_status: Object.fromEntries(
          result.report.characters.map((character) => [character.characterId, character.status]),
        ),
        batch_status: result.report.preflightStatus === "READY" ? "PREFLIGHT_READY"
          : result.report.preflightStatus === "PARTIAL" ? "PREFLIGHT_PARTIAL" : "PREFLIGHT_BLOCKED",
      });
      printJson(result.report);
      return 0;
    }
    if (command === "estimate") {
      printJson(estimateBatch(root, options["batch-id"]));
      return 0;
    }
    if (command === "balance") {
      printJson(await recordVerifiedBatchBalance(root, options["batch-id"], createMeshyRunner(root)));
      return 0;
    }
    if (command === "authorize") {
      printJson(authorizeBatch(root, options["batch-id"], options.phrase));
      return 0;
    }
    if (command === "produce" || command === "resume") {
      const runner = createMeshyRunner(root);
      printJson(await executeBatch(root, options["batch-id"], runner));
      return 0;
    }
    if (command === "status") {
      printJson(batchStatus(root, options["batch-id"]));
      return 0;
    }
    if (command === "qc") {
      printJson(await runBatchQc(
        root,
        options["batch-id"],
        options["character-id"],
        createBlenderQcRunner(root),
      ));
      return 0;
    }
    if (command === "accept") {
      printJson(acceptBatchFinalQc(root, options["batch-id"], options.phrase));
      return 0;
    }
    if (command === "delivery-plan") {
      printJson(createGitDeliveryPlan(root, options["batch-id"]));
      return 0;
    }
    if (command === "authorize-delivery") {
      printJson(authorizeGitHubDelivery(root, options["batch-id"], options.phrase));
      return 0;
    }
    if (command === "deliver") {
      printJson(await deliverBatch(root, options["batch-id"], createGitRunner(root)));
      return 0;
    }
    throw new Error("Usage: preflight|estimate|balance|authorize|produce|resume|status|qc|accept|delivery-plan|authorize-delivery|deliver");
  } catch (error) {
    process.stderr.write(`${redactSecrets(error.message)}\n`);
    return 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then((code) => {
    process.exitCode = code;
  });
}
