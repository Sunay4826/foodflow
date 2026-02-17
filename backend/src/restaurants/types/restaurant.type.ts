import { Field, ObjectType } from '@nestjs/graphql';
import { Country } from '@prisma/client';
import { MenuItemType } from './menu-item.type';

@ObjectType()
export class RestaurantType {
  @Field()
  id!: string;

  @Field()
  name!: string;

  @Field(() => Country)
  country!: Country;

  @Field(() => [MenuItemType])
  menuItems!: MenuItemType[];
}
