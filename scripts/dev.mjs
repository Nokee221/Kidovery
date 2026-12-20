// Lokalni server za rad na stranici: http://localhost:4321
// Server se sam restartuje kad se promijeni nešto u src/ (node --watch), pa je dovoljno osvježiti preglednik.
// Knjige se služe direktno iz knjige/ (bez kopiranja).
//
//   npm run dev        (port se mijenja s PORT=5000 npm run dev)

import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { rute } from "../src/rute.mjs";

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const PORT = Number(process.env.PORT) || 4321;

const TIPOVI = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".mp3": "audio/mpeg",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".txt": "text/plain; charset=utf-8",
};

// fajl unutar foldera `baza`, ili null (zaštita od ../ u putanji)
function fajlU(baza, rel) {
  const p = normalize(join(baza, rel));
  if (p !== baza && !p.startsWith(baza + sep)) return null;
  if (existsSync(p) && statSync(p).isDirectory()) return existsSync(join(p, "index.html")) ? join(p, "index.html") : null;
  return existsSync(p) ? p : null;
}

createServer((req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const put = decodeURIComponent(url.pathname);
    const r = rute();
    if (!put.endsWith("/") && r.has(put + "/")) { res.writeHead(301, { Location: put + "/" + url.search }); return res.end(); }
    if (r.has(put)) { res.writeHead(200, { "Content-Type": TIPOVI[".html"], "Cache-Control": "no-store" }); return res.end(r.get(put)()); }

    let fajl = null;
    const m = /^\/citaj\/([a-z0-9-]+)(\/.*)?$/.exec(put);
    if (m) {
      if (!m[2]) { res.writeHead(301, { Location: put + "/" + url.search }); return res.end(); }
      fajl = fajlU(join(ROOT, "knjige", m[1]), m[2]);
    } else {
      fajl = fajlU(join(ROOT, "public"), put);
    }
    if (!fajl) { res.writeHead(404, { "Content-Type": TIPOVI[".html"] }); return res.end(r.get("/404.html")()); }
    res.writeHead(200, { "Content-Type": TIPOVI[extname(fajl).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    createReadStream(fajl).pipe(res);
  } catch (e) {
    console.error(e);
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Greška: " + e.message);
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Kidovery radi na http://localhost:${PORT}`));
