import { useMutation } from "@apollo/client";
import { useRouter } from "next/router";
import { AuthForm } from "@/components/AuthForm";
import { SIGNUP } from "@/queries/auth";

export default function Signup() {
  const router = useRouter();
  const [signup, { loading, error }] = useMutation(SIGNUP, {
    onCompleted: () => router.push("/auth/signin"),
    onError: () => {}, // エラーは error から画面に表示する
  });

  return (
    <AuthForm
      title="アカウント登録"
      submitLabel="登録する"
      linkHref="/auth/signin"
      linkLabel="ログインはこちら"
      loading={loading}
      errorMessage={error?.message}
      onSubmit={(loginId, password) => signup({ variables: { input: { loginId, password } } })}
    />
  );
}
