import { Field, Int, ObjectType } from "@nestjs/graphql";

// 画面に返してよい項目だけを定義する（password は含めない）
@ObjectType("Account")
export class AccountType {
  @Field(() => Int)
  id: number;

  @Field()
  loginId: string;
}

@ObjectType("AuthPayload")
export class AuthPayloadType {
  @Field()
  token: string;
}
