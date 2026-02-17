import { Injectable } from '@nestjs/common';
import { Country, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RestaurantsService {
  constructor(private readonly prisma: PrismaService) {}

  async listByCountry(role: Role, country: Country) {
    const restaurants = await this.prisma.restaurant.findMany({
      where: role === Role.ADMIN ? undefined : { country },
      include: { menuItems: true },
      orderBy: { createdAt: 'desc' }
    });

    return restaurants.map((restaurant) => ({
      ...restaurant,
      menuItems: restaurant.menuItems.map((item) => ({
        ...item,
        price: Number(item.price)
      }))
    }));
  }
}
