// QR stranice (/q/<kod>/) i 404.

import { citacUrl } from "../knjige.mjs";
import { esc, pocetna, stranica } from "../sablon.mjs";
import { T } from "../tekstovi.mjs";

// Link iz štampane ili Kindle knjige. Odmah otvara knjigu, bez prijave i bez provjere kupovine.
export function qrStranica({ kod, knjiga, jez }) {
  const t = T[jez].q;
  const cilj = citacUrl(knjiga.id, jez);
  const tijelo = `
<section class="q-ekran">
  <img class="kb q-bip" src="/img/bip.jpg" alt="" width="311" height="400">
  <h1>${esc(t.tekst)}</h1>
  <p class="q-naslov">${esc(knjiga.naslov[jez])}</p>
  <a class="dugme koraljno" href="${cilj}">${esc(t.dugme)}</a>
</section>
<script>setTimeout(function () { location.replace(${JSON.stringify(cilj)}); }, 700);</script>`;
  return stranica({
    jez,
    naslov: `${t.naslov} · ${knjiga.naslov[jez]}`,
    putanja: { bs: `/q/${kod.replace(`-${jez}-`, "-bs-")}/`, en: `/q/${kod.replace(`-${jez}-`, "-en-")}/` },
    tijelo,
    meni: false,
    noindex: true,
    glava: `<noscript><meta http-equiv="refresh" content="0;url=${esc(cilj)}"></noscript>`,
  });
}

export function stranica404() {
  // jedna 404 za oba jezika: tekst na bosanskom, ispod na engleskom
  const bs = T.bs.e404, en = T.en.e404;
  const tijelo = `
<section class="q-ekran">
  <img class="kb q-bip" src="/img/bip.jpg" alt="" width="311" height="400">
  <h1>${esc(bs.naslov)}</h1>
  <p>${esc(bs.tekst)}</p>
  <a class="dugme koraljno" href="${pocetna("bs")}">${esc(bs.dugme)}</a>
  <p class="sitno" lang="en">${esc(en.naslov)} <a href="${pocetna("en")}">${esc(en.dugme)}</a></p>
</section>`;
  return stranica({ jez: "bs", naslov: bs.naslov, putanja: { bs: "/", en: "/en/" }, tijelo, noindex: true });
}
