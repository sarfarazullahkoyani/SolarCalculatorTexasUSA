import { NextRequest, NextResponse } from "next/server";
import { sql, createLeadsTable } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, address, city, bill, property, roof, systemKw, netCostLow, netCostHigh } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and phone are required" }, { status: 400 });
    }

    // Ensure table exists (idempotent)
    await createLeadsTable();

    await sql`
      INSERT INTO leads (name, phone, email, address, city, bill, property, roof, system_kw, net_cost_low, net_cost_high)
      VALUES (${name}, ${phone}, ${email ?? null}, ${address ?? null}, ${city ?? null},
              ${bill ?? null}, ${property ?? null}, ${roof ?? null},
              ${systemKw ?? null}, ${netCostLow ?? null}, ${netCostHigh ?? null})
    `;

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Lead save error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Admin: list all leads (protect with a secret header in production)
export async function GET(req: NextRequest) {
  const secret = req.headers.get("x-admin-secret");
  if (secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await createLeadsTable();
  const rows = await sql`SELECT * FROM leads ORDER BY created_at DESC LIMIT 500`;
  return NextResponse.json({ leads: rows });
}
