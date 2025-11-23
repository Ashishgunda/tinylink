import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET(req: Request, context: any) {
  try {
    const params = await context.params;
    const code = String(params.code).trim();

    const rows = await query<{ url: string }>(
      "SELECT url FROM links WHERE code = $1",
      [code]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const url = rows[0].url;

    await query(
      `UPDATE links
       SET clicks = clicks + 1,
           last_clicked = NOW()
       WHERE code = $1`,
      [code]
    );

    return NextResponse.redirect(url, 302);
  } catch (err) {
    console.error("/[code] redirect error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
