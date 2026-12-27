import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getToken } from "./auth";

// ログインしていなければログイン画面へ移動する
export function useRequireAuth(): boolean {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (getToken()) setReady(true);
    else router.replace("/auth/signin");
  }, [router]);

  return ready;
}
