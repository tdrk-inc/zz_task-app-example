import { Alert, AlertIcon, Button, Input, Stack, Textarea } from "@chakra-ui/react";
import { FormEvent, useState } from "react";
import { TasksDocument, useCreateTaskMutation } from "@/apollo/graphql";

export function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [createTask, { loading, error }] = useCreateTaskMutation({
    refetchQueries: [TasksDocument], // 登録したら一覧を取り直す
    onCompleted: () => {
      setTitle("");
      setDescription("");
      setDueDate("");
    },
    onError: () => {},
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    createTask({
      variables: { input: { title, description, dueDate: dueDate || null } },
    });
  };

  return (
    <Stack as="form" spacing={2} mb={8} onSubmit={handleSubmit}>
      {error && (
        <Alert status="error">
          <AlertIcon />
          {error.message}
        </Alert>
      )}
      <Input
        aria-label="タイトル"
        placeholder="やること"
        isRequired
        maxLength={100}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Textarea
        aria-label="詳細"
        placeholder="詳細（任意）"
        maxLength={1000}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <Input aria-label="期限" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      <Button type="submit" colorScheme="teal" isLoading={loading}>
        追加
      </Button>
    </Stack>
  );
}
