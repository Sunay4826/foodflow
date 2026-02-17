# Slooze Take-Home Challenge: Full-Stack Role-Based Food Ordering App

This repository implements the challenge using the required stack:

- Backend: NestJS + GraphQL + Prisma + PostgreSQL
- Frontend: Next.js 14 + TypeScript + Tailwind CSS + Apollo Client + Zustand
- Auth: JWT with RBAC and country-based relational restriction (ReBAC-style policy)

## Challenge Coverage

Role permissions implemented:

| Feature | Admin | Manager | Member |
|---|---|---|---|
| View restaurants & menu items | ✅ | ✅ | ✅ |
| Create order | ✅ | ✅ | ✅ |
| Checkout & pay | ✅ | ✅ | ❌ |
| Cancel order | ✅ | ✅ | ❌ |
| Add / Modify payment methods | ✅ | ❌ | ❌ |

Country restriction implemented:
- Users belong to `INDIA` or `AMERICA`.
- `ADMIN` can access data org-wide (both countries).
- `MANAGER` and `MEMBER` are restricted to their assigned country.
- Managers/members can only create, view, and act on orders in their own country.

## Architecture

### Backend (`/Users/sunayrevad/Desktop/eat/backend`)

- GraphQL endpoint: `http://localhost:4000/graphql`
- Code-first GraphQL with Nest resolvers.
- Prisma for persistence and relational constraints.
- JWT payload includes: `userId`, `role`, `country`.

Auth and authorization:
- `GqlAuthGuard` validates JWT and injects user into GraphQL context.
- `@Roles(...)` + `RolesGuard` enforce RBAC.
- Country checks are enforced in service-level query filters and validation logic.

### Frontend (`/Users/sunayrevad/Desktop/eat/frontend`)

- Apollo Client sends JWT in `Authorization: Bearer <token>`.
- Zustand manages cart state.
- UI hides role-restricted actions (checkout/cancel/payments for `MEMBER`, payments for non-admin).

## Folder Structure

```text
backend/
  prisma/
    schema.prisma
    seed.ts
  src/
    app.module.ts
    main.ts
    auth/
    restaurants/
    orders/
    payments/
    prisma/
    common/

frontend/
  app/
    login/
    register/
    dashboard/
    restaurants/
    orders/
    payments/
  components/
  lib/
  store/
```

## Prisma Models

Defined in `/Users/sunayrevad/Desktop/eat/backend/prisma/schema.prisma`:
- `User`
- `Restaurant`
- `MenuItem`
- `Order`
- `OrderItem`
- `PaymentMethod`

Enums:
- `Role`: `ADMIN`, `MANAGER`, `MEMBER`
- `Country`: `INDIA`, `AMERICA`
- `OrderStatus`: `CREATED`, `PAID`, `CANCELLED`

## GraphQL Operations

### Auth
- `register(input: RegisterInput!): AuthPayload!`
- `login(input: LoginInput!): AuthPayload!`

### Restaurants
- `restaurants: [RestaurantType!]!`

### Orders
- `myOrders: [OrderType!]!`
- `createOrder(input: CreateOrderInput!): OrderType!`
- `checkoutOrder(orderId: String!): OrderType!` (Admin/Manager)
- `cancelOrder(orderId: String!): OrderType!` (Admin/Manager)

### Payments
- `myPaymentMethods: [PaymentMethodType!]!` (Admin)
- `addPaymentMethod(input: AddPaymentMethodInput!): PaymentMethodType!` (Admin)
- `updatePaymentMethod(input: UpdatePaymentMethodInput!): PaymentMethodType!` (Admin)

## Seed Data

`/Users/sunayrevad/Desktop/eat/backend/prisma/seed.ts` creates:
- Users (as per challenge statement):
  - `nick.fury@slooze.xyz` (ADMIN)
  - `captain.marvel@slooze.xyz` (MANAGER-INDIA)
  - `captain.america@slooze.xyz` (MANAGER-AMERICA)
  - `thanos@slooze.xyz` (MEMBER-INDIA)
  - `thor@slooze.xyz` (MEMBER-INDIA)
  - `travis@slooze.xyz` (MEMBER-AMERICA)
- 4 India restaurants and 4 America restaurants
- 6 menu items per restaurant
- Sample orders in `CREATED`, `PAID`, and `CANCELLED` states
- Sample admin payment methods
- Password for all seeded users: `Password@123`

## Local Setup

### 1) Backend

```bash
cd /Users/sunayrevad/Desktop/eat/backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
npm run start:dev
```

### 2) Frontend

```bash
cd /Users/sunayrevad/Desktop/eat/frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Open frontend at `http://localhost:3000`.

## Docker (Optional)

```bash
cd /Users/sunayrevad/Desktop/eat
docker compose up --build
```

After containers are up:

```bash
docker compose exec backend npx prisma migrate dev
docker compose exec backend npm run seed
```

## Deployment

### Backend
- Deploy Nest app and PostgreSQL.
- Set `DATABASE_URL`, `JWT_SECRET`, `PORT`.

### Frontend
- Set `NEXT_PUBLIC_GRAPHQL_URL` to deployed backend GraphQL endpoint.
- Deploy on Vercel/Netlify.

## Notes for Submission

You can push this code to GitHub and share:
- repository URL
- local run instructions (above)
- optional live deployment URL

For challenge submission: `careers@slooze.xyz`.
