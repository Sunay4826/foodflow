import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsEnum, MinLength } from 'class-validator';
import { Country, Role } from '@prisma/client';

@InputType()
export class RegisterInput {
  @Field()
  @IsEmail()
  email!: string;

  @Field()
  @MinLength(6)
  password!: string;

  @Field(() => Role)
  @IsEnum(Role)
  role!: Role;

  @Field(() => Country)
  @IsEnum(Country)
  country!: Country;
}
