import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  // web コンテナから見たバックエンドのURL
  schema: "http://app:8000/graphql",
  documents: "src/queries/**/*.ts",
  generates: {
    "src/apollo/graphql.ts": {
      plugins: ["typescript", "typescript-operations", "typescript-react-apollo"],
      config: { withHooks: true },
    },
  },
};

export default config;
