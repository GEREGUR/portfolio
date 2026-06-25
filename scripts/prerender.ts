import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderApp } from "../src/client/entry-server.js";

const routes = [
  { pathname: "/", title: "Egor Rubailo", file: "public/index.html" },
  { pathname: "/projects", title: "Projects | Egor Rubailo", file: "public/projects/index.html" },
  { pathname: "/contact", title: "Contact | Egor Rubailo", file: "public/contact/index.html" },
] as const;

function renderDocument(pathname: string, title: string) {
  const appHtml = renderApp(pathname);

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

await Promise.all(
  routes.map(async (route) => {
    const outputPath = join(process.cwd(), route.file);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, renderDocument(route.pathname, route.title));
  }),
);
