import { destroyCookie, parseCookies, setCookie } from "nookies";

export const getToken = (): string | undefined => parseCookies().token;

export const saveToken = (token: string) => {
  setCookie(null, "token", token, { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax" });
};

export const removeToken = () => {
  destroyCookie(null, "token", { path: "/" });
};
