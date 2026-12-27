import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Account } from "./domain/entities/account.entity";
import { AccountResolver } from "./interface/resolvers/account.resolver";
import { AccountService } from "./service/account.service";

@Module({
  imports: [TypeOrmModule.forFeature([Account])],
  providers: [AccountService, AccountResolver],
})
export class AccountModule {}
