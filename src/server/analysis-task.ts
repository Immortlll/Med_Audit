import { db } from "~/server/db";

export type TaskLogInput = {
  step: number;
  logType: "log" | "step_start" | "step_done" | "result" | "error";
  message: string;
  payload?: object;
};

export async function createAnalysisTask(userInput: string) {
  const task = await db.travelTask.create({
    data: {
      userInput,
      destination: "csv-anomaly-analysis",
      status: "pending",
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
  await db.travelTask.update({
    where: { id: taskId },
    data: { status: "running" },
  });
}

export async function finishAnalysisTask(
  taskId: string,
  status: "completed" | "failed",
) {
  await db.travelTask.update({
    where: { id: taskId },
    data: { status },
  });
}
