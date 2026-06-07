import { defineConfig } from "drizzle-kit";
import { config } from "dotenv";

// Load env from .env.local (dev) falling back to .env
config({ path: ".env.local" });
config({ path: ".env" });

export default defineConfig({
  schema: "./lib/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: (process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.DATABASE_URL_UNPOOLED ||
      process.env.POSTGRES_URL_NON_POOLING)!,
  },
  verbose: true,
  strict: true,
});
