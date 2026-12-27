import { Container } from "@chakra-ui/react";
import { Header } from "@/components/Header";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { useRequireAuth } from "@/lib/useRequireAuth";

export default function Home() {
  const ready = useRequireAuth();
  if (!ready) return null;

  return (
    <Container maxW="2xl" py={8}>
      <Header />
      <TaskForm />
      <TaskList />
    </Container>
  );
}
