import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";

// Resolver の引数で「ログイン中の人のID」を受け取れるようにする
export const CurrentAccountId = createParamDecorator(
  (_: unknown, context: ExecutionContext): number =>
    GqlExecutionContext.create(context).getContext().req.accountId,
);
