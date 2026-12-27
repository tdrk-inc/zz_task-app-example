import { Field, InputType, Int } from "@nestjs/graphql";
import { TaskStatus } from "../../domain/task-status";

// id 以外は省略可能。指定した項目だけが更新される
@InputType()
export class UpdateTaskInput {
  @Field(() => Int)
  id: number;

  @Field(() => String, { nullable: true })
  title?: string | null;

  @Field(() => String, { nullable: true })
  description?: string | null;

  @Field(() => TaskStatus, { nullable: true })
  status?: TaskStatus | null;

  @Field(() => String, { nullable: true, description: "YYYY-MM-DD" })
  dueDate?: string | null;
}
