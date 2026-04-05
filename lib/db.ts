import { createPool, createClient } from "@vercel/postgres";

// We'll try to create a pool (better for Next.js API/SSR).
// If the connection string is a direct one, we fallback to createClient.
export const db = (process.env.POSTGRES_URL?.includes("ep-") && !process.env.POSTGRES_URL?.includes("?")) 
  ? createClient() 
  : createPool();

export const query = async <T extends Record<string, any>>(
  sql: string,
  params?: any[]
) => {
  try {
    const { rows } = await db.query<T>(sql, params);
    return rows;
  } catch (err: any) {
    if (err.message?.includes("invalid_connection_string")) {
      console.error("Postgres Error: Your POSTGRES_URL in .env seems to be a direct connection or a placeholder.");
      console.error("Please ensure you use the pooled connection string from Vercel.");
    }
    throw err;
  }
};
