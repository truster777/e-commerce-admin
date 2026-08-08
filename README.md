# Node - E-commerce Platform with Custom Admin Panel

**Live demo:** https://e-commerce-admin-xi-livid.vercel.app

A full-featured electronics store with its own admin panel - catalog, cart, checkout, authentication, and an admin dashboard for managing products, categories, and orders.

## Tech Stack

- **Next.js 16** (App Router, TypeScript, Server Components)
- **Tailwind CSS v4** - styling
- **Prisma ORM** + **PostgreSQL** (Neon) - database
- **Auth.js (NextAuth v5)** - authentication, role-based access
- **bcryptjs** - password hashing

## Features

**Storefront:**
- Product catalog with category filtering
- Product page, cart (persisted in localStorage)
- Checkout with real-time stock validation (transactional)
- Order history for logged-in users

**Admin panel** (`/admin`, restricted to `ADMIN` role):
- Dashboard with key metrics
- Full CRUD for products and categories
- Order status management
- Server-side authorization on every API route - not just hidden UI elements

## Architecture Notes

- Server Components handle data fetching directly, no unnecessary client-side API calls
- Client Components are used only where interactivity is required (cart, forms)
- Middleware protects `/admin` routes at the request level
- Prices and stock are always re-validated on the server - client-submitted data is never trusted for anything that affects money or inventory

## Running Locally

```bash
git clone https://github.com/truster777/e-commerce-admin.git
cd e-commerce-admin
npm install

# create a .env file with:
# DATABASE_URL="postgresql://..."
# AUTH_SECRET="..." (generate with: npx auth secret)

npx prisma generate
npx prisma migrate dev
npx prisma db seed

npm run dev
```

## Screenshots

_(coming soon)_
