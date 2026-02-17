import { PrismaService } from '../prisma/prisma.service';
import { AddPaymentMethodInput } from './dto/add-payment-method.input';
import { UpdatePaymentMethodInput } from './dto/update-payment-method.input';
export declare class PaymentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    add(userId: string, input: AddPaymentMethodInput): Promise<{
        id: string;
        userId: string;
        type: string;
        last4: string;
        expiry: string;
    }>;
    update(userId: string, input: UpdatePaymentMethodInput): Promise<{
        id: string;
        userId: string;
        type: string;
        last4: string;
        expiry: string;
    }>;
    mine(userId: string): Promise<{
        id: string;
        userId: string;
        type: string;
        last4: string;
        expiry: string;
    }[]>;
}
