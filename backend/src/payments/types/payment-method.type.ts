import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class PaymentMethodType {
  @Field()
  id!: string;

  @Field()
  userId!: string;

  @Field()
  type!: string;

  @Field()
  last4!: string;

  @Field()
  expiry!: string;
}
