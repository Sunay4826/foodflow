import { Country } from '@prisma/client';
import { MenuItemType } from './menu-item.type';
export declare class RestaurantType {
    id: string;
    name: string;
    country: Country;
    menuItems: MenuItemType[];
}
