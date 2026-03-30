import pg from "pg";

const pool = new pg.Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://portfolio:portfolio_dev@localhost:5432/portfolio",
});

export async function initDatabase(): Promise<void> {
  // Retry connection up to 5 times
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      await pool.query("SELECT 1");
      console.log("Connected to PostgreSQL");
      break;
    } catch (err) {
      if (attempt === 5) {
        console.error("Failed to connect to PostgreSQL after 5 attempts");
        throw err;
      }
      console.log(`Database connection attempt ${attempt} failed, retrying in 2s...`);
      await new Promise((r) => setTimeout(r, 2000));
    }
  }

  // Create table
  await pool.query(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id          TEXT PRIMARY KEY,
      title       TEXT NOT NULL,
      excerpt     TEXT NOT NULL,
      content     TEXT NOT NULL,
      date        TEXT NOT NULL,
      read_time   TEXT NOT NULL,
      tags        TEXT[] NOT NULL DEFAULT '{}',
      featured    BOOLEAN NOT NULL DEFAULT false,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  console.log("Database table ready");
}

export default pool;
