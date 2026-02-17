import { Field, ObjectType } from '@nestjs/graphql';
import { Country, Role } from '@prisma/client';

@ObjectType()
export class UserType {
  @Field()
  id!: string;

  @Field()
  email!: string;

  @Field(() => Role)
  role!: Role;

  @Field(() => Country)
  country!: Country;
}
