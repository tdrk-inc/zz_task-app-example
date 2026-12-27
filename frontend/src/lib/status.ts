import { TaskStatus } from "@/apollo/graphql";

export const STATUS_LABELS: Record<TaskStatus, string> = {
  [TaskStatus.Todo]: "未着手",
  [TaskStatus.Doing]: "進行中",
  [TaskStatus.Done]: "完了",
};
