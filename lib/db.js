import { neon } from "@neondatabase/serverless";

// Conexão com o NeonDB (PostgreSQL) via HTTP.
// A connection string fica no .env.local (nunca no código).
export function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL não definida. Crie o arquivo .env.local com a connection string do Neon."
    );
  }
  return neon(process.env.DATABASE_URL);
}
