import path from "path";
import dotenv from "dotenv";
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const localDatabaseUrl =
  "postgresql://f4w:f4w_dev_password@localhost:5432/f4w_dev";
const connectionString =
  process.env.DATABASE_URL ??
  (process.env.NODE_ENV === "production" ? undefined : localDatabaseUrl);

if (!connectionString) {
  throw new Error("DATABASE_URL is required when NODE_ENV=production");
}

const adapter = new PrismaPg({
  connectionString,
});

export const prisma = new PrismaClient({ adapter });
