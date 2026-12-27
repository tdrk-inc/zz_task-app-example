import { Field, Int, ObjectType, registerEnumType } from "@nestjs/graphql";
import { TaskStatus } from "../../domain/task-status";

registerEnumType(TaskStatus, { name: "TaskStatus" });

@ObjectType("Task")
export class TaskType {
  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  @Field(() => String, { nullable: true })
  description: string | null;

  @Field(() => TaskStatus)
  status: TaskStatus;

  @Field(() => String, { nullable: true })
  dueDate: string | null;
}
