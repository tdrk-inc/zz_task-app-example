import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectRepository } from "@nestjs/typeorm";
import { sign } from "jsonwebtoken";
import { Repository } from "typeorm";
import { Account } from "../domain/entities/account.entity";
import { AccountInput } from "../interface/requests/account.input";
import { hashPassword, verifyPassword } from "./password";

@Injectable()
export class AccountService {
  constructor(
    @InjectRepository(Account)
    private readonly repository: Repository<Account>,
    private readonly config: ConfigService,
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

  async signin({ loginId, password }: AccountInput): Promise<{ token: string }> {
    const account = await this.repository.findOneBy({ loginId });
    // どちらが違うかは教えない（ログインIDの存在を知られないようにする）
    if (!account || !verifyPassword(password, account.password)) {
      throw new UnauthorizedException("ログインIDまたはパスワードが違います");
    }
    const token = sign({ accountId: account.id }, this.config.getOrThrow<string>("JWT_SECRET"), {
      expiresIn: "1d",
    });
    return { token };
  }

  findById(id: number): Promise<Account> {
    return this.repository.findOneByOrFail({ id });
  }
}
