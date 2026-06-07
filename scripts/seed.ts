/**
 * Seeds the database pointed to by DATABASE_URL (local Postgres or Neon).
 * Run with: npm run db:seed   (after `npm run db:push` has created the tables)
 */
import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });

async function main() {
  const { db } = await import("../lib/db");
  const { seed } = await import("./seed-core");
  await seed(db);
  process.exit(0);
}

main().catch((e) => {
  console.error("❌ Seed failed:", e);
  process.exit(1);
});
