import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentMethodType } from './types/payment-method.type';
import { AddPaymentMethodInput } from './dto/add-payment-method.input';
import { UpdatePaymentMethodInput } from './dto/update-payment-method.input';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Resolver(() => PaymentMethodType)
@UseGuards(GqlAuthGuard, RolesGuard)
export class PaymentsResolver {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Query(() => [PaymentMethodType])
  @Roles(Role.ADMIN)
  myPaymentMethods(@CurrentUser() user: { userId: string }) {
    return this.paymentsService.mine(user.userId);
  }

  @Mutation(() => PaymentMethodType)
  @Roles(Role.ADMIN)
  addPaymentMethod(
    @CurrentUser() user: { userId: string },
    @Args('input') input: AddPaymentMethodInput
  ) {
    return this.paymentsService.add(user.userId, input);
  }

  @Mutation(() => PaymentMethodType)
  @Roles(Role.ADMIN)
  updatePaymentMethod(
    @CurrentUser() user: { userId: string },
    @Args('input') input: UpdatePaymentMethodInput
  ) {
    return this.paymentsService.update(user.userId, input);
  }
}
