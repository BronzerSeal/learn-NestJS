import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class userModel {
  @Field(() => Number)
  id: number;

  @Field(() => String)
  username: string;

  @Field(() => String)
  email: string;
}
