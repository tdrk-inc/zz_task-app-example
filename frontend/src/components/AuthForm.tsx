import {
  Alert,
  AlertIcon,
  Button,
  Container,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Link,
  Stack,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { FormEvent, useState } from "react";

type Props = {
  title: string;
  submitLabel: string;
  linkHref: string;
  linkLabel: string;
  loading: boolean;
  errorMessage?: string;
  onSubmit: (loginId: string, password: string) => void;
};

// サインアップとサインインで共通の入力フォーム
export function AuthForm(props: Props) {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault(); // ページの再読み込みを止める
    props.onSubmit(loginId, password);
  };

  return (
    <Container maxW="sm" py={16}>
      <Stack as="form" spacing={4} onSubmit={handleSubmit}>
        <Heading size="lg">{props.title}</Heading>
        {props.errorMessage && (
          <Alert status="error">
            <AlertIcon />
            {props.errorMessage}
          </Alert>
        )}
        <FormControl isRequired>
          <FormLabel>ログインID</FormLabel>
          <Input value={loginId} onChange={(e) => setLoginId(e.target.value)} />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>パスワード</FormLabel>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </FormControl>
        <Button type="submit" colorScheme="teal" isLoading={props.loading}>
          {props.submitLabel}
        </Button>
        <Link as={NextLink} href={props.linkHref} color="teal.600">
          {props.linkLabel}
        </Link>
      </Stack>
    </Container>
  );
}
