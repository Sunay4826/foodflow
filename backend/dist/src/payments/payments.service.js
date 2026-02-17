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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PaymentsService = class PaymentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async add(userId, input) {
        return this.prisma.paymentMethod.create({
            data: {
                userId,
                type: input.type,
                last4: input.cardNumber.slice(-4),
                expiry: input.expiry
            }
        });
    }
    async update(userId, input) {
        const paymentMethod = await this.prisma.paymentMethod.findUnique({ where: { id: input.paymentMethodId } });
        if (!paymentMethod)
            throw new common_1.NotFoundException('Payment method not found');
        if (paymentMethod.userId !== userId)
            throw new common_1.ForbiddenException('You can only modify your own payment methods');
        return this.prisma.paymentMethod.update({
            where: { id: input.paymentMethodId },
            data: {
                type: input.type ?? undefined,
                last4: input.cardNumber ? input.cardNumber.slice(-4) : undefined,
                expiry: input.expiry ?? undefined
            }
        });
    }
    async mine(userId) {
        return this.prisma.paymentMethod.findMany({ where: { userId } });
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map