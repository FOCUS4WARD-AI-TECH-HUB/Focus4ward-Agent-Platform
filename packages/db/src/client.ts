import { resolve } from "node:path";
import { config } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

config({ path: resolve(__dirname, "../../../.env"), quiet: true });

const localDatabaseUrl =
  "postgresql://f4w:f4w_dev_password@127.0.0.1:5433/f4w_dev";

const databaseUrl =
  process.env.DATABASE_URL ??
  (process.env.NODE_ENV === "production" ? undefined : localDatabaseUrl);

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required when NODE_ENV=production");
}

const configuredPoolSize = Number.parseInt(
  process.env.DATABASE_POOL_MAX ?? "10",
  10,
);

if (!Number.isSafeInteger(configuredPoolSize) || configuredPoolSize < 1) {
  throw new Error("DATABASE_POOL_MAX must be a positive integer");
}

interface DatabaseOptions {
  connectionString?: string;
  max?: number;
  applicationName?: string;
}

export function createDatabase(options: DatabaseOptions = {}) {
  const pool = new Pool({
    connectionString: options.connectionString ?? databaseUrl,
    max: options.max ?? configuredPoolSize,
    application_name:
      options.applicationName ??
      process.env.OTEL_SERVICE_NAME ??
      "f4w-unknown-service",
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

  // node-postgres emits "error" on the pool whenever an idle client's
  // connection is severed (network blip, DB restart, an idle-connection
  // reaper on a real deployment). With no listener, Node treats it as an
  // unhandled EventEmitter "error" event and crashes the whole process —
  // the pool itself already discards the bad client and opens a new one
  // on the next query, so logging here is all that's needed.
  pool.on("error", (error) => {
    console.error(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        event: "database.pool.idle_client_error",
        message: error.message,
      }),
    );
  });

  return { pool, db: drizzle({ client: pool, schema }) };
}

const defaultDatabase = createDatabase();
export const pool = defaultDatabase.pool;
export const db = defaultDatabase.db;
export type Database = typeof db;

export async function closeDatabase(): Promise<void> {
  await pool.end();
}
