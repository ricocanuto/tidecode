import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __tidecodePool?: Pool;
  __tidecodeDb?: NodePgDatabase;
};

// Conexão criada só no primeiro uso, para o build funcionar sem DATABASE_URL.
export function getDb(): NodePgDatabase {
  if (globalForDb.__tidecodeDb) return globalForDb.__tidecodeDb;

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }

  const pool = globalForDb.__tidecodePool ?? new Pool({ connectionString: databaseUrl, max: 5 });
  globalForDb.__tidecodePool = pool;
  globalForDb.__tidecodeDb = drizzle(pool);
  return globalForDb.__tidecodeDb;
}
