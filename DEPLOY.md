# Deploying Rang Ravish to Vercel

The app auto-selects its database driver from `DATABASE_URL`:
- a **Neon** URL (`…neon.tech`) → Neon serverless driver (production)
- anything else → standard Postgres driver (local Docker dev)

So production just needs the right environment variables.

## 1. Create the cloud resources
1. **Neon Postgres** — sign up at https://neon.tech, create a project, and copy
   the **pooled connection string** (Connection Details → "Pooled connection").
2. **Vercel Blob** — in your Vercel project: **Storage → Create → Blob**. After
   creating it, copy the **`BLOB_READ_WRITE_TOKEN`** (Storage → your store → `.env`).
   > Required for admin image uploads — Vercel's filesystem is read-only, so the
   > local `public/uploads` fallback does NOT work in production.

## 2. Import the repo into Vercel
1. https://vercel.com → **Add New… → Project** → import `hammadseo-ads/rang-ravish`.
2. Framework preset: **Next.js** (auto-detected). Leave build settings default.

## 3. Set Environment Variables (Project → Settings → Environment Variables)
| Key | Value |
| --- | --- |
| `DATABASE_URL` | your Neon **pooled** connection string |
| `BLOB_READ_WRITE_TOKEN` | from your Vercel Blob store |
| `AUTH_SECRET` | a long random string — generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `ADMIN_EMAIL` | your admin login email |
| `ADMIN_PASSWORD` | your admin login password |

Add them for **Production** (and Preview if you want preview deploys to work).

## 4. Create the database tables + seed (run once, locally)
Point your local machine at Neon and run the migration + seed:

```bash
# put the Neon URL in .env.local temporarily (or prefix the commands)
DATABASE_URL="postgresql://...neon.tech/...?sslmode=require" npm run db:migrate
DATABASE_URL="postgresql://...neon.tech/...?sslmode=require" ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=YourPass123! npm run db:seed
```
This creates all tables, your admin user, default nav/footer/banners/settings, and
sample products. (Vercel's build does NOT run migrations.)

## 5. Deploy
Click **Deploy** in Vercel. When it finishes:
- Store: `https://<your-project>.vercel.app`
- Admin: `https://<your-project>.vercel.app/admin/login`

## 6. After deploy
- Log into the admin panel and replace the sample products with real ones
  (upload real product photos — these go to Vercel Blob).
- Update **Settings** (WhatsApp number, phone, shipping fee, etc.).
- Add a custom domain in Vercel → Settings → Domains when ready.

## Updating the site later
Just `git push` to `main` — Vercel auto-deploys. Schema changes: edit
`lib/schema.ts`, run `npm run db:generate`, commit the new file in `drizzle/`, and
run `npm run db:migrate` against Neon.
