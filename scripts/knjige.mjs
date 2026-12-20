// Kopira interaktivne knjige iz CuriousMinds/03_books u platforma/knjige/<id>/ i prilagođava ih platformi.
//
//   npm run knjige
//
// Izvor se može promijeniti varijablom KIDOVERY_KNJIGE (putanja do foldera 03_books).
// Knjige se ne mijenjaju na izvoru; sve izmjene su samo na kopiji. Ako se čitač promijeni toliko
// da neka izmjena ne nađe svoj tekst, skripta prekida s greškom umjesto da tiho napravi pokvarenu knjigu.

import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { IZDATE } from "../src/knjige.mjs";

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const IZVOR = process.env.KIDOVERY_KNJIGE || resolve(ROOT, "../CuriousMinds/03_books");
const CILJ = join(ROOT, "knjige");

function zamijeni(fajl, staro, novo, koliko = 1) {
  const tekst = readFileSync(fajl, "utf8");
  const n = tekst.split(staro).length - 1;
  if (n !== koliko) throw new Error(`${fajl}: očekivano ${koliko}× "${staro}", nađeno ${n}×. Čitač se promijenio; prilagodi scripts/knjige.mjs.`);
  writeFileSync(fajl, tekst.split(staro).join(novo));
}

// Ubacuje se u index.html poslije data.js: jezik iz linka (?lang=bs|en) i oznaka da knjiga radi na platformi.
const UMETAK = `<script>
window.KIDOVERY_PLATFORMA = true;
(function () {
  var m = /[?&]lang=(bs|en)\\b/.exec(location.search);
  if (!m || !window.BOOK) return;
  var K = "kidovery-" + BOOK.id, s = {};
  try { s = JSON.parse(localStorage.getItem(K) || "{}"); } catch (e) {}
  s.lang = m[1];
  try { localStorage.setItem(K, JSON.stringify(s)); } catch (e) {}
})();
</script>
`;

for (const k of IZDATE) {
  const src = join(IZVOR, k.izvor);
  const dst = join(CILJ, k.id);
  if (!existsSync(join(src, "book.json"))) throw new Error(`Nema knjige ${k.id} u ${src}`);
  rmSync(dst, { recursive: true, force: true });
  // download/ (cijela knjiga u jednom HTML fajlu, 40-60 MB) se ne nudi na platformi
  cpSync(src, dst, { recursive: true, filter: (p) => !/[\\/]download([\\/]|$)/.test(p.slice(src.length)) });

  const book = JSON.parse(readFileSync(join(dst, "book.json"), "utf8"));
  if (!book.audio || !book.audio.bs || !book.audio.en) throw new Error(`${k.id}: paket nema oba jezika (book.audio.bs i .en)`);

  // 1) jezik iz linka + oznaka platforme; logo vodi nazad u biblioteku
  const idx = join(dst, "index.html");
  const html = readFileSync(idx, "utf8");
  const dataTag = /<script src="data\.js[^"]*"><\/script>\r?\n/.exec(html);
  if (!dataTag) throw new Error(`${idx}: nema <script src="data.js">`);
  writeFileSync(idx, html.replace(dataTag[0], dataTag[0] + UMETAK));
  zamijeni(idx, '<div class="brand">KIDOVERY</div>',
    '<a class="brand" href="/" title="Biblioteka" style="color:inherit;text-decoration:none">KIDOVERY</a>');

  // 2) dugme "Preuzmi kao jedan fajl" ne postoji na platformi (fajl nije kopiran)
  zamijeni(join(dst, "reader.js"), "const zip = web && B.download ?", "const zip = web && B.download && !window.KIDOVERY_PLATFORMA ?");

  // 3) svaka knjiga svoj offline keš. Stari sw.js (prije 2026-12-20) i za B02 koristi ime "kidovery-b01-",
  //    pa bi otvaranje jedne knjige brisalo offline kopiju druge. Novi sw.js ime pravi sam iz foldera knjige.
  const sw = join(dst, "sw.js");
  if (readFileSync(sw, "utf8").includes('"kidovery-b01-"')) zamijeni(sw, '"kidovery-b01-"', `"kidovery-${k.id}-"`, 2);
  else if (!readFileSync(sw, "utf8").includes("const PREFIX")) throw new Error(`${sw}: nepoznat sw.js, provjeri ime keša`);

  console.log(`✓ ${k.id}  ${k.naslov.bs} / ${k.naslov.en}  (${book.spreads.length} rasporeda, izrađeno ${book.built})`);
}
console.log(`Knjige su u ${CILJ}`);
