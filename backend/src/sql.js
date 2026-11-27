import pg from 'pg';
const { Pool } = pg;

export const sqlPool = process.env.DATABASE_URL ? new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 2500
}) : null;
