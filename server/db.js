import pg from "pg";

// Load .env for local work. On Vercel the variables come from project settings.
try {
  process.loadEnvFile();
} catch {
  /* no .env file, that is fine */
}

let pool;

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

export function getPool() {
  if (!pool) {
    // The pg driver does not support channel binding, so drop that option from the URL.
    const url = new URL(process.env.DATABASE_URL);
    url.searchParams.delete("channel_binding");
    pool = new pg.Pool({
      connectionString: url.toString(),
      // Serverless functions are short lived, so keep the pool tiny.
      max: process.env.VERCEL ? 1 : 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 8_000,
    });
  }
  return pool;
}

let schemaReady;

export function ensureSchema(db = getPool()) {
  if (!schemaReady) {
    schemaReady = db
      .query(
        `CREATE TABLE IF NOT EXISTS messages (
           id         SERIAL PRIMARY KEY,
           name       VARCHAR(80)  NOT NULL,
           email      VARCHAR(254) NOT NULL,
           message    TEXT         NOT NULL,
           ip_hash    CHAR(64)     NOT NULL,
           user_agent VARCHAR(200),
           created_at TIMESTAMPTZ  NOT NULL DEFAULT now()
         );
         CREATE INDEX IF NOT EXISTS messages_ip_time ON messages (ip_hash, created_at);`
      )
      .catch((error) => {
        schemaReady = undefined; // try again on the next request
        throw error;
      });
  }
  return schemaReady;
}
