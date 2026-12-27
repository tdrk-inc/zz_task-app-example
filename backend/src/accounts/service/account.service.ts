import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Account } from "../domain/entities/account.entity";
import { AccountInput } from "../interface/requests/account.input";
import { hashPassword } from "./password";

@Injectable()
export class AccountService {
  constructor(
    @InjectRepository(Account)
    private readonly repository: Repository<Account>,
  ) {}

  async signup({ loginId, password }: AccountInput): Promise<Account> {
    // R-01: ログインIDは半角英数字 3〜50 文字
    if (!/^[a-zA-Z0-9]{3,50}$/.test(loginId)) {
      throw new BadRequestException("ログインIDは半角英数字3〜50文字で入力してください");
    }
    // R-02: パスワードは 8 文字以上
    if (password.length < 8) {
      throw new BadRequestException("パスワードは8文字以上で入力してください");
    }
    // R-03: 同じログインIDは登録できない
    if (await this.repository.findOneBy({ loginId })) {
      throw new BadRequestException("このログインIDはすでに使われています");
    }
    return this.repository.save({ loginId, password: hashPassword(password) });
  }
}
