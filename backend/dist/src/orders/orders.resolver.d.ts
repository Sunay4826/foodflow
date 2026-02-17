import { OrdersService } from './orders.service';
import { CreateOrderInput } from './dto/create-order.input';
import { Role } from '@prisma/client';
export declare class OrdersResolver {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    myOrders(user: {
        userId: string;
        role: Role;
        country: 'INDIA' | 'AMERICA';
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
            orderId: string;
            menuItemId: string;
            quantity: number;
        })[];
        id: string;
        userId: string;
        country: import(".prisma/client").$Enums.Country;
        status: import(".prisma/client").$Enums.OrderStatus;
        createdAt: Date;
    }[]>;
    createOrder(user: {
        userId: string;
        role: Role;
        country: 'INDIA' | 'AMERICA';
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
            orderId: string;
            menuItemId: string;
            quantity: number;
        })[];
        id: string;
        userId: string;
        country: import(".prisma/client").$Enums.Country;
        status: import(".prisma/client").$Enums.OrderStatus;
        createdAt: Date;
    }>;
    checkoutOrder(user: {
        role: Role;
        country: 'INDIA' | 'AMERICA';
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
            orderId: string;
            menuItemId: string;
            quantity: number;
        })[];
        id: string;
        userId: string;
        country: import(".prisma/client").$Enums.Country;
        status: import(".prisma/client").$Enums.OrderStatus;
        createdAt: Date;
    }>;
    cancelOrder(user: {
        role: Role;
        country: 'INDIA' | 'AMERICA';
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
            orderId: string;
            menuItemId: string;
            quantity: number;
        })[];
        id: string;
        userId: string;
        country: import(".prisma/client").$Enums.Country;
        status: import(".prisma/client").$Enums.OrderStatus;
        createdAt: Date;
    }>;
}
