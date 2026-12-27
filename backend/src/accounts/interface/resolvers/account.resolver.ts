import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { AccountGuard } from "../../middleware/account.guard";
import { CurrentAccountId } from "../../middleware/current-account-id.decorator";
import { AccountService } from "../../service/account.service";
import { AccountInput } from "../requests/account.input";
import { AccountType, AuthPayloadType } from "../responses/account.graphql";

@Resolver()
export class AccountResolver {
  constructor(private readonly service: AccountService) {}

  @Mutation(() => AccountType)
  signup(@Args("input") input: AccountInput): Promise<AccountType> {
    return this.service.signup(input);
  }

  @Mutation(() => AuthPayloadType)
  signin(@Args("input") input: AccountInput): Promise<AuthPayloadType> {
    return this.service.signin(input);
  }

  @UseGuards(AccountGuard)
  @Query(() => AccountType)
  me(@CurrentAccountId() accountId: number): Promise<AccountType> {
    return this.service.findById(accountId);
  }
}
