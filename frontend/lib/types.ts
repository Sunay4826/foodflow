export type Role = 'ADMIN' | 'MANAGER' | 'MEMBER';
export type Country = 'INDIA' | 'AMERICA';
export type OrderStatus = 'CREATED' | 'PAID' | 'CANCELLED';

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
  country: Country;
}
