import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class CreateTaskInput {
  @Field()
  title: string;

  @Field(() => String, { nullable: true })
  description?: string | null;

  @Field(() => String, { nullable: true, description: "YYYY-MM-DD" })
  dueDate?: string | null;
}
