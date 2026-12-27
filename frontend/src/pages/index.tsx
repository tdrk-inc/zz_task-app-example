import { Container, Heading, Text } from "@chakra-ui/react";

export default function Home() {
  return (
    <Container py={8}>
      <Heading>Yaru</Heading>
      <Text mt={4}>タスク管理アプリを作っていきます。</Text>
    </Container>
  );
}
