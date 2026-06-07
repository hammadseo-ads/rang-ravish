import * as schema from "./schema";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import postgres from "postgres";
import { drizzle as drizzlePg } from "drizzle-orm/postgres-js";
import type { NeonHttpDatabase } from "drizzle-orm/neon-http";

/**
 * Driver is chosen by the connection URL:
 *  • Neon host (…neon.tech) → neon-http driver (serverless / Vercel).
 *  • Anything else (local Postgres / Docker) → postgres-js pooled driver.
 *
 * Initialization is LAZY (on first query) so `next build` never needs the
 * database secret — the page-data collection step imports this module but does
 * not run any query. The instance is cached on globalThis so Next.js dev
 * hot-reload reuses one connection.
 */

type DB = NeonHttpDatabase<typeof schema>;

const globalForDb = globalThis as unknown as {
  __rrDb?: DB;
  __rrSql?: ReturnType<typeof postgres>;
};

function init(): DB {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.POSTGRES_URL_NON_POOLING;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env.local (see .env.example), " +
        "or set it in your Vercel project settings.",
    );
  }
  if (/neon\.tech/i.test(url)) {
    return drizzleNeon(neon(url), { schema });
  }
  const sql = globalForDb.__rrSql ?? postgres(url, { max: 10 });
  globalForDb.__rrSql = sql;
  return drizzlePg(sql, { schema }) as unknown as DB;
}

function getDb(): DB {
  return (globalForDb.__rrDb ??= init());
}

/**
 * Lazy proxy: the real connection is created on first property access (a query
 * at request time), never at module import (build time).
 */
export const db: DB = new Proxy({} as DB, {
  get(_target, prop) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const real = getDb() as any;
    const value = real[prop];
    return typeof value === "function" ? value.bind(real) : value;
  },
});
