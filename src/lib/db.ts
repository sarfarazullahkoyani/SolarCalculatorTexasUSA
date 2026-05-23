import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set");
}

export const sql = neon(process.env.DATABASE_URL);

export async function createLeadsTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS leads (
      id          SERIAL PRIMARY KEY,
      name        TEXT NOT NULL,
      phone       TEXT NOT NULL,
      email       TEXT,
      address     TEXT,
      city        TEXT,
      bill        INTEGER,
      property    TEXT,
      roof        TEXT,
      system_kw   NUMERIC(6,2),
      net_cost_low  INTEGER,
      net_cost_high INTEGER,
      created_at  TIMESTAMPTZ DEFAULT NOW()
    )
  `;
}
