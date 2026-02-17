import { Country, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderInput } from './dto/create-order.input';
export declare class OrdersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(user: {
        userId: string;
        role: Role;
        country: Country;
    }, input: CreateOrderInput): Promise<{
        totalAmount: number;
        items: {
            id: string;
            menuItemId: string;
            menuItemName: string;
            quantity: number;
        }[];
        orderItems: ({
            menuItem: {
                id: string;
                name: string;
                price: import("@prisma/client/runtime/library").Decimal;
                restaurantId: string;
            };
        } & {
            id: string;
            quantity: number;
            menuItemId: string;
            orderId: string;
        })[];
        id: string;
        country: import(".prisma/client").$Enums.Country;
        status: import(".prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        userId: string;
    }>;
    myOrders(user: {
        userId: string;
        role: Role;
        country: Country;
    }): Promise<{
        totalAmount: number;
        items: {
            id: string;
            menuItemId: string;
            menuItemName: string;
            quantity: number;
        }[];
        orderItems: ({
            menuItem: {
                id: string;
                name: string;
                price: import("@prisma/client/runtime/library").Decimal;
                restaurantId: string;
            };
        } & {
            id: string;
            quantity: number;
            menuItemId: string;
            orderId: string;
        })[];
        id: string;
        country: import(".prisma/client").$Enums.Country;
        status: import(".prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        userId: string;
    }[]>;
    private findCountryScopedOrder;
    checkout(user: {
        role: Role;
        country: Country;
    }, orderId: string): Promise<{
        totalAmount: number;
        items: {
            id: string;
            menuItemId: string;
            menuItemName: string;
            quantity: number;
        }[];
        orderItems: ({
            menuItem: {
                id: string;
                name: string;
                price: import("@prisma/client/runtime/library").Decimal;
                restaurantId: string;
            };
        } & {
            id: string;
            quantity: number;
            menuItemId: string;
            orderId: string;
        })[];
        id: string;
        country: import(".prisma/client").$Enums.Country;
        status: import(".prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        userId: string;
    }>;
    cancel(user: {
        role: Role;
        country: Country;
    }, orderId: string): Promise<{
        totalAmount: number;
        items: {
            id: string;
            menuItemId: string;
            menuItemName: string;
            quantity: number;
        }[];
        orderItems: ({
            menuItem: {
                id: string;
                name: string;
                price: import("@prisma/client/runtime/library").Decimal;
                restaurantId: string;
            };
        } & {
            id: string;
            quantity: number;
            menuItemId: string;
            orderId: string;
        })[];
        id: string;
        country: import(".prisma/client").$Enums.Country;
        status: import(".prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        userId: string;
    }>;
}
