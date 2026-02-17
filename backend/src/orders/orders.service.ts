import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Country, OrderStatus, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderInput } from './dto/create-order.input';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(user: { userId: string; role: Role; country: Country }, input: CreateOrderInput) {
    const normalizedItems = input.items
      .map((item) => ({
        menuItemId: typeof item.menuItemId === 'string' ? item.menuItemId.trim() : '',
        quantity: item.quantity
      }))
      .filter((item) => item.menuItemId.length > 0);

    if (normalizedItems.length === 0) {
      throw new BadRequestException('No valid menu items were provided');
    }

    const menuItemIds = [...new Set(normalizedItems.map((item) => item.menuItemId))];

    const menuItems = await this.prisma.menuItem.findMany({
      where: { id: { in: menuItemIds } },
      include: { restaurant: true }
    });

    if (menuItems.length !== menuItemIds.length) {
      throw new BadRequestException('Some menu items do not exist');
    }

    const selectedCountries = [...new Set(menuItems.map((item) => item.restaurant.country))];
    if (selectedCountries.length > 1) {
      throw new BadRequestException('A single order must contain menu items from one country only');
    }

    const orderCountry = selectedCountries[0];

    if (user.role !== Role.ADMIN && orderCountry !== user.country) {
      throw new ForbiddenException('Managers and members can order only inside their country');
    }

    const priceMap = new Map(menuItems.map((item) => [item.id, Number(item.price)]));
    const totalAmount = normalizedItems.reduce((sum, item) => sum + (priceMap.get(item.menuItemId) || 0) * item.quantity, 0);

    const order = await this.prisma.order.create({
      data: {
        userId: user.userId,
        country: orderCountry,
        totalAmount,
        status: OrderStatus.CREATED,
        orderItems: {
          create: normalizedItems.map((item) => ({ menuItemId: item.menuItemId, quantity: item.quantity }))
        }
      },
      include: {
        orderItems: { include: { menuItem: true } }
      }
    });

    return {
      ...order,
      totalAmount: Number(order.totalAmount),
      items: order.orderItems.map((orderItem) => ({
        id: orderItem.id,
        menuItemId: orderItem.menuItemId,
        menuItemName: orderItem.menuItem.name,
        quantity: orderItem.quantity
      }))
    };
  }

  async myOrders(user: { userId: string; role: Role; country: Country }) {
    const orders = await this.prisma.order.findMany({
      where: user.role === Role.ADMIN ? undefined : { userId: user.userId, country: user.country },
      include: { orderItems: { include: { menuItem: true } } },
      orderBy: { createdAt: 'desc' }
    });

    return orders.map((order) => ({
      ...order,
      totalAmount: Number(order.totalAmount),
      items: order.orderItems.map((orderItem) => ({
        id: orderItem.id,
        menuItemId: orderItem.menuItemId,
        menuItemName: orderItem.menuItem.name,
        quantity: orderItem.quantity
      }))
    }));
  }

  private async findCountryScopedOrder(orderId: string, user: { role: Role; country: Country }) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');
    if (user.role !== Role.ADMIN && order.country !== user.country) {
      throw new ForbiddenException('Cross-country order access is forbidden');
    }
    return order;
  }

  async checkout(user: { role: Role; country: Country }, orderId: string) {
    const order = await this.findCountryScopedOrder(orderId, user);
    if (order.status !== OrderStatus.CREATED) {
      throw new BadRequestException('Only CREATED orders can be checked out');
    }

    const updated = await this.prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.PAID },
      include: { orderItems: { include: { menuItem: true } } }
    });

    return {
      ...updated,
      totalAmount: Number(updated.totalAmount),
      items: updated.orderItems.map((orderItem) => ({
        id: orderItem.id,
        menuItemId: orderItem.menuItemId,
        menuItemName: orderItem.menuItem.name,
        quantity: orderItem.quantity
      }))
    };
  }

  async cancel(user: { role: Role; country: Country }, orderId: string) {
    const order = await this.findCountryScopedOrder(orderId, user);
    if (order.status !== OrderStatus.CREATED) {
      throw new BadRequestException('Only CREATED orders can be cancelled');
    }

    const updated = await this.prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.CANCELLED },
      include: { orderItems: { include: { menuItem: true } } }
    });

    return {
      ...updated,
      totalAmount: Number(updated.totalAmount),
      items: updated.orderItems.map((orderItem) => ({
        id: orderItem.id,
        menuItemId: orderItem.menuItemId,
        menuItemName: orderItem.menuItem.name,
        quantity: orderItem.quantity
      }))
    };
  }
}
