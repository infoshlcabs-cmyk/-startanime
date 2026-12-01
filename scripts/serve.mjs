import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const root = "dist";
const port = 4187;
const redirects = new Map();
for (const line of readFileSync("public/_redirects", "utf8").split("\n")) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;
  const [from, to, code] = trimmed.split(/\s+/);
  if (from && to) redirects.set(from, { to, code: Number(code || 301) });
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

createServer((req, res) => {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  const path = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  const redirect = redirects.get(url.pathname) || redirects.get(path);
  if (redirect) {
    res.writeHead(redirect.code, { Location: redirect.to });
    res.end();
    return;
  }
  let file = join(root, decodeURIComponent(url.pathname));
  if (url.pathname.endsWith("/")) file = join(file, "index.html");
  if (!existsSync(file) || !statSync(file).isFile()) {
    file = join(root, "404.html");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(readFileSync(file));
    return;
  }
  res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(port, "127.0.0.1", () => {
  console.log(`Serving ${root} on http://127.0.0.1:${port}`);
});
