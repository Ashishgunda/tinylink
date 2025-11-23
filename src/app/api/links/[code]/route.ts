import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET(_req: Request, context: any) {
  try {
    const params = await context.params;
    const rows = await query(
      `SELECT code, url, clicks, last_clicked 
     FROM links 
     WHERE code = $1`,
      [params.code]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (err) {
    console.error("/api/links/[code] error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
