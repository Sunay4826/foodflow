import { Country, OrderStatus } from '@prisma/client';
import { OrderItemType } from './order-item.type';
export declare class OrderType {
    id: string;
    country: Country;
    status: OrderStatus;
    totalAmount: number;
    items: OrderItemType[];
    createdAt: Date;
}
