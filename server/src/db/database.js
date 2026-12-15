import pg from 'pg';

const { Pool } = pg;

// Pool manages a set of reusable connections to PostgreSQL
const pool = new Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
});

export default pool;
