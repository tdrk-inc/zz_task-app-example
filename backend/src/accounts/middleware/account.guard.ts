import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { GqlExecutionContext } from "@nestjs/graphql";
import { verify } from "jsonwebtoken";

// ログインしていないリクエストを入口で止める「門番」
@Injectable()
export class AccountGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const { req } = GqlExecutionContext.create(context).getContext();
    const token = req.headers.authorization?.replace("Bearer ", "");
    try {
      const payload = verify(token, this.config.getOrThrow<string>("JWT_SECRET")) as {
        accountId: number;
      };
      req.accountId = payload.accountId;
      return true;
    } catch {
      throw new UnauthorizedException("ログインしてください");
    }
  }
}
