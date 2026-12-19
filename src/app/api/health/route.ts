import { getDb } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await getDb().execute(sql`select 1`);
    return Response.json({ ok: true }, { headers: { "X-Robots-Tag": "noindex" } });
  } catch {
    return Response.json({ ok: false }, { status: 500, headers: { "X-Robots-Tag": "noindex" } });
  }
}
