import { Field, InputType } from '@nestjs/graphql';
import { MinLength } from 'class-validator';

@InputType()
export class AddPaymentMethodInput {
  @Field()
  @MinLength(2)
  type!: string;

  @Field()
  @MinLength(12)
  cardNumber!: string;

  @Field()
  @MinLength(4)
  expiry!: string;
}
