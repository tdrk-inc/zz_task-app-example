import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Task } from "./domain/entities/task.entity";
import { TaskResolver } from "./interface/resolvers/task.resolver";
import { TaskService } from "./service/task.service";

@Module({
  imports: [TypeOrmModule.forFeature([Task])],
  providers: [TaskService, TaskResolver],
})
export class TaskModule {}
