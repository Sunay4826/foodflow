import { PaymentsService } from './payments.service';
import { AddPaymentMethodInput } from './dto/add-payment-method.input';
import { UpdatePaymentMethodInput } from './dto/update-payment-method.input';
export declare class PaymentsResolver {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    myPaymentMethods(user: {
        userId: string;
    }): Promise<{
        id: string;
        userId: string;
        type: string;
        last4: string;
        expiry: string;
    }[]>;
    addPaymentMethod(user: {
        userId: string;
    }, input: AddPaymentMethodInput): Promise<{
        id: string;
        userId: string;
        type: string;
        last4: string;
        expiry: string;
    }>;
    updatePaymentMethod(user: {
        userId: string;
    }, input: UpdatePaymentMethodInput): Promise<{
        id: string;
        userId: string;
        type: string;
        last4: string;
        expiry: string;
    }>;
}
