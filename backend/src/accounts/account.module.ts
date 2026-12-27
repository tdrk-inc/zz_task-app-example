import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Task } from "../tasks/domain/entities/task.entity";
import { Account } from "./domain/entities/account.entity";
import { AccountResolver } from "./interface/resolvers/account.resolver";
import { AccountService } from "./service/account.service";

@Module({
  // Account は Task と関連しているので Task も指定する
  // （17章で TaskModule を作ったら、Task の指定はそちらに移す）
  imports: [TypeOrmModule.forFeature([Account, Task])],
  providers: [AccountService, AccountResolver],
})
export class AccountModule {}
