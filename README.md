# Stride Marketplace

Stride is a multi-seller footwear marketplace built on Mercur for Assignment 8. Shoppers can browse one catalog from independent sellers, shopkeepers can manage their own listings and orders, and administrators can manage the marketplace.

| Portal | What you can do | Live link |
| --- | --- | --- |
| Customer | Browse sneakers, boots, sandals, and accessories. Create an account and manage orders and addresses. | [Storefront](https://stride-marketplace.vercel.app/de) · [Sign in](https://stride-marketplace.vercel.app/de/login) |
| Shopkeeper | Register a shop and manage its catalog, inventory, and orders. | [Sign in](https://stride-shopkeeper.vercel.app/login) · [Register a shop](https://stride-shopkeeper.vercel.app/register) |
| Admin | Manage sellers, products, and orders across the marketplace. An administrator account is required. | [Admin dashboard](https://stride-admin-two.vercel.app/login) |

## Storefront preview

![Live Stride storefront with the Sign in menu open and Customer, Shopkeeper, and Admin options visible](docs/screenshots/stride-storefront.jpg)

## Problem and audience

Independent footwear sellers need a place to list products and manage orders without operating separate storefronts. Shoppers need an easy way to discover products across those sellers. Stride brings the catalog together and gives each seller a separate dashboard.

A proposed business model for Stride is a commission on completed orders, with optional paid seller tools if the marketplace grows. The live demo uses a seeded catalog and has no live payment collection or seller payouts.

## Startup research and open-source foundation

Mercur targets teams building multi-vendor marketplaces. Its platform combines a storefront, seller tools, and operator controls on top of Medusa. The public GitHub repository provides the marketplace engine and dashboard code. Mercur also lists commercial services for businesses building marketplaces. [Mercur website](https://mercurjs.com/) · [Mercur repository](https://github.com/mercurjs/mercur)

Mercur published v2.5.0 on **9 December 2026**. This is a verified software release date. A qualifying launch or funding announcement within the assignment’s six-month window still needs a source. [Release announcement](https://github.com/mercurjs/mercur/releases/tag/v2.5.0)

Stride customizes the storefront branding, homepage copy, colors, logos, and navigation. Its **Sign in** menu links to all three role-specific entry points. Mercur supplies the underlying catalog, authentication, seller management, and order workflows. The upstream MIT license and copyright notice are preserved. [MIT license](LICENSE)

## Technology stack

| Component | Technology | Source |
| --- | --- | --- |
| Storefront | Next.js, React, TypeScript, Tailwind CSS | [apps/storefront](apps/storefront) |
| Dashboards | React, Vite, Mercur Dashboard SDK | [apps/admin-test](apps/admin-test) · [apps/vendor](apps/vendor) |
| Marketplace API | Node.js, Medusa, Mercur | [apps/api](apps/api) · [packages/core](packages/core) |
| Data and deployment | PostgreSQL on Railway. Vercel hosts the storefront and both dashboards. | [API health](https://stride-api-production-2d9a7a53.up.railway.app/health) |

The storefront calls the marketplace API with a publishable key tied to its sales channel. After sign-in, the API checks the authenticated role and limits shopkeepers to their own shop’s data. Admin access is provisioned separately.

## Run locally

Install **Node.js 22.22 or later**, **Bun**, **PostgreSQL**, and **Redis**. Start PostgreSQL and Redis, and create an empty PostgreSQL database named `stride`.

```bash
git clone https://github.com/Stackforge-07/Stride.git
cd Stride
bun install
cp apps/storefront/.env.template apps/storefront/.env.local
```

Create `apps/api/.env` with the following development settings. Replace the database credentials and the two secret values with your own.

```dotenv
DATABASE_URL=postgresql://postgres:local-password@localhost:5432/stride
REDIS_URL=redis://localhost:6379
STORE_CORS=http://localhost:3000
ADMIN_CORS=http://localhost:7001
VENDOR_CORS=http://localhost:7002
AUTH_CORS=http://localhost:3000,http://localhost:7001,http://localhost:7002
JWT_SECRET=replace-with-a-random-value
COOKIE_SECRET=replace-with-a-different-random-value
```

Build the marketplace workspace dependencies, migrate the empty database, seed the demo catalog, and create a local admin account.

```bash
bunx turbo run build --filter='@acme/api^...'
cd apps/api
bun run medusa db:migrate
bun run seed
bun run medusa user -e admin@example.com -p '<your-local-password>'
```

From the repository root, start the API and dashboards. The dashboard configs accept `VITE_MERCUR_BACKEND_URL` for an API on a different port or host.

```bash
VITE_MERCUR_BACKEND_URL=http://localhost:9000 bun run dev \
  --filter=@acme/api --filter=@acme/admin --filter=@acme/vendor
```

Open the local admin dashboard at `http://localhost:7001/login`. Copy the seeded **Webshop** publishable key from the dashboard’s API key settings into `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` in `apps/storefront/.env.local`. Keep production secrets out of Git.

In a second terminal, start the storefront.

```bash
cd apps/storefront
bun run dev
```

| Service | Local address |
| --- | --- |
| Storefront | `http://localhost:3000/de` |
| Admin dashboard | `http://localhost:7001/login` |
| Shopkeeper dashboard | `http://localhost:7002/login` |
| API health | `http://localhost:9000/health` |

## AI and future work

The deployed app has no runtime AI feature yet. A planned **AI footwear finder** would turn plain-language needs such as “waterproof walking shoes under €100” into structured filters. The marketplace API would retrieve current listings using those filters, and the storefront would display matches with prices and availability drawn from the catalog.

Other next steps include configuring Stripe in test mode, setting up durable storage for seller uploads, connecting a personal developer domain, and recording the YouTube walkthrough.

## Upstream documentation

See Mercur’s guides for working with marketplace modules, dashboard extensions, and seller workflows. [Mercur documentation](https://docs.mercurjs.com) · [Repository architecture](docs/ARCHITECTURE.md)
