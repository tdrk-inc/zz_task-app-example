import {
  Alert,
  AlertIcon,
  Button,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Stack,
  Textarea,
} from "@chakra-ui/react";
import { useState } from "react";
import { useUpdateTaskMutation } from "@/apollo/graphql";
import type { TaskData } from "./TaskItem";

export function EditTaskModal({ task, onClose }: { task: TaskData; onClose: () => void }) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");
  const [dueDate, setDueDate] = useState(task.dueDate ?? "");
  const [updateTask, { loading, error }] = useUpdateTaskMutation({
    refetchQueries: ["Tasks"], // 期限を変えると並び順が変わるので取り直す
    onCompleted: onClose,
    onError: () => {},
  });

  const save = () =>
    updateTask({
      variables: { input: { id: task.id, title, description, dueDate: dueDate || null } },
    });

  return (
    <Modal isOpen onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>タスクを編集</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Stack>
            {error && (
              <Alert status="error">
                <AlertIcon />
                {error.message}
              </Alert>
            )}
            <Input aria-label="タイトル" maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} />
            <Textarea
              aria-label="詳細"
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Input aria-label="期限" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </Stack>
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="teal" isLoading={loading} onClick={save}>
            保存
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
