import { env } from "~/env";
import { db } from "~/server/db";

export type TaskLogInput = {
  step: number;
  logType: "log" | "step_start" | "step_done" | "result" | "error";
  message: string;
  payload?: object;
};

export async function createAnalysisTask(userInput: string) {
  if (!env.DATABASE_ENABLED) return crypto.randomUUID();

  const task = await db.travelTask.create({
    data: {
      userInput,
      destination: "csv-anomaly-analysis",
      status: "running",
      logs: {
        create: {
          step: 0,
          logType: "step_start",
          message: "已接收 CSV 文件，开始分析",
        },
      },
    },
  });

  return task.id;
}

export async function addTaskLog(taskId: string, input: TaskLogInput) {
  if (!env.DATABASE_ENABLED) return;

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

export async function finishAnalysisTask(
  taskId: string,
  status: "completed" | "failed",
) {
  if (!env.DATABASE_ENABLED) return;

  await db.travelTask.update({
    where: { id: taskId },
    data: { status },
  });
}
