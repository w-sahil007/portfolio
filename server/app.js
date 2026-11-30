import crypto from "node:crypto";
import express from "express";
import { projects } from "../src/data/content.js";
import { clean, LIMITS, validate } from "../src/data/validate.js";
import { ensureSchema, getPool, hasDatabase } from "./db.js";

export { LIMITS, validate };
export const PER_VISITOR_PER_HOUR = 3;
export const PER_DAY_TOTAL = 100;

function visitorHash(req) {
  const salt = process.env.CONTACT_SALT || "portfolio-contact-salt";
  return crypto.createHmac("sha256", salt).update(req.ip || "unknown").digest("hex");
}

export function createApp({ getDb = getPool, databaseAvailable = hasDatabase } = {}) {
  const app = express();
  app.disable("x-powered-by");
  if (process.env.VERCEL) app.set("trust proxy", true);

  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Cache-Control", "no-store");
    next();
  });
  app.use(express.json({ limit: "10kb" }));

  const api = express.Router();

  api.get("/health", (req, res) => res.json({ ok: true, database: databaseAvailable() }));

  api.get("/projects", (req, res) => res.json({ projects }));

  api.post("/contact", async (req, res, next) => {
    try {
      const { ok, errors, value } = validate(req.body);
      if (!ok) return res.status(400).json({ error: "Please fix the highlighted fields.", stage: "validation", fields: errors });

      // Bots fill in the hidden field. Pretend it worked and save nothing.
      if (clean(req.body.company)) return res.status(201).json({ ok: true });

      if (!databaseAvailable()) {
        return res.status(503).json({
          error: "Messages can't be saved right now. Please email me directly.",
          stage: "database",
        });
      }

      const db = getDb();
      await ensureSchema(db);
      const visitor = visitorHash(req);

      const { rows } = await db.query(
        `SELECT
           COUNT(*) FILTER (WHERE ip_hash = $1 AND created_at > now() - interval '1 hour') AS mine,
           COUNT(*) FILTER (WHERE created_at > now() - interval '1 day') AS today
         FROM messages`,
        [visitor]
      );
      if (Number(rows[0].mine) >= PER_VISITOR_PER_HOUR || Number(rows[0].today) >= PER_DAY_TOTAL) {
        return res.status(429).json({
          error: "You've sent a few messages already. Please try again later or email me directly.",
          stage: "limit",
        });
      }

      await db.query(
        "INSERT INTO messages (name, email, message, ip_hash, user_agent) VALUES ($1, $2, $3, $4, $5)",
        [value.name, value.email, value.message, visitor, clean(req.get("user-agent")).slice(0, 200)]
      );
      res.status(201).json({ ok: true });
    } catch (error) {
      next(error);
    }
  });

  // Mounted twice so it works whether or not the host strips the /api prefix.
  app.use("/api", api);
  app.use("/", api);

  app.use((req, res) => res.status(404).json({ error: "Not found", stage: "routing" }));

  // eslint-disable-next-line no-unused-vars
  app.use((error, req, res, next) => {
    if (error?.type === "entity.parse.failed" || error?.type === "entity.too.large") {
      return res.status(400).json({ error: "That request could not be read.", stage: "validation" });
    }
    console.error("API error:", error?.code || error?.message);
    res.status(500).json({ error: "Something went wrong on my side. Please email me directly.", stage: "database" });
  });

  return app;
}

export default createApp();
