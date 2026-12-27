import { Container, Text } from "@chakra-ui/react";
import { Header } from "@/components/Header";
import { useRequireAuth } from "@/lib/useRequireAuth";

export default function Home() {
  const ready = useRequireAuth();
  if (!ready) return null;

  return (
    <Container maxW="2xl" py={8}>
      <Header />
      <Text>ログインできました。次の章でタスク一覧を作ります。</Text>
    </Container>
  );
}
