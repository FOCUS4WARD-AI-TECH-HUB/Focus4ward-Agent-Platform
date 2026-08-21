import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

config({
  path: fileURLToPath(new URL("../../../.env", import.meta.url)),
  quiet: true,
});

const localDatabaseUrl =
  "postgresql://f4w:f4w_dev_password@127.0.0.1:5433/f4w_dev";
const databaseUrl =
  process.env.DATABASE_URL ??
  (process.env.NODE_ENV === "production" ? undefined : localDatabaseUrl);

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required when NODE_ENV=production");
}

const client = new pg.Client({ connectionString: databaseUrl });

try {
  await client.connect();
  await migrate(drizzle(client), {
    migrationsFolder: fileURLToPath(new URL("../migrations", import.meta.url)),
  });
  console.log("Database migrations applied successfully.");
} finally {
  await client.end();
}
