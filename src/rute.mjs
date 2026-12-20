// Sve stranice platforme: putanja -> HTML. Koriste ih i build.mjs (pravi dist/) i dev.mjs (lokalni server).

import { QR_KODOVI } from "./knjige.mjs";
import { stranica404, qrStranica } from "./stranice/ostale.mjs";
import { pocetnaStranica } from "./stranice/pocetna.mjs";

export function rute() {
  const r = new Map();
  r.set("/", () => pocetnaStranica("bs"));
  r.set("/en/", () => pocetnaStranica("en"));
  for (const q of QR_KODOVI) r.set(`/q/${q.kod}/`, () => qrStranica(q));
  r.set("/404.html", () => stranica404());
  return r;
}
