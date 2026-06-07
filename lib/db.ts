import * as schema from "./schema";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import postgres from "postgres";
import { drizzle as drizzlePg } from "drizzle-orm/postgres-js";
import type { NeonHttpDatabase } from "drizzle-orm/neon-http";

/**
 * Driver is chosen by DATABASE_URL:
 *  • Neon host (…neon.tech) → neon-http driver (serverless / Vercel).
 *  • Anything else (local Postgres / Docker) → postgres-js pooled driver.
 *
 * A real Postgres (local Docker for dev, Neon for prod) handles concurrent web
 * requests reliably. The connection is cached on globalThis so Next.js dev
 * hot-reload reuses one pool instead of opening a new one on every reload.
 */

type DB = NeonHttpDatabase<typeof schema>;

// Accept whatever the Vercel Neon/Postgres integration injects.
const url =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.DATABASE_URL_UNPOOLED ||
  process.env.POSTGRES_URL_NON_POOLING;
if (!url) {
  throw new Error(
    "DATABASE_URL is not set. Add it to .env.local (see .env.example).",
  );
}

const isNeon = /neon\.tech/i.test(url);

const globalForDb = globalThis as unknown as {
  __rrDb?: DB;
  __rrSql?: ReturnType<typeof postgres>;
};

function build(): DB {
  if (isNeon) {
    return drizzleNeon(neon(url!), { schema });
  }
  const sql = globalForDb.__rrSql ?? postgres(url!, { max: 10 });
  globalForDb.__rrSql = sql;
  return drizzlePg(sql, { schema }) as unknown as DB;
}

export const db: DB = globalForDb.__rrDb ?? build();
globalForDb.__rrDb = db;
