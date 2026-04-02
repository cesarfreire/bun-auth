import { env } from "@/env";
import { drizzle } from "drizzle-orm/node-postgres";
import { schema } from "./schema";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: env.DATABASE_URL,
});

export const db = drizzle(pool, {
  schema,
  casing: "snake_case",
});
