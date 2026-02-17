import { Role } from '@prisma/client';
import { RestaurantsService } from './restaurants.service';
export declare class RestaurantsResolver {
    private readonly restaurantsService;
    constructor(restaurantsService: RestaurantsService);
    restaurants(user: {
        role: Role;
        country: 'INDIA' | 'AMERICA';
    }): Promise<{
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
