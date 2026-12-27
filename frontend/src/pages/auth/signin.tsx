import { useApolloClient, useMutation } from "@apollo/client";
import { useRouter } from "next/router";
import { AuthForm } from "@/components/AuthForm";
import { saveToken } from "@/lib/auth";
import { SIGNIN } from "@/queries/auth";

export default function Signin() {
  const router = useRouter();
  const client = useApolloClient();
  const [signin, { loading, error }] = useMutation(SIGNIN, {
    onCompleted: async (data) => {
      saveToken(data.signin.token);
      await client.clearStore(); // 前の人のデータを消す
      router.push("/");
    },
    onError: () => {},
  });

  return (
    <AuthForm
      title="ログイン"
      submitLabel="ログイン"
      linkHref="/auth/signup"
      linkLabel="アカウント登録はこちら"
      loading={loading}
      errorMessage={error?.message}
      onSubmit={(loginId, password) => signin({ variables: { input: { loginId, password } } })}
    />
  );
}
