"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let OrdersService = class OrdersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(user, input) {
        const normalizedItems = input.items
            .map((item) => ({
            menuItemId: typeof item.menuItemId === 'string' ? item.menuItemId.trim() : '',
            quantity: item.quantity
        }))
            .filter((item) => item.menuItemId.length > 0);
        if (normalizedItems.length === 0) {
            throw new common_1.BadRequestException('No valid menu items were provided');
        }
        const menuItemIds = [...new Set(normalizedItems.map((item) => item.menuItemId))];
        const menuItems = await this.prisma.menuItem.findMany({
            where: { id: { in: menuItemIds } },
            include: { restaurant: true }
        });
        if (menuItems.length !== menuItemIds.length) {
            throw new common_1.BadRequestException('Some menu items do not exist');
        }
        const selectedCountries = [...new Set(menuItems.map((item) => item.restaurant.country))];
        if (selectedCountries.length > 1) {
            throw new common_1.BadRequestException('A single order must contain menu items from one country only');
        }
        const orderCountry = selectedCountries[0];
        if (user.role !== client_1.Role.ADMIN && orderCountry !== user.country) {
            throw new common_1.ForbiddenException('Managers and members can order only inside their country');
        }
        const priceMap = new Map(menuItems.map((item) => [item.id, Number(item.price)]));
        const totalAmount = normalizedItems.reduce((sum, item) => sum + (priceMap.get(item.menuItemId) || 0) * item.quantity, 0);
        const order = await this.prisma.order.create({
            data: {
                userId: user.userId,
                country: orderCountry,
                totalAmount,
                status: client_1.OrderStatus.CREATED,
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
    async myOrders(user) {
        const orders = await this.prisma.order.findMany({
            where: user.role === client_1.Role.ADMIN ? undefined : { userId: user.userId, country: user.country },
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
    async findCountryScopedOrder(orderId, user) {
        const order = await this.prisma.order.findUnique({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (user.role !== client_1.Role.ADMIN && order.country !== user.country) {
            throw new common_1.ForbiddenException('Cross-country order access is forbidden');
        }
        return order;
    }
    async checkout(user, orderId) {
        const order = await this.findCountryScopedOrder(orderId, user);
        if (order.status !== client_1.OrderStatus.CREATED) {
            throw new common_1.BadRequestException('Only CREATED orders can be checked out');
        }
        const updated = await this.prisma.order.update({
            where: { id: orderId },
            data: { status: client_1.OrderStatus.PAID },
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
    async cancel(user, orderId) {
        const order = await this.findCountryScopedOrder(orderId, user);
        if (order.status !== client_1.OrderStatus.CREATED) {
            throw new common_1.BadRequestException('Only CREATED orders can be cancelled');
        }
        const updated = await this.prisma.order.update({
            where: { id: orderId },
            data: { status: client_1.OrderStatus.CANCELLED },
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
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map