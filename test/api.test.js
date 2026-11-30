import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import pg from "pg";

process.env.VERCEL = "1"; // trust X-Forwarded-For so the tests can pose as different visitors
const { createApp, PER_VISITOR_PER_HOUR } = await import("../server/app.js");
const { ensureSchema } = await import("../server/db.js");
const { validate, LIMITS } = await import("../src/data/validate.js");

const GOOD = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello Sahil, I would like to talk about an internship." };

async function serve(app) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = (path, { method = "GET", body, headers = {}, raw } = {}) =>
    fetch(base + path, {
      method,
      headers: { ...(body || raw ? { "Content-Type": "application/json" } : {}), ...headers },
      body: raw ?? (body ? JSON.stringify(body) : undefined),
    }).then(async (res) => ({ status: res.status, json: await res.json().catch(() => null) }));
  return { call, close: () => new Promise((resolve) => server.close(resolve)) };
}

describe("validation rules", () => {
  test("accepts a good message and trims it", () => {
    const result = validate({ ...GOOD, name: "  Ada  " });
    assert.equal(result.ok, true);
    assert.equal(result.value.name, "Ada");
  });

  test("reports every problem", () => {
    const { ok, errors } = validate({ name: "", email: "nope", message: "short" });
    assert.equal(ok, false);
    assert.deepEqual(Object.keys(errors).sort(), ["email", "message", "name"]);
  });

  test("rejects too long values and non-object bodies", () => {
    assert.ok(validate({ ...GOOD, message: "x".repeat(LIMITS.messageMax + 1) }).errors.message);
    for (const body of [null, "text", 5, [], undefined]) assert.equal(validate(body).ok, false);
  });

  test("strips control characters", () => {
    assert.equal(validate({ ...GOOD, name: "A\u0000da" }).value.name, "Ada");
  });
});

describe("API without a database", () => {
  let api;
  before(async () => (api = await serve(createApp({ databaseAvailable: () => false }))));
  after(() => api.close());

  test("health reports no database", async () => {
    const res = await api.call("/api/health");
    assert.deepEqual(res.json, { ok: true, database: false });
  });

  test("projects are served", async () => {
    const res = await api.call("/api/projects");
    assert.equal(res.status, 200);
    assert.deepEqual(res.json.projects.map((p) => p.id), ["ai-solutions", "petcare"]);
  });

  test("invalid message gets 400 with field errors", async () => {
    const res = await api.call("/api/contact", { method: "POST", body: { name: "", email: "x", message: "y" } });
    assert.equal(res.status, 400);
    assert.equal(res.json.stage, "validation");
    assert.ok(res.json.fields.email);
  });

  test("valid message gets a friendly 503", async () => {
    const res = await api.call("/api/contact", { method: "POST", body: GOOD });
    assert.equal(res.status, 503);
    assert.equal(res.json.stage, "database");
  });

  test("honeypot is answered as success without saving", async () => {
    const res = await api.call("/api/contact", { method: "POST", body: { ...GOOD, company: "Spam Ltd" } });
    assert.equal(res.status, 201);
  });

  test("broken JSON gets 400, unknown paths get a JSON 404", async () => {
    assert.equal((await api.call("/api/contact", { method: "POST", raw: "{not json" })).status, 400);
    const missing = await api.call("/api/nothing");
    assert.equal(missing.status, 404);
    assert.equal(missing.json.error, "Not found");
  });

  test("oversized bodies are refused", async () => {
    const res = await api.call("/api/contact", { method: "POST", body: { ...GOOD, message: "x".repeat(20000) } });
    assert.equal(res.status, 400);
  });

  test("routes also work when the host strips the /api prefix", async () => {
    assert.equal((await api.call("/health")).status, 200);
  });
});

describe("API when the database fails", () => {
  let api;
  before(async () => (api = await serve(createApp({ databaseAvailable: () => true, getDb: () => { throw new Error("boom"); } }))));
  after(() => api.close());

  test("returns a 500 that names the database stage and leaks nothing", async () => {
    const original = console.error;
    console.error = () => {};
    const res = await api.call("/api/contact", { method: "POST", body: GOOD });
    console.error = original;
    assert.equal(res.status, 500);
    assert.equal(res.json.stage, "database");
    assert.ok(!JSON.stringify(res.json).includes("boom"));
  });
});

const TEST_DB = process.env.TEST_DATABASE_URL;
describe("API with a real PostgreSQL database", { skip: !TEST_DB && "set TEST_DATABASE_URL to run these" }, () => {
  let api, pool;
  before(async () => {
    pool = new pg.Pool({ connectionString: TEST_DB });
    await ensureSchema(pool);
    api = await serve(createApp({ databaseAvailable: () => true, getDb: () => pool }));
  });
  after(async () => {
    await api.close();
    await pool.end();
  });
  const visitor = (ip) => ({ method: "POST", body: GOOD, headers: { "X-Forwarded-For": ip } });
  const count = async () => Number((await pool.query("SELECT COUNT(*) FROM messages")).rows[0].count);

  test("saves a message and hashes the visitor address", async () => {
    await pool.query("TRUNCATE messages");
    const res = await api.call("/api/contact", visitor("203.0.113.10"));
    assert.equal(res.status, 201);
    const { rows } = await pool.query("SELECT * FROM messages");
    assert.equal(rows.length, 1);
    assert.equal(rows[0].name, GOOD.name);
    assert.equal(rows[0].email, GOOD.email);
    assert.match(rows[0].ip_hash, /^[0-9a-f]{64}$/);
    assert.ok(!JSON.stringify(rows[0]).includes("203.0.113.10"));
  });

  test("stores hostile text as plain data (no SQL injection)", async () => {
    await pool.query("TRUNCATE messages");
    const body = { ...GOOD, name: "Robert'); DROP TABLE messages;--", message: "<script>alert(1)</script> and more text" };
    const res = await api.call("/api/contact", { method: "POST", body, headers: { "X-Forwarded-For": "203.0.113.11" } });
    assert.equal(res.status, 201);
    assert.equal(await count(), 1);
    assert.equal((await pool.query("SELECT name FROM messages")).rows[0].name, body.name);
  });

  test("limits each visitor per hour, but not other visitors", async () => {
    await pool.query("TRUNCATE messages");
    for (let i = 0; i < PER_VISITOR_PER_HOUR; i++) {
      assert.equal((await api.call("/api/contact", visitor("198.51.100.5"))).status, 201);
    }
    const blocked = await api.call("/api/contact", visitor("198.51.100.5"));
    assert.equal(blocked.status, 429);
    assert.equal(blocked.json.stage, "limit");
    assert.equal(await count(), PER_VISITOR_PER_HOUR);
    assert.equal((await api.call("/api/contact", visitor("198.51.100.6"))).status, 201);
  });

  test("old messages stop counting after an hour", async () => {
    await pool.query("TRUNCATE messages");
    for (let i = 0; i < PER_VISITOR_PER_HOUR; i++) await api.call("/api/contact", visitor("198.51.100.7"));
    await pool.query("UPDATE messages SET created_at = now() - interval '2 hours'");
    assert.equal((await api.call("/api/contact", visitor("198.51.100.7"))).status, 201);
  });

  test("invalid and honeypot messages are never saved", async () => {
    await pool.query("TRUNCATE messages");
    await api.call("/api/contact", { method: "POST", body: { name: "", email: "", message: "" } });
    await api.call("/api/contact", { method: "POST", body: { ...GOOD, company: "bot" } });
    assert.equal(await count(), 0);
  });
});

describe("house style", () => {
  test("no long dashes anywhere in the site's own text", () => {
    const files = [];
    const walk = (dir) =>
      readdirSync(dir).forEach((name) => {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(jsx?|css|html|md|json)$/.test(name)) files.push(path);
      });
    ["src", "server", "api", "test"].forEach(walk);
    files.push("index.html", "README.md", "vercel.json", ".env.example");
    const dashes = new RegExp("[" + String.fromCharCode(0x2014, 0x2013) + "]");
    const offenders = files.filter((file) => dashes.test(readFileSync(file, "utf8")));
    assert.deepEqual(offenders, []);
  });
});
