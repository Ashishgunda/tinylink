import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function POST(req: Request) {
  const { url, code } = await req.json();

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  const finalCode =
    code ||
    Math.random()
      .toString(36)
      .substring(2, 10)
      .replace(/[^A-Za-z0-9]/g, "");

  try {
    await query(
      `
      INSERT INTO links (code, url, clicks, last_clicked)
      VALUES ($1, $2, 0, NULL)
    `,
      [finalCode, url]
    );

    return NextResponse.json({ code: finalCode });
  } catch (error) {
    return NextResponse.json(
      { error: "Code already exists or DB error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const rows = await query(
      `SELECT code, url, clicks, last_clicked FROM links ORDER BY created_at DESC`
    );

    return NextResponse.json(rows);
  } catch (err) {
    console.error("/api/links GET error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    let code: string | null = null;

    try {
      const body = await req.json();
      if (body && body.code) code = String(body.code);
    } catch {}

    if (!code) {
      const url = new URL(req.url);
      code = url.searchParams.get("code");
    }

    if (!code) {
      return NextResponse.json({ error: "code is required" }, { status: 400 });
    }

    const codeTrim = code.trim();

    const rows = await query(
      `DELETE FROM links WHERE code = $1 RETURNING code`,
      [codeTrim]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ deleted: rows[0].code });
  } catch (err) {
    console.error("/api/links DELETE error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
