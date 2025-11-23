import { query } from "@/lib/db";
import Link from "next/link";
import DeleteLinkButton from "@/components/DeleteLinkButton";

export const dynamic = "force-dynamic";

async function getStats(code: string) {
  const rows = await query(`SELECT * FROM links WHERE code = $1`, [code]);
  return rows[0] || null;
}

export default async function StatsPage({
  params,
}: {
  params: Promise<{ code: string }> | { code: string };
}) {
  const resolved = await params;
  const code = String(resolved.code).trim();
  const data = await getStats(code);

  if (!data) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-3xl font-bold">Not Found</h1>
        <p className="mt-2">This short code does not exist.</p>
        <Link href="/" className="text-blue-600 underline mt-4 inline-block">
          ← Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Stats for {data.code}</h1>

      <div className="border p-4 rounded bg-gray-50 space-y-2">
        <p>
          <strong>Short URL:</strong>{" "}
          {process.env.NEXT_PUBLIC_BASE_URL
            ? `${process.env.NEXT_PUBLIC_BASE_URL}/${data.code}`
            : `/${data.code}`}
        </p>
        <p>
          <strong>Target URL:</strong> {data.url}
        </p>
        <p>
          <strong>Total clicks:</strong> {data.clicks}
        </p>
        <p>
          <strong>Last clicked:</strong>{" "}
          {data.last_clicked
            ? new Date(data.last_clicked).toLocaleString()
            : "Never"}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <DeleteLinkButton code={data.code} />
        <Link href="/" className="text-blue-600 underline">
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}
