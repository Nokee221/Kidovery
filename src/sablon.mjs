// Zajednički okvir svake stranice: <head>, zaglavlje, podnožje.

import { T } from "./tekstovi.mjs";

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const pocetna = (jez) => (jez === "bs" ? "/" : "/en/");

const logo = `<span class="logo-znak kw" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2B2A35" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg></span><span class="logo-slova">Kid<span style="color:#C94A36">o</span>v<span style="color:#17706F">e</span>ry</span>`;

export function stranica({ jez, naslov, opis, putanja, tijelo, meni = true, noindex = false, glava = "" }) {
  const t = T[jez];
  const drugi = jez === "bs" ? "en" : "bs";
  const m = t.meni;
  const nav = meni
    ? `<nav class="glavni-meni" aria-label="${esc(m.knjige)}">
        <a href="${pocetna(jez)}#knjige" class="cip c-nebo">${esc(m.knjige)}</a>
        <a href="${pocetna(jez)}#licna" class="cip c-zuta">${esc(m.licna)}</a>
        <a href="${pocetna(jez)}#qr" class="cip c-tirkiz">${esc(m.qr)}</a>
        <a href="${pocetna(jez)}#roditelji" class="cip c-list">${esc(m.roditelji)}</a>
      </nav>`
    : `<span class="flex-1"></span>`;
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(naslov || t.naslovStranice)}</title>
<meta name="description" content="${esc(opis || t.opis)}">
${noindex ? '<meta name="robots" content="noindex">' : ""}
<link rel="alternate" hreflang="bs" href="${putanja.bs}">
<link rel="alternate" hreflang="en" href="${putanja.en}">
<link rel="preload" href="/fonts/baloo2-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/stil.css">
<link rel="icon" href="/icons/icon-192.png">
<link rel="apple-touch-icon" href="/icons/icon-180.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#FFF8EE">
<meta property="og:title" content="${esc(naslov || t.naslovStranice)}">
<meta property="og:description" content="${esc(opis || t.opis)}">
<meta property="og:image" content="/img/likovi.jpg">
${glava}
</head>
<body>
<a class="preskoci" href="#sadrzaj">${esc(t.preskoci)}</a>
<header class="zaglavlje">
  <div class="okvir zaglavlje-red">
    <a href="${pocetna(jez)}" class="logo" aria-label="Kidovery">${logo}</a>
    ${nav}
    <div class="jezik" role="group" aria-label="${esc(t.jezikOznaka)}">
      <a href="${putanja.bs}" lang="bs" ${jez === "bs" ? 'aria-current="page" class="na"' : ""}>BS</a>
      <a href="${putanja.en}" lang="en" ${jez === "en" ? 'aria-current="page" class="na"' : ""}>EN</a>
    </div>
  </div>
</header>
<main id="sadrzaj">
${tijelo}
</main>
<footer class="podnozje">
  <div class="okvir podnozje-red">
    <span class="logo-slova svijetla">Kidovery</span>
    <span>${esc(t.podnozje.testna)} · ${new Date().getFullYear()}</span>
    <a href="${putanja[drugi]}" lang="${drugi}">${drugi === "en" ? "English" : "Bosanski"}</a>
  </div>
</footer>
</body>
</html>
`;
}
