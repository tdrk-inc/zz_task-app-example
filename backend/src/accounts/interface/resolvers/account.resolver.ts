import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { AccountService } from "../../service/account.service";
import { AccountInput } from "../requests/account.input";
import { AccountType } from "../responses/account.graphql";

@Resolver()
export class AccountResolver {
  constructor(private readonly service: AccountService) {}

  @Mutation(() => AccountType)
  signup(@Args("input") input: AccountInput): Promise<AccountType> {
    return this.service.signup(input);
  }
}
