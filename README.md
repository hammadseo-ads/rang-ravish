# Rang Ravish 🌸

A simple, polished **handmade-jewelry store** with a built-in admin panel.

- **Storefront:** home with banners, collections, product pages, cart, and a
  **Cash-on-Delivery** checkout.
- **Admin panel** (`/admin`): manage products (images, variants, price),
  collections, orders (approve → ship → deliver), homepage banners, navigation,
  footer and site settings.
- **Stack:** Next.js 15 (App Router) · Tailwind CSS v4 · Neon Postgres · Drizzle
  ORM · Vercel Blob (images) · cookie-session auth (bcrypt + jose).

---

## ⚡ Test on your PC (local Postgres via Docker)

Local dev uses a real **Postgres in Docker** (rock-solid, same engine as
production). The driver is chosen automatically by `DATABASE_URL`
(Neon in production, local Postgres in dev).

```bash
# 1. Start a Postgres container (once)
docker run -d --name rangravish-pg --restart unless-stopped \
  -e POSTGRES_USER=rangravish -e POSTGRES_PASSWORD=rangravish -e POSTGRES_DB=rangravish \
  -p 5544:5432 postgres:16-alpine

# 2. Install deps + create .env.local (already set to the container above)
npm install

# 3. Create tables + seed sample data (once)
npm run db:migrate
npm run db:seed

# 4. Start the app
npm run dev            # or: npx next dev -p 3002
```

Then open:
- **Store:** http://localhost:3000 (or :3002)
- **Admin:** http://localhost:3000/admin/login
  → email **admin@rangravish.com** · password **ChangeThisPassword123!**

`.env.local` already points at the Docker container. Image uploads work without a
Blob token locally (they save to `public/uploads`). To reset the data:
`docker exec rangravish-pg psql -U rangravish -d rangravish -c "drop schema public cascade; create schema public;"` then re-run `db:migrate` + `db:seed`.

> When you deploy, set `DATABASE_URL` to your **Neon** connection string — the
> same code switches to the Neon serverless driver automatically.

---

## 1. Prerequisites

- Node.js 18.18+ (you have v24 ✓)
- A free **[Neon](https://neon.tech)** Postgres database
- A **Vercel** account (for deployment + Blob image storage)

## 2. Local setup

```bash
# 1. Install dependencies
npm install

# 2. Create your env file
cp .env.example .env.local
#   then fill in DATABASE_URL, BLOB_READ_WRITE_TOKEN, AUTH_SECRET,
#   ADMIN_EMAIL, ADMIN_PASSWORD  (see .env.example for how to get each)

# 3. Create the database tables
npm run db:push

# 4. Seed admin user + sample data
npm run db:seed

# 5. Start the dev server
npm run dev
```

Open **http://localhost:3000** for the store and
**http://localhost:3000/admin/login** for the admin panel
(log in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set).

### Getting each environment variable
| Variable | Where to get it |
| --- | --- |
| `DATABASE_URL` | Neon → your project → *Connection Details* → **pooled** connection string |
| `BLOB_READ_WRITE_TOKEN` | Vercel → Storage → create a **Blob** store → copy token (or `vercel env pull`) |
| `AUTH_SECRET` | run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | choose your own; used once by the seed to create the admin login |

> 💡 Image uploads need a real `BLOB_READ_WRITE_TOKEN`. Everything else works
> without it; you'll just see labelled image placeholders (see `IMAGES.md`).

## 3. Deploy to Vercel

1. Push this folder to a Git repo (GitHub/GitLab) and **Import** it in Vercel.
2. In the Vercel project → **Storage**, create:
   - a **Postgres** store via the **Neon** integration (sets `DATABASE_URL`), and
   - a **Blob** store (sets `BLOB_READ_WRITE_TOKEN`).
3. In **Settings → Environment Variables**, add `AUTH_SECRET`, `ADMIN_EMAIL`,
   `ADMIN_PASSWORD` (and `DATABASE_URL` / `BLOB_READ_WRITE_TOKEN` if not auto-added).
4. **Deploy.** After the first deploy, create the tables + seed once by running
   locally against the production DB:
   ```bash
   # with the production DATABASE_URL in .env.local:
   npm run db:push && npm run db:seed
   ```
   (Or run the same commands from the Neon SQL console / your machine.)

That's it — the app is fully serverless and Vercel-ready.

## 4. Day-to-day admin

| Task | Where |
| --- | --- |
| Add / edit products, images, variants, price | Admin → **Products** |
| Group products | Admin → **Collections** |
| See & fulfil orders (approve → ship → deliver) | Admin → **Orders** |
| Homepage hero & promo images | Admin → **Banners** |
| Top menu links | Admin → **Navigation** |
| Footer columns & links | Admin → **Footer** |
| WhatsApp, phone, shipping fee, texts | Admin → **Settings** |

## 5. Useful scripts

```bash
npm run dev         # local dev
npm run build       # production build
npm run db:push     # apply schema to the database
npm run db:generate # generate SQL migration files
npm run db:seed     # seed admin + sample data
npm run db:studio   # browse the database in Drizzle Studio
```

## 6. Project structure

```
app/(store)/      storefront pages (home, collections, product, cart, checkout, order)
app/admin/        admin panel (login + (panel) routes) and server actions
components/store/  storefront UI         components/admin/  admin UI
lib/              db, schema, auth/session, settings, cart, blob, formatting
scripts/seed.ts   seed data
middleware.ts     protects /admin routes
IMAGES.md         every image slot the design uses (sizes + where to set them)
```

---

Made with 🌸 for Rang Ravish.
