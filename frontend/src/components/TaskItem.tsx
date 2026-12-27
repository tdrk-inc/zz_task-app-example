import { Box, Button, Flex, Select, Text } from "@chakra-ui/react";
import { useState } from "react";
import {
  TasksQuery,
  TaskStatus,
  useDeleteTaskMutation,
  useUpdateTaskMutation,
} from "@/apollo/graphql";
import { STATUS_LABELS } from "@/lib/status";
import { EditTaskModal } from "./EditTaskModal";

export type TaskData = TasksQuery["tasks"][number];

export function TaskItem({ task }: { task: TaskData }) {
  const [editing, setEditing] = useState(false);
  const options = {
    refetchQueries: ["Tasks"], // 変更したら一覧を取り直す
    onError: (error: Error) => window.alert(error.message),
  };
  const [updateTask] = useUpdateTaskMutation(options);
  const [deleteTask] = useDeleteTaskMutation(options);

  const remove = () => {
    // 間違って消さないように確認する
    if (window.confirm(`「${task.title}」を削除しますか？`)) {
      deleteTask({ variables: { id: task.id } });
    }
  };

  return (
    <Box borderWidth="1px" rounded="md" p={4}>
      <Flex justify="space-between" gap={2}>
        <Text fontWeight="bold">{task.title}</Text>
        <Select
          aria-label="状態"
          size="sm"
          w="120px"
          value={task.status}
          onChange={(e) =>
            updateTask({
              variables: { input: { id: task.id, status: e.target.value as TaskStatus } },
            })
          }
        >
          {Object.values(TaskStatus).map((value) => (
            <option key={value} value={value}>
              {STATUS_LABELS[value]}
            </option>
          ))}
        </Select>
      </Flex>
      {task.description && <Text whiteSpace="pre-wrap">{task.description}</Text>}
      {task.dueDate && (
        <Text fontSize="sm" color="gray.500">
          期限: {task.dueDate}
        </Text>
      )}
      <Flex justify="flex-end" gap={2} mt={2}>
        <Button size="sm" variant="outline" onClick={() => setEditing(true)}>
          編集
        </Button>
        <Button size="sm" colorScheme="red" variant="outline" onClick={remove}>
          削除
        </Button>
      </Flex>
      {editing && <EditTaskModal task={task} onClose={() => setEditing(false)} />}
    </Box>
  );
}
