// Početna stranica (/, /en/): prati dizajn "Kidovery platforma — izgled".

import { KNJIGE, citacUrl } from "../knjige.mjs";
import { esc, stranica } from "../sablon.mjs";
import { T } from "../tekstovi.mjs";

const QR_SVG = (alt) => `<svg viewBox="0 0 56 56" width="160" height="160" role="img" aria-label="${esc(alt)}"><rect x="2" y="2" width="15" height="15" rx="2" fill="none" stroke="#2B2A35" stroke-width="3"/><rect x="7" y="7" width="5" height="5" fill="#2B2A35"/><rect x="39" y="2" width="15" height="15" rx="2" fill="none" stroke="#2B2A35" stroke-width="3"/><rect x="44" y="7" width="5" height="5" fill="#2B2A35"/><rect x="2" y="39" width="15" height="15" rx="2" fill="none" stroke="#2B2A35" stroke-width="3"/><rect x="7" y="44" width="5" height="5" fill="#2B2A35"/><g fill="#2B2A35"><rect x="22" y="4" width="4" height="4"/><rect x="30" y="8" width="4" height="4"/><rect x="22" y="14" width="4" height="4"/><rect x="26" y="22" width="4" height="4"/><rect x="4" y="24" width="4" height="4"/><rect x="12" y="28" width="4" height="4"/><rect x="34" y="26" width="4" height="4"/><rect x="44" y="24" width="4" height="4"/><rect x="50" y="32" width="4" height="4"/><rect x="22" y="34" width="4" height="4"/><rect x="30" y="40" width="4" height="4"/><rect x="40" y="42" width="4" height="4"/><rect x="48" y="48" width="4" height="4"/><rect x="24" y="48" width="4" height="4"/><rect x="34" y="50" width="4" height="4"/></g></svg>`;

const val = (od, ka) =>
  `<svg class="val" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" style="background:${od}"><path d="M0 40 C 240 0 480 80 720 40 S 1200 0 1440 40 V70 H0Z" fill="${ka}"/></svg>`;

const oblak = (stil) =>
  `<svg class="oblak kd" style="${stil}" width="160" height="70" viewBox="0 0 160 70" aria-hidden="true"><path d="M30 60a22 22 0 0 1 4-43 30 30 0 0 1 56-4 24 24 0 0 1 40 18 15 15 0 0 1 0 29z" fill="#FFFFFF"/></svg>`;

function kartica(k, jez, i) {
  const p = T[jez].polica;
  const nagib = [-2, 2, -1.5, 1.5][i % 4];
  if (k.status !== "izdata") {
    return `<article class="knjiga uskoro karta" style="--nagib:${nagib}deg;--okvir:${k.tamna}">
      <div class="upitnik" style="background:${k.boja}"><span class="kb" style="color:${k.tamna};animation-delay:${-i * 0.6}s">?</span></div>
      <span class="oznaka">${esc(p.uskoro)}</span>
      <h3>${esc(k.naslov[jez])}</h3>
      <span class="sitno">${esc(p.javiMi)}</span>
    </article>`;
  }
  return `<article class="knjiga karta" style="--nagib:${nagib}deg;--sjena:${k.boja}">
    <a href="${citacUrl(k.id, jez)}" class="knjiga-link">
      <img src="/img/${k.id}-${jez}.jpg" alt="${esc(p.koricaAlt)}: ${esc(k.naslov[jez])}" width="631" height="640" loading="lazy">
      <h3>${esc(k.naslov[jez])}</h3>
    </a>
    <div class="knjiga-dno">
      <span class="besplatno">${esc(p.besplatno)}</span>
      <a href="${citacUrl(k.id, jez)}" class="dugme malo" style="background:${k.boja}">${esc(p.citaj)}</a>
    </div>
  </article>`;
}

