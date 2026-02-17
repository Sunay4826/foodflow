import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrderType } from './types/order.type';
import { CreateOrderInput } from './dto/create-order.input';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Resolver(() => OrderType)
@UseGuards(GqlAuthGuard, RolesGuard)
export class OrdersResolver {
  constructor(private readonly ordersService: OrdersService) {}

  @Query(() => [OrderType])
  myOrders(@CurrentUser() user: { userId: string; role: Role; country: 'INDIA' | 'AMERICA' }) {
    return this.ordersService.myOrders(user);
  }

  @Mutation(() => OrderType)
  createOrder(
    @CurrentUser() user: { userId: string; role: Role; country: 'INDIA' | 'AMERICA' },
    @Args('input') input: CreateOrderInput
  ) {
    return this.ordersService.create(user, input);
  }

  @Mutation(() => OrderType)
  @Roles(Role.ADMIN, Role.MANAGER)
  checkoutOrder(@CurrentUser() user: { role: Role; country: 'INDIA' | 'AMERICA' }, @Args('orderId') orderId: string) {
    return this.ordersService.checkout(user, orderId);
  }

  @Mutation(() => OrderType)
  @Roles(Role.ADMIN, Role.MANAGER)
  cancelOrder(@CurrentUser() user: { role: Role; country: 'INDIA' | 'AMERICA' }, @Args('orderId') orderId: string) {
    return this.ordersService.cancel(user, orderId);
  }
}
