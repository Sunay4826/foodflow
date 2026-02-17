import { Country, Role } from '@prisma/client';
export declare class UserType {
    id: string;
    email: string;
    role: Role;
    country: Country;
}
