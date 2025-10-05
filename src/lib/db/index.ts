import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Disable prefetch as it's not supported for "Transaction" pool mode
export const client = postgres(import.meta.env.DATABASE_URL!);
export const db = drizzle(client, { schema });