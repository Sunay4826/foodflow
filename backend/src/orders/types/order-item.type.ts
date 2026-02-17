import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class OrderItemType {
  @Field()
  id!: string;

  @Field()
  menuItemId!: string;

  @Field()
  menuItemName!: string;

  @Field(() => Int)
  quantity!: number;
}
