#!/usr/bin/env node
// Run: node scripts/migrate.js
// Creates the leads table if it doesn't exist.

require("dotenv").config({ path: ".env.local" });
const { neon } = require("@neondatabase/serverless");

async function main() {
  const sql = neon(process.env.DATABASE_URL);
  console.log("Running migration...");
  await sql`
    CREATE TABLE IF NOT EXISTS leads (
      id            SERIAL PRIMARY KEY,
      name          TEXT NOT NULL,
      phone         TEXT NOT NULL,
      email         TEXT,
      address       TEXT,
      city          TEXT,
      bill          INTEGER,
      property      TEXT,
      roof          TEXT,
      system_kw     NUMERIC(6,2),
      net_cost_low  INTEGER,
      net_cost_high INTEGER,
      created_at    TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  console.log("✅ leads table ready.");
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });
