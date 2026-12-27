import { Alert, AlertIcon, Select, Spinner, Stack, Text } from "@chakra-ui/react";
import { useState } from "react";
import { TaskStatus, useTasksQuery } from "@/apollo/graphql";
import { STATUS_LABELS } from "@/lib/status";
import { TaskItem } from "./TaskItem";

export function TaskList() {
  const [status, setStatus] = useState<TaskStatus | "">("");
  const { data, loading, error } = useTasksQuery({
    variables: { status: status || null },
    fetchPolicy: "cache-and-network",
  });

  return (
    <Stack spacing={3}>
      <Select
        aria-label="状態で絞り込む"
        value={status}
        onChange={(e) => setStatus(e.target.value as TaskStatus | "")}
      >
        <option value="">すべて</option>
        {Object.values(TaskStatus).map((value) => (
          <option key={value} value={value}>
            {STATUS_LABELS[value]}
          </option>
        ))}
      </Select>
      {error && (
        <Alert status="error">
          <AlertIcon />
          {error.message}
        </Alert>
      )}
      {loading && !data && <Spinner />}
      {data?.tasks.length === 0 && <Text>タスクはありません。</Text>}
      {data?.tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </Stack>
  );
}
