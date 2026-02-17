import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

@InputType()
export class UpdatePaymentMethodInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  paymentMethodId!: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MinLength(2)
  type?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MinLength(12)
  cardNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MinLength(4)
  expiry?: string;
}
