import { join } from "path";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { AppResolver } from "./app.resolver";
import { AccountModule } from "./accounts/account.module";
import { DatabaseModule } from "./database/database.module";
import { TaskModule } from "./tasks/task.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      // コードから GraphQL のスキーマ（APIの仕様書）を自動生成する
      autoSchemaFile: join(process.cwd(), "src/schema.gql"),
    }),
    DatabaseModule,
    AccountModule,
    TaskModule,
  ],
  providers: [AppResolver],
})
export class AppModule {}
