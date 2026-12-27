import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  // cors: true は、別のポートで動くフロントエンドからの通信を許可する設定
  const app = await NestFactory.create(AppModule, { cors: true });
  await app.listen(8000);
}
bootstrap();
