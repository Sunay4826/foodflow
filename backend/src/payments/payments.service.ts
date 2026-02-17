import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddPaymentMethodInput } from './dto/add-payment-method.input';
import { UpdatePaymentMethodInput } from './dto/update-payment-method.input';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  async add(userId: string, input: AddPaymentMethodInput) {
    return this.prisma.paymentMethod.create({
      data: {
        userId,
        type: input.type,
        last4: input.cardNumber.slice(-4),
        expiry: input.expiry
      }
    });
  }

  async update(userId: string, input: UpdatePaymentMethodInput) {
    const paymentMethod = await this.prisma.paymentMethod.findUnique({ where: { id: input.paymentMethodId } });
    if (!paymentMethod) throw new NotFoundException('Payment method not found');
    if (paymentMethod.userId !== userId) throw new ForbiddenException('You can only modify your own payment methods');

    return this.prisma.paymentMethod.update({
      where: { id: input.paymentMethodId },
      data: {
        type: input.type ?? undefined,
        last4: input.cardNumber ? input.cardNumber.slice(-4) : undefined,
        expiry: input.expiry ?? undefined
      }
    });
  }

  async mine(userId: string) {
    return this.prisma.paymentMethod.findMany({ where: { userId } });
  }
}