export function pocetnaStranica(jez) {
  const t = T[jez];
  const h = t.hero, l = t.licna, q = t.qr, o = l.obrazac;
  const prvaKnjiga = KNJIGE.find((k) => k.status === "izdata");
  const tijelo = `
<div class="nebo">
  ${oblak("left:34%;top:150px")}
  ${oblak("right:8%;top:0;width:120px;animation-duration:12s")}
  <span class="konfet kf" style="left:44%;top:80px;background:#EF6F5A" aria-hidden="true"></span>
  <span class="konfet kf" style="left:3%;top:440px;background:#6EC1E4;border-radius:6px;animation-delay:-1.5s" aria-hidden="true"></span>
  <span class="konfet kf" style="left:50%;top:540px;background:#7BB662;animation-delay:-2.5s" aria-hidden="true"></span>

  <section class="okvir hero">
    <div class="hero-tekst">
      <span class="znacka kw" style="background:#7A5C9E;color:#fff">${esc(h.znacka)}</span>
      <h1>${esc(h.naslov1)}<span class="istaknuto">${esc(h.naslovIstaknuto)}<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12 Q 30 2 55 11 T 105 10 T 155 10 T 196 8" fill="none" stroke="#FFC145" stroke-width="7" stroke-linecap="round"/></svg></span>${esc(h.naslov2)}</h1>
      <p class="uvod">${esc(h.tekst)}</p>
      <div class="dugmad">
        <a href="#knjige" class="dugme koraljno">${esc(h.dugme1)}</a>
        <a href="#licna" class="dugme bijelo">${esc(h.dugme2)}</a>
      </div>
      <div class="info-cipovi">${h.cipovi.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
    </div>
    <div class="hero-slika">
      <svg class="sunce ks" viewBox="0 0 200 200" aria-hidden="true"><g fill="#FFE7B0"><circle cx="100" cy="100" r="62"/><path d="M100 4l8 26h-16zM100 196l-8-26h16zM4 100l26-8v16zM196 100l-26 8v-16zM32 32l24 13-11 11zM168 168l-24-13 11-11zM168 32l-13 24-11-11zM32 168l13-24 11 11z"/></g></svg>
      <img class="likovi kf" src="/img/likovi.jpg" alt="${esc(h.likoviAlt)}" width="1000" height="578">
      <span class="oblacic kw" style="top:4%;left:0;background:#6EC1E4;color:#12303D;border-radius:20px 20px 20px 4px">${esc(h.oblacici[0])}</span>
      <span class="oblacic kw" style="top:18%;right:0;background:#7BB662;color:#1D3312;border-radius:20px 20px 4px 20px;animation-delay:-1s">${esc(h.oblacici[1])}</span>
      <span class="oblacic kw" style="bottom:2%;right:12%;background:#FFC145;color:#2B2A35;animation-delay:-2s">${esc(h.oblacici[2])}</span>
    </div>
  </section>
</div>

${val("#FFF8EE", "#DDF0F8")}
<section id="knjige" class="sekcija" style="background:#DDF0F8">
  <div class="okvir">
    <div class="sekcija-naslov">
      <img class="kb bip-mali" src="/img/bip.jpg" alt="" width="84" height="108">
      <div>
        <h2>${esc(t.polica.naslov)}</h2>
        <p>${esc(t.polica.tekst)}</p>
      </div>
    </div>
    <div class="police">
      ${KNJIGE.map((k, i) => kartica(k, jez, i)).join("\n")}
    </div>
  </div>
</section>

${val("#DDF0F8", "#FFE7B0")}
<section id="licna" class="sekcija" style="background:#FFE7B0">
  <div class="okvir dvije-kolone">
    <div class="kolona">
      <span class="znacka kw" style="background:#C94A36;color:#fff">${esc(l.znacka)}</span>
      <h2 class="veliki">${esc(l.naslov1)}<span style="color:#C94A36">${esc(l.naslovIstaknuto)}</span>${esc(l.naslov2)}</h2>
      <p class="uvod tamni">${esc(l.tekst)}</p>
      <ol class="koraci">
        ${l.koraci.map((k, i) => `<li><span class="broj" style="background:${["#6EC1E4", "#7BB662", "#FFC145", "#EF6F5A"][i]}">${i + 1}</span><span>${esc(k)}</span></li>`).join("")}
      </ol>
      <p class="napomena">${esc(l.napomena)}</p>
    </div>
    <form class="obrazac karta" style="--nagib:1deg" aria-describedby="obrazac-stanje" onsubmit="return false">
      <p id="obrazac-stanje" class="stanje">${esc(o.stanje)}</p>
      <div class="foto-polje">
        <span class="foto-ikona kf" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#12303D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="24" height="18" rx="4"/><circle cx="15" cy="16" r="5"/><path d="M10 7l2-3h6l2 3"/></svg></span>
        <div><strong>${esc(o.foto)}</strong><br><span class="sitno">${esc(o.fotoOpis)}</span></div>
      </div>
      <div class="dva-polja">
        <label>${esc(o.ime)}<input type="text" disabled></label>
        <label>${esc(o.godine)}<input type="text" inputmode="numeric" disabled></label>
      </div>
      <fieldset><legend>${esc(o.voli)}</legend>
        <div class="interesi">${o.interesi.map((x, i) => `<span class="interes${i === 0 || i === 2 ? " na" : ""}">${esc(x)}</span>`).join("")}</div>
      </fieldset>
      <label>${esc(o.opis)}<textarea rows="3" disabled></textarea></label>
      <button type="button" class="dugme koraljno" disabled>${esc(o.dugme)}</button>
    </form>
  </div>
</section>

${val("#FFE7B0", "#17706F")}
<section id="qr" class="sekcija" style="background:#17706F;color:#fff">
  <div class="okvir dvije-kolone sredina">
    <div class="kolona">
      <span class="znacka-tekst">${esc(q.znacka)}</span>
      <h2 class="veliki">${esc(q.naslov)}</h2>
      <p class="uvod svijetli">${esc(q.tekst)}</p>
      <div class="info-cipovi tamni">${q.cipovi.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
    </div>
    <div class="qr-prikaz">
      <div class="qr-kartica">${QR_SVG(q.qrAlt)}<span class="skener kscan" aria-hidden="true"></span></div>
      <svg class="kf" width="60" height="40" viewBox="0 0 60 40" fill="none" stroke="#FFC145" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h48M38 6l14 14-14 14"/></svg>
      <img class="kb qr-knjiga" src="/img/${prvaKnjiga.id}-${jez}.jpg" alt="${esc(q.knjigaAlt)}" width="631" height="640" loading="lazy">
    </div>
  </div>
</section>

${val("#17706F", "#E9F4E3")}
<section id="roditelji" class="sekcija" style="background:#E9F4E3">
  <div class="okvir">
    <h2>${esc(t.roditelji.naslov)}</h2>
    <ul class="roditelji">
      ${t.roditelji.stavke.map(([a, b]) => `<li><strong>${esc(a)}</strong><br>${esc(b)}</li>`).join("")}
    </ul>
  </div>
</section>`;
  return stranica({ jez, putanja: { bs: "/", en: "/en/" }, tijelo });
}
