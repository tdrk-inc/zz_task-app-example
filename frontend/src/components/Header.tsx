import { useApolloClient } from "@apollo/client";
import { Button, Flex, Heading } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { removeToken } from "@/lib/auth";

export function Header() {
  const router = useRouter();
  const client = useApolloClient();

  const logout = async () => {
    removeToken();
    await client.clearStore();
    router.push("/auth/signin");
  };

  return (
    <Flex justify="space-between" align="center" mb={6}>
      <Heading size="lg">Yaru</Heading>
      <Button variant="outline" onClick={logout}>
        ログアウト
      </Button>
    </Flex>
  );
}
