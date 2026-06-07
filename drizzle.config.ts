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
    url: process.env.DATABASE_URL!,
  },
  verbose: true,
  strict: true,
});
