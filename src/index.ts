import { Hono } from "hono";
import { cors } from "hono/cors";
import { readFile } from "node:fs/promises";
import { renderApp } from "./client/entry-server.js";
import { contactRoutes } from "./routes/contact.js";

const app = new Hono();

const pageTitles: Record<string, string> = {
  "/": "Egor Rubailo",
  "/projects": "Projects | Egor Rubailo",
  "/contact": "Contact | Egor Rubailo",
};

app.use(
  "/api/*",
  cors({
    origin: getAllowedOrigin,
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization", "x-admin-token"],
  }),
);

app.route("/api/contact", contactRoutes);

function renderDocument(pathname: string) {
  const appHtml = renderApp(pathname);
  const title = pageTitles[pathname] ?? pageTitles["/"];

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Frontend Developer" />
    <title>${title}</title>
    <link rel="stylesheet" href="/assets/styles.css" />
  </head>
  <body>
    <div id="root">${appHtml}</div>
    <script type="module" src="/assets/entry-client.js"></script>
  </body>
</html>`;
}

app.get("/api/health", (c) => {
  return c.json({ ok: true, service: "portfolio-website" });
});

app.get("/openapi.yaml", async (c) => {
  try {
    const spec = await readFile("docs/openapi.yaml", "utf8");

    return c.text(spec, 200, {
      "Content-Type": "application/yaml; charset=utf-8",
    });
  } catch {
    return c.json({ error: "OpenAPI document not found" }, 404);
  }
});

app.get("/", (c) => {
  return c.html(renderDocument("/"));
});

app.get("/projects", (c) => {
  return c.html(renderDocument("/projects"));
});

app.get("/contact", (c) => {
  return c.html(renderDocument("/contact"));
});

function getAllowedOrigin(origin: string) {
  const configuredOrigins = process.env.CORS_ORIGINS;

  if (!origin || !configuredOrigins || configuredOrigins === "*") {
    return origin || "*";
  }

  const allowedOrigins = configuredOrigins
    .split(",")
    .map((value) => value.trim());

  return allowedOrigins.includes(origin) ? origin : "";
}

export default app;
