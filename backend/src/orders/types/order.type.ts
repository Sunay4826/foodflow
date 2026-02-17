import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Country, OrderStatus } from '@prisma/client';
import { OrderItemType } from './order-item.type';

@ObjectType()
export class OrderType {
  @Field()
  id!: string;

  @Field(() => Country)
  country!: Country;

  @Field(() => OrderStatus)
  status!: OrderStatus;

  @Field(() => Float)
  totalAmount!: number;

  @Field(() => [OrderItemType])
  items!: OrderItemType[];

  @Field()
  createdAt!: Date;
}
