import { randomUUID } from "node:crypto";

import { env } from "~/env";
import { db } from "~/server/db";

export type TaskLogInput = {
  step: number;
  logType: "log" | "step_start" | "step_done" | "result" | "error";
  message: string;
  payload?: object;
};

export type SerializedTaskLog = {
  id: string;
  step: number;
  logType: TaskLogInput["logType"];
  message: string | null;
  payload: object | null;
  createdAt: string;
};

type MemoryTask = {
  id: string;
  status: "pending" | "running" | "completed" | "failed";
  logs: Array<SerializedTaskLog & { numericId: bigint }>;
};

const memoryStore = globalThis as unknown as {
  analysisTasks?: Map<string, MemoryTask>;
  analysisLogId?: bigint;
};

function memoryTasks() {
  memoryStore.analysisTasks ??= new Map<string, MemoryTask>();
  memoryStore.analysisLogId ??= 0n;
  return memoryStore.analysisTasks;
}

function nextLogId() {
  memoryStore.analysisLogId = (memoryStore.analysisLogId ?? 0n) + 1n;
  return memoryStore.analysisLogId;
}

function appendMemoryLog(taskId: string, input: TaskLogInput) {
  const task = memoryTasks().get(taskId);
  if (!task) return;
  const id = nextLogId();
  task.logs.push({
    id: id.toString(),
    numericId: id,
    step: input.step,
    logType: input.logType,
    message: input.message,
    payload: input.payload ?? null,
    createdAt: new Date().toISOString(),
  });
}

export async function createAnalysisTask(userInput: string) {
  if (!env.DATABASE_ENABLED) {
    const id = randomUUID();
    memoryTasks().set(id, {
      id,
      status: "pending",
      logs: [],
    });
    appendMemoryLog(id, {
      step: 0,
      logType: "step_start",
      message: "CSV file received; analysis task created.",
      payload: { userInput },
    });
    return id;
  }

  const task = await db.travelTask.create({
    data: {
      userInput,
      destination: "csv-anomaly-analysis",
      status: "pending",
      logs: {
        create: {
          step: 0,
          logType: "step_start",
          message: "CSV file received; analysis task created.",
        },
      },
    },
  });

  return task.id;
}

export async function addTaskLog(taskId: string, input: TaskLogInput) {
  if (!env.DATABASE_ENABLED) {
    appendMemoryLog(taskId, input);
    return;
  }

  await db.travelTaskLog.create({
    data: {
      taskId,
      step: input.step,
      logType: input.logType,
      message: input.message,
      payload: input.payload,
    },
  });
}

export async function startAnalysisTask(taskId: string) {
  if (!env.DATABASE_ENABLED) {
    const task = memoryTasks().get(taskId);
    if (task) task.status = "running";
    return;
  }

  await db.travelTask.update({
    where: { id: taskId },
    data: { status: "running" },
  });
}

export async function finishAnalysisTask(
  taskId: string,
  status: "completed" | "failed",
) {
  if (!env.DATABASE_ENABLED) {
    const task = memoryTasks().get(taskId);
    if (task) task.status = status;
    return;
  }

  await db.travelTask.update({
    where: { id: taskId },
    data: { status },
  });
}

export async function getAnalysisTaskLogs(taskId: string, afterId: bigint) {
  if (!env.DATABASE_ENABLED) {
    const task = memoryTasks().get(taskId);
    if (!task) return null;
    const logs = task.logs
      .filter((log) => log.numericId > afterId)
      .slice(0, 201)
      .map(({ numericId: _numericId, ...log }) => log);
    return {
      id: task.id,
      status: task.status,
      logs,
    };
  }

  const task = await db.travelTask.findUnique({
    where: { id: taskId },
    select: {
      id: true,
      status: true,
      logs: {
        where: { id: { gt: afterId } },
        orderBy: { id: "asc" },
        take: 201,
        select: {
          id: true,
          step: true,
          logType: true,
          message: true,
          payload: true,
          createdAt: true,
        },
      },
    },
  });

  if (!task) return null;
  return {
    id: task.id,
    status: task.status,
    logs: task.logs.map((log) => ({
      ...log,
      id: log.id.toString(),
      createdAt: log.createdAt.toISOString(),
    })),
  };
}
