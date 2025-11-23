import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function query<T = any>(
  text: string,
  params?: any[]
): Promise<T[]> {
  try {
    const result = await pool.query(text, params);
    return result.rows;
  } catch (err) {
    console.error("DB query error:", err);
    throw err;
  }
}
