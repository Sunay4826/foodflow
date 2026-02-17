import { Country, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
export declare class RestaurantsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    listByCountry(role: Role, country: Country): Promise<{
        menuItems: {
            price: number;
            id: string;
            name: string;
            restaurantId: string;
        }[];
        id: string;
        name: string;
        country: import(".prisma/client").$Enums.Country;
        createdAt: Date;
    }[]>;
}
