import { Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { RestaurantsService } from './restaurants.service';
import { RestaurantType } from './types/restaurant.type';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver(() => RestaurantType)
@UseGuards(GqlAuthGuard)
export class RestaurantsResolver {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Query(() => [RestaurantType])
  restaurants(@CurrentUser() user: { role: Role; country: 'INDIA' | 'AMERICA' }) {
    return this.restaurantsService.listByCountry(user.role, user.country);
  }
}
