import { ApolloClient, createHttpLink, InMemoryCache } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { getToken } from "./auth";

const httpLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_API_URL,
});

// すべての通信に、ログイン中の印（トークン）を付ける
const authLink = setContext((_, { headers }) => {
  const token = getToken();
  return {
    headers: { ...headers, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
