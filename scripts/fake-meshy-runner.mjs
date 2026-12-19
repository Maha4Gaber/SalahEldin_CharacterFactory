import { Buffer } from "node:buffer";

function createGlb() {
  const json = Buffer.from(JSON.stringify({
    asset: { version: "2.0" },
    scene: 0,
    scenes: [{ nodes: [] }],
  }));
  const padding = (4 - (json.length % 4)) % 4;
  const jsonChunk = Buffer.concat([json, Buffer.alloc(padding, 0x20)]);
  const header = Buffer.alloc(20);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(20 + jsonChunk.length, 8);
  header.writeUInt32LE(jsonChunk.length, 12);
  header.writeUInt32LE(0x4e4f534a, 16);
  return Buffer.concat([header, jsonChunk]);
}

export function createFakeMeshyRunner(options = {}) {
  const tasks = new Map();
  const calls = [];
  let sequence = 0;
  let downloadFailures = options.downloadFailures ?? 0;
  return {
    calls,
    tasks,
    async createTask(request) {
      sequence += 1;
      calls.push({ type: "createTask", request: structuredClone(request) });
      if (options.ambiguousCreateAt === sequence) {
        tasks.set(`fake-${sequence}`, {
          id: `fake-${sequence}`,
          status: "IN_PROGRESS",
          consumed_credits: null,
        });
        throw new Error("Fake lost response after remote task acceptance.");
      }
      const id = `fake-${sequence}`;
      const defaultCost = request.operation === "image-to-3d" ? 15
        : request.operation === "rigging-check" ? 1
          : request.operation === "rigging" ? 5 : request.actionIds.length * 3;
      const cost = options.costs?.[request.operation] ?? defaultCost;
      const shouldFail = options.failOperation === request.operation &&
        (!options.failCharacterId || options.failCharacterId === request.characterId);
      const task = {
        id,
        status: shouldFail ? "FAILED" : options.pendingFirstTask && sequence === 1 ? "PENDING" : "SUCCEEDED",
        consumed_credits: shouldFail ? 0 : cost,
        output: request.operation === "rigging-check"
          ? { riggable: options.riggable !== false, animation_type: options.rigType ?? "biped" }
          : {},
        task_error: shouldFail ? "Simulated failure." : null,
        operation: request.operation,
      };
      tasks.set(id, task);
      return structuredClone(task);
    },
    async getTask(taskId) {
      calls.push({ type: "getTask", taskId });
      const task = tasks.get(taskId);
      if (!task) throw new Error(`Unknown fake task: ${taskId}`);
      if (task.status === "PENDING") task.status = "SUCCEEDED";
      return structuredClone(task);
    },
    async downloadTask(taskId) {
      calls.push({ type: "downloadTask", taskId });
      if (downloadFailures > 0) {
        downloadFailures -= 1;
        throw new Error("Simulated transient download failure.");
      }
      if (!tasks.has(taskId)) throw new Error(`Unknown fake task: ${taskId}`);
      return createGlb();
    },
    async getBalance() {
      calls.push({ type: "getBalance" });
      return { available_credits: options.balance ?? 2000 };
    },
  };
}

export function makeFakeGlb() {
  return createGlb();
}
