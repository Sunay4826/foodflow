"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.paymentMethod.deleteMany();
    await prisma.menuItem.deleteMany();
    await prisma.restaurant.deleteMany();
    await prisma.user.deleteMany();
    const password = await bcrypt.hash('Password@123', 10);
    const users = [
        { email: 'nick.fury@slooze.xyz', role: client_1.Role.ADMIN, country: client_1.Country.AMERICA },
        { email: 'captain.marvel@slooze.xyz', role: client_1.Role.MANAGER, country: client_1.Country.INDIA },
        { email: 'captain.america@slooze.xyz', role: client_1.Role.MANAGER, country: client_1.Country.AMERICA },
        { email: 'thanos@slooze.xyz', role: client_1.Role.MEMBER, country: client_1.Country.INDIA },
        { email: 'thor@slooze.xyz', role: client_1.Role.MEMBER, country: client_1.Country.INDIA },
        { email: 'travis@slooze.xyz', role: client_1.Role.MEMBER, country: client_1.Country.AMERICA }
    ];
    await prisma.user.createMany({ data: users.map((user) => ({ ...user, password })) });
    const restaurants = [
        {
            name: 'Spice Route Delhi',
            country: client_1.Country.INDIA,
            menuItems: [
                { name: 'Paneer Butter Masala', price: 9.99 },
                { name: 'Chicken Biryani', price: 11.5 },
                { name: 'Garlic Naan', price: 2.5 },
                { name: 'Masala Dosa', price: 7.25 },
                { name: 'Mango Lassi', price: 3.99 },
                { name: 'Gulab Jamun', price: 3.5 }
            ]
        },
        {
            name: 'Mumbai Street Bowl',
            country: client_1.Country.INDIA,
            menuItems: [
                { name: 'Vada Pav', price: 4.5 },
                { name: 'Pav Bhaji', price: 6.25 },
                { name: 'Sev Puri', price: 5.2 },
                { name: 'Bombay Sandwich', price: 5.95 },
                { name: 'Falooda', price: 4.9 },
                { name: 'Kulfi', price: 3.2 }
            ]
        },
        {
            name: 'Bangalore Byte Lab',
            country: client_1.Country.INDIA,
            menuItems: [
                { name: 'Ragi Roti', price: 5.1 },
                { name: 'Ghee Roast Dosa', price: 8.75 },
                { name: 'Filter Coffee', price: 2.4 },
                { name: 'Mini Idli Sambar', price: 6.1 },
                { name: 'Mysore Pak', price: 3.8 },
                { name: 'Lemon Rice', price: 5.7 }
            ]
        },
        {
            name: 'Hyderabad Dum House',
            country: client_1.Country.INDIA,
            menuItems: [
                { name: 'Mutton Biryani', price: 13.4 },
                { name: 'Chicken 65', price: 8.2 },
                { name: 'Mirchi Ka Salan', price: 4.6 },
                { name: 'Double Ka Meetha', price: 4.2 },
                { name: 'Haleem Bowl', price: 9.8 },
                { name: 'Rumali Roti', price: 2.1 }
            ]
        },
        {
            name: 'Brooklyn Grill House',
            country: client_1.Country.AMERICA,
            menuItems: [
                { name: 'Classic Cheeseburger', price: 12.99 },
                { name: 'Buffalo Wings', price: 10.75 },
                { name: 'Loaded Fries', price: 6.99 },
                { name: 'Caesar Salad', price: 8.45 },
                { name: 'Iced Tea', price: 2.99 },
                { name: 'Onion Rings', price: 5.6 }
            ]
        },
        {
            name: 'California Fresh Kitchen',
            country: client_1.Country.AMERICA,
            menuItems: [
                { name: 'Avocado Toast', price: 9.5 },
                { name: 'Turkey Club', price: 11.25 },
                { name: 'Quinoa Bowl', price: 10.1 },
                { name: 'Taco Trio', price: 12.0 },
                { name: 'Lemonade', price: 3.25 },
                { name: 'Berry Smoothie', price: 4.9 }
            ]
        },
        {
            name: 'Austin Smoke Yard',
            country: client_1.Country.AMERICA,
            menuItems: [
                { name: 'Smoked Brisket Plate', price: 15.4 },
                { name: 'Pulled Pork Sandwich', price: 11.9 },
                { name: 'Mac and Cheese', price: 6.4 },
                { name: 'Coleslaw Cup', price: 3.6 },
                { name: 'Cornbread', price: 3.2 },
                { name: 'Sweet Tea', price: 2.7 }
            ]
        },
        {
            name: 'Seattle Green Fork',
            country: client_1.Country.AMERICA,
            menuItems: [
                { name: 'Salmon Rice Bowl', price: 13.8 },
                { name: 'Mushroom Soup', price: 6.2 },
                { name: 'Kale Crunch Salad', price: 8.6 },
                { name: 'Turkey Chili', price: 9.1 },
                { name: 'Apple Pie Slice', price: 4.5 },
                { name: 'Cold Brew', price: 3.4 }
            ]
        }
    ];
    for (const restaurant of restaurants) {
        await prisma.restaurant.create({
            data: {
                name: restaurant.name,
                country: restaurant.country,
                menuItems: {
                    create: restaurant.menuItems
                }
            }
        });
    }
    const allMenuItems = await prisma.menuItem.findMany({ include: { restaurant: true } });
    const findMenuItem = (name, country) => {
        const item = allMenuItems.find((entry) => entry.name === name && entry.restaurant.country === country);
        if (!item)
            throw new Error(`Seed item missing: ${name} ${country}`);
        return item;
    };
    const admin = await prisma.user.findUniqueOrThrow({ where: { email: 'nick.fury@slooze.xyz' } });
    const managerIndia = await prisma.user.findUniqueOrThrow({ where: { email: 'captain.marvel@slooze.xyz' } });
    const managerAmerica = await prisma.user.findUniqueOrThrow({ where: { email: 'captain.america@slooze.xyz' } });
    const seedOrders = [
        {
            userId: managerIndia.id,
            country: client_1.Country.INDIA,
            status: client_1.OrderStatus.CREATED,
            items: [
                { menuItem: findMenuItem('Chicken Biryani', client_1.Country.INDIA), quantity: 1 },
                { menuItem: findMenuItem('Garlic Naan', client_1.Country.INDIA), quantity: 2 }
            ]
        },
        {
            userId: admin.id,
            country: client_1.Country.INDIA,
            status: client_1.OrderStatus.PAID,
            items: [
                { menuItem: findMenuItem('Mutton Biryani', client_1.Country.INDIA), quantity: 1 },
                { menuItem: findMenuItem('Rumali Roti', client_1.Country.INDIA), quantity: 2 }
            ]
        },
        {
            userId: managerAmerica.id,
            country: client_1.Country.AMERICA,
            status: client_1.OrderStatus.CREATED,
            items: [
                { menuItem: findMenuItem('Classic Cheeseburger', client_1.Country.AMERICA), quantity: 1 },
                { menuItem: findMenuItem('Loaded Fries', client_1.Country.AMERICA), quantity: 1 }
            ]
        },
        {
            userId: admin.id,
            country: client_1.Country.AMERICA,
            status: client_1.OrderStatus.CANCELLED,
            items: [
                { menuItem: findMenuItem('Smoked Brisket Plate', client_1.Country.AMERICA), quantity: 1 },
                { menuItem: findMenuItem('Cornbread', client_1.Country.AMERICA), quantity: 1 }
            ]
        }
    ];
    for (const order of seedOrders) {
        const totalAmount = order.items.reduce((sum, item) => sum + Number(item.menuItem.price) * item.quantity, 0);
        await prisma.order.create({
            data: {
                userId: order.userId,
                country: order.country,
                status: order.status,
                totalAmount,
                orderItems: {
                    create: order.items.map((item) => ({ menuItemId: item.menuItem.id, quantity: item.quantity }))
                }
            }
        });
    }
    await prisma.paymentMethod.createMany({
        data: [
            { userId: admin.id, type: 'VISA', last4: '1111', expiry: '12/28' },
            { userId: admin.id, type: 'AMEX', last4: '0005', expiry: '08/27' },
            { userId: admin.id, type: 'MASTERCARD', last4: '4444', expiry: '03/29' }
        ]
    });
    console.log(`Seed complete: ${users.length} users, ${restaurants.length} restaurants, ${allMenuItems.length} menu items`);
}
main()
    .catch((error) => {
    console.error(error);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map