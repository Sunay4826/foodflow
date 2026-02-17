import { Field, Float, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class MenuItemType {
  @Field()
  id!: string;

  @Field()
  name!: string;

  @Field(() => Float)
  price!: number;
}
