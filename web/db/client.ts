import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

// Use an in-memory database during build
const building = process.env.NEXT_PHASE === "phase-production-build";

// Keep one database connection
const store = globalThis as unknown as { pglite?: PGlite };

export const client = store.pglite ?? new PGlite(
  building ? undefined : "./data/pgdata"
);

store.pglite = client;

export const db = drizzle(client, { schema });