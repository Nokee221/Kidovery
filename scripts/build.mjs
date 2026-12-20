// Pravi gotovu stranicu u dist/ (to se postavlja na Cloudflare Pages).
//
//   npm run knjige   (jednom, i kad se knjige promijene)
//   npm run build

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { IZDATE } from "../src/knjige.mjs";
import { rute } from "../src/rute.mjs";

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const DIST = join(ROOT, "dist");

rmSync(DIST, { recursive: true, force: true });
cpSync(join(ROOT, "public"), DIST, { recursive: true });

let n = 0;
for (const [putanja, html] of rute()) {
  const fajl = putanja.endsWith("/") ? join(DIST, putanja, "index.html") : join(DIST, putanja);
  mkdirSync(dirname(fajl), { recursive: true });
  writeFileSync(fajl, html());
  n++;
}

const fale = [];
for (const k of IZDATE) {
  const src = join(ROOT, "knjige", k.id);
  if (!existsSync(join(src, "index.html"))) { fale.push(k.id); continue; }
  cpSync(src, join(DIST, "citaj", k.id), { recursive: true });
}

console.log(`✓ ${n} stranica u dist/`);
console.log(`✓ knjige: ${readdirSync(join(DIST, "citaj"), { withFileTypes: true }).map((d) => d.name).join(", ") || "nijedna"}`);
if (fale.length) {
  console.error(`✗ Nedostaju knjige ${fale.join(", ")}: pokreni prvo "npm run knjige".`);
  process.exit(1);
}
