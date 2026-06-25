import { Hono } from "hono";
import type { Context, MiddlewareHandler } from "hono";
import { query } from "../db.js";

type ContactStatus = "new" | "read" | "archived";

type ContactMessage = {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  company: string | null;
  source: string | null;
  ip_address: string | null;
  user_agent: string | null;
  status: ContactStatus;
  created_at: Date;
  updated_at: Date;
};

type ContactInput = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
  source?: unknown;
};

const statuses = new Set<ContactStatus>(["new", "read", "archived"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const contactRoutes = new Hono();

const adminOnly: MiddlewareHandler = async (c, next) => {
  const expectedToken = process.env.CONTACT_ADMIN_TOKEN;

  if (!expectedToken) {
    return c.json({ error: "CONTACT_ADMIN_TOKEN is not configured" }, 503);
  }

  const authorization = c.req.header("authorization");
  const bearerToken = authorization?.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length)
    : null;
  const token = bearerToken ?? c.req.header("x-admin-token");

  if (token !== expectedToken) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  await next();
};

contactRoutes.post("/", async (c) => {
  const body = await readJsonBody(c);
  const parsed = validateContactInput(body);

  if (!parsed.ok) {
    return c.json({ error: "Validation failed", fields: parsed.fields }, 400);
  }

  try {
    const result = await query<ContactMessage>(
      `INSERT INTO contact_messages (
        name,
        email,
        subject,
        message,
        company,
        source,
        ip_address,
        user_agent
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *`,
      [
        parsed.data.name,
        parsed.data.email,
        parsed.data.subject,
        parsed.data.message,
        parsed.data.company,
        parsed.data.source,
        getClientIp(c),
        c.req.header("user-agent") ?? null,
      ],
    );

    return c.json({ data: result.rows[0] }, 201);
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return c.json({ error: "Could not save contact message" }, 500);
  }
});

contactRoutes.get("/", adminOnly, async (c) => {
  const limit = clampNumber(c.req.query("limit"), 1, 100, 50);
  const offset = clampNumber(c.req.query("offset"), 0, 100_000, 0);
  const status = parseStatus(c.req.query("status"));
  const values: unknown[] = [];
  const where: string[] = [];

  if (status) {
    values.push(status);
    where.push(`status = $${values.length}`);
  }

  values.push(limit);
  const limitPlaceholder = `$${values.length}`;
  values.push(offset);
  const offsetPlaceholder = `$${values.length}`;

  try {
    const result = await query<ContactMessage>(
      `SELECT *
      FROM contact_messages
      ${where.length > 0 ? `WHERE ${where.join(" AND ")}` : ""}
      ORDER BY created_at DESC
      LIMIT ${limitPlaceholder}
      OFFSET ${offsetPlaceholder}`,
      values,
    );

    return c.json({ data: result.rows, pagination: { limit, offset } });
  } catch (error) {
    console.error("Failed to list contact messages:", error);
    return c.json({ error: "Could not list contact messages" }, 500);
  }
});

contactRoutes.get("/:id", adminOnly, async (c) => {
  const id = parseId(c.req.param("id"));

  if (!id) {
    return c.json({ error: "Invalid contact message id" }, 400);
  }

  try {
    const result = await query<ContactMessage>(
      "SELECT * FROM contact_messages WHERE id = $1",
      [id],
    );

    if (result.rowCount === 0) {
      return c.json({ error: "Contact message not found" }, 404);
    }

    return c.json({ data: result.rows[0] });
  } catch (error) {
    console.error("Failed to get contact message:", error);
    return c.json({ error: "Could not get contact message" }, 500);
  }
});

contactRoutes.patch("/:id/status", adminOnly, async (c) => {
  const id = parseId(c.req.param("id"));

  if (!id) {
    return c.json({ error: "Invalid contact message id" }, 400);
  }

  const body = await readJsonBody(c);
  const status =
    typeof body.status === "string" ? parseStatus(body.status) : null;

  if (!status) {
    return c.json({ error: "Status must be one of: new, read, archived" }, 400);
  }

  try {
    const result = await query<ContactMessage>(
      `UPDATE contact_messages
      SET status = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *`,
      [status, id],
    );

    if (result.rowCount === 0) {
      return c.json({ error: "Contact message not found" }, 404);
    }

    return c.json({ data: result.rows[0] });
  } catch (error) {
    console.error("Failed to update contact message:", error);
    return c.json({ error: "Could not update contact message" }, 500);
  }
});

contactRoutes.delete("/:id", adminOnly, async (c) => {
  const id = parseId(c.req.param("id"));

  if (!id) {
    return c.json({ error: "Invalid contact message id" }, 400);
  }

  try {
    const result = await query<ContactMessage>(
      "DELETE FROM contact_messages WHERE id = $1 RETURNING *",
      [id],
    );

    if (result.rowCount === 0) {
      return c.json({ error: "Contact message not found" }, 404);
    }

    return c.json({ data: result.rows[0] });
  } catch (error) {
    console.error("Failed to delete contact message:", error);
    return c.json({ error: "Could not delete contact message" }, 500);
  }
});

async function readJsonBody(
  c: Context,
): Promise<ContactInput & { status?: unknown }> {
  try {
    return await c.req.json();
  } catch {
    return {};
  }
}

function validateContactInput(input: ContactInput):
  | {
      ok: true;
      data: {
        name: string;
        email: string;
        subject: string | null;
        message: string;
        company: string | null;
        source: string | null;
      };
    }
  | { ok: false; fields: Record<string, string> } {
  const fields: Record<string, string> = {};
  const name = normalizeString(input.name);
  const email = normalizeString(input.email);
  const subject = normalizeString(input.subject);
  const message = normalizeString(input.message);
  const company = normalizeString(input.company);
  const source = normalizeString(input.source);

  if (!name || name.length > 120) {
    fields.name = "Name is required and must be 120 characters or fewer.";
  }

  if (!email || email.length > 254 || !emailPattern.test(email)) {
    fields.email = "A valid email is required.";
  }

  if (!message || message.length > 5000) {
    fields.message =
      "Message is required and must be 5000 characters or fewer.";
  }

  if (subject && subject.length > 160) {
    fields.subject = "Subject must be 160 characters or fewer.";
  }

  if (company && company.length > 120) {
    fields.company = "Company must be 120 characters or fewer.";
  }

  if (source && source.length > 120) {
    fields.source = "Source must be 120 characters or fewer.";
  }

  if (Object.keys(fields).length > 0) {
    return { ok: false, fields };
  }

  return {
    ok: true,
    data: {
      name: name as string,
      email: email as string,
      subject,
      message: message as string,
      company,
      source,
    },
  };
}

function normalizeString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : null;
}

function parseStatus(value: unknown): ContactStatus | null {
  return typeof value === "string" && statuses.has(value as ContactStatus)
    ? (value as ContactStatus)
    : null;
}

function parseId(value: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function clampNumber(
  value: string | undefined,
  min: number,
  max: number,
  fallback: number,
) {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);

  if (!Number.isInteger(parsed)) {
    return fallback;
  }

  return Math.min(Math.max(parsed, min), max);
}

function getClientIp(c: Context) {
  const forwardedFor = c.req.header("x-forwarded-for");
  return (
    forwardedFor?.split(",")[0]?.trim() ?? c.req.header("x-real-ip") ?? null
  );
}
