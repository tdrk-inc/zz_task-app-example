import { Badge, Box, Flex, Text } from "@chakra-ui/react";
import { TasksQuery } from "@/apollo/graphql";
import { STATUS_LABELS } from "@/lib/status";

export type TaskData = TasksQuery["tasks"][number];

export function TaskItem({ task }: { task: TaskData }) {
  return (
    <Box borderWidth="1px" rounded="md" p={4}>
      <Flex justify="space-between" gap={2}>
        <Text fontWeight="bold">{task.title}</Text>
        <Badge>{STATUS_LABELS[task.status]}</Badge>
      </Flex>
      {task.description && <Text whiteSpace="pre-wrap">{task.description}</Text>}
      {task.dueDate && (
        <Text fontSize="sm" color="gray.500">
          期限: {task.dueDate}
        </Text>
      )}
    </Box>
  );
}
