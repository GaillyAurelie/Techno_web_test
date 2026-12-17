import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";

const MAX_RETRIES = 10;
const RETRY_DELAY_MS = 3000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runMigrations() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is required to run migrations");
  }

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const db = drizzle(connectionString);

      await migrate(db, {
        migrationsFolder: "./drizzle",
      });

      console.log("[migrate] Drizzle migrations applied successfully.");
      return;
    } catch (err) {
      console.warn(`[migrate] Attempt ${attempt}/${MAX_RETRIES} failed:`, err);

      if (attempt === MAX_RETRIES) {
        throw err;
      }

      await sleep(RETRY_DELAY_MS);
    }
  }
}

runMigrations().catch((err) => {
  console.error("[migrate] Fatal migration error:", err);
  process.exit(1);
});