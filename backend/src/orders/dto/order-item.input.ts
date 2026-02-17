import { Field, InputType, Int } from '@nestjs/graphql';
import { IsNotEmpty, IsString, Min } from 'class-validator';

@InputType()
export class OrderItemInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  menuItemId!: string;

  @Field(() => Int)
  @Min(1)
  quantity!: number;
}
