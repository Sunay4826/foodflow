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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = require("bcrypt");
let AuthService = class AuthService {
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async register(input) {
        const exists = await this.prisma.user.findUnique({ where: { email: input.email } });
        if (exists)
            throw new common_1.ConflictException('Email already exists');
        const hashedPassword = await bcrypt.hash(input.password, 10);
        const user = await this.prisma.user.create({
            data: {
                email: input.email,
                password: hashedPassword,
                role: input.role,
                country: input.country
            }
        });
        const accessToken = this.jwtService.sign({
            userId: user.id,
            role: user.role,
            country: user.country
        });
        return {
            accessToken,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                country: user.country
            }
        };
    }
    async login(input) {
        const user = await this.prisma.user.findUnique({ where: { email: input.email } });
        if (!user)
            throw new common_1.UnauthorizedException('Invalid credentials');
        const valid = await bcrypt.compare(input.password, user.password);
        if (!valid)
            throw new common_1.UnauthorizedException('Invalid credentials');
        const accessToken = this.jwtService.sign({
            userId: user.id,
            role: user.role,
            country: user.country
        });
        return {
            accessToken,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                country: user.country
            }
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map