import { UseGuards } from "@nestjs/common";
import { Args, Int, Mutation, Query, Resolver } from "@nestjs/graphql";
import { AccountGuard } from "../../../accounts/middleware/account.guard";
import { CurrentAccountId } from "../../../accounts/middleware/current-account-id.decorator";
import { TaskStatus } from "../../domain/task-status";
import { TaskService } from "../../service/task.service";
import { CreateTaskInput } from "../requests/create-task.input";
import { UpdateTaskInput } from "../requests/update-task.input";
import { TaskType } from "../responses/task.graphql";

// クラスに付けると、中のすべての処理でログインが必須になる
@UseGuards(AccountGuard)
@Resolver()
export class TaskResolver {
  constructor(private readonly service: TaskService) {}

  @Query(() => [TaskType])
  tasks(
    @CurrentAccountId() accountId: number,
    @Args("status", { type: () => TaskStatus, nullable: true }) status?: TaskStatus,
  ): Promise<TaskType[]> {
    return this.service.findAll(accountId, status);
  }

  @Mutation(() => TaskType)
  createTask(
    @CurrentAccountId() accountId: number,
    @Args("input") input: CreateTaskInput,
  ): Promise<TaskType> {
    return this.service.create(accountId, input);
  }

  @Mutation(() => TaskType)
  updateTask(
    @CurrentAccountId() accountId: number,
    @Args("input") input: UpdateTaskInput,
  ): Promise<TaskType> {
    return this.service.update(accountId, input);
  }

  @Mutation(() => Boolean)
  deleteTask(
    @CurrentAccountId() accountId: number,
    @Args("id", { type: () => Int }) id: number,
  ): Promise<boolean> {
    return this.service.remove(accountId, id);
  }
}
