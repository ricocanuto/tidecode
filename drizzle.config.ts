import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Para criar/alterar tabelas use a conexão direta do Neon (sem pooler), se existir.
const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (!url || /@host[:/]/.test(url)) {
  throw new Error(
    "Defina DATABASE_URL (ou DATABASE_URL_UNPOOLED) no arquivo .env com a URL real do Neon antes de rodar o drizzle-kit.",
  );
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url },
});
