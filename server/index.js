import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const cwd = process.cwd();
const root = fs.existsSync(path.join(cwd, "index.html"))
  ? cwd
  : fs.existsSync(path.join(cwd, "dist", "index.html"))
    ? path.join(cwd, "dist")
    : path.resolve("dist");
const port = Number(process.env.PORT || 3000);

const types = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp"
};

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "content-type": type,
    "cache-control": status === 200 ? "public, max-age=300" : "no-store"
  });
  res.end(body);
}

function safeFilePath(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]).replace(/^\/+/, "");
  const requested = path.resolve(root, cleanPath || "index.html");
  if (!requested.startsWith(root)) return null;
  return requested;
}

const server = http.createServer((req, res) => {
  const requested = safeFilePath(req.url || "/");
  if (!requested) return send(res, 403, "Forbidden");

  const candidates = [
    requested,
    path.join(requested, "index.html"),
    path.join(root, "index.html")
  ];

  const filePath = candidates.find((candidate) => {
    try {
      return fs.statSync(candidate).isFile();
    } catch {
      return false;
    }
  });

  if (!filePath) return send(res, 404, "Not found");

  const ext = path.extname(filePath).toLowerCase();
  fs.createReadStream(filePath)
    .on("error", () => send(res, 500, "Server error"))
    .pipe(res.writeHead(200, { "content-type": types[ext] || "application/octet-stream" }));
});

server.listen(port, () => {
  console.log(`Portfolio server listening on ${port}`);
});
