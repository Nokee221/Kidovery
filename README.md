# Kidovery platforma

Stranica s interaktivnim knjigama Kidovery na bosanskom i engleskom (kidovery.com).
Faza 1: početna stranica, polica s knjigama, QR linkovi iz Amazon knjiga, čitač s offline radom. Sve knjige su besplatne dok testiramo.

Nema okvira (framework) ni zavisnosti: samo Node.js 20+. Stranice se prave iz `src/` u gotove HTML fajlove.

## Pokretanje

```
npm run knjige    # kopira knjige iz ../CuriousMinds/03_books u knjige/ (jednom, i kad se knjiga promijeni)
npm run dev       # lokalno: http://localhost:4321
npm run build     # gotova stranica u dist/ (to ide na Cloudflare Pages)
```

## Gdje je šta

| Putanja | Šta je |
|---|---|
| `src/tekstovi.mjs` | svi tekstovi stranice, BS i EN |
| `src/knjige.mjs` | katalog knjiga i QR kodovi |
| `src/stranice/` | početna, QR i 404 stranica |
| `src/sablon.mjs` | zaglavlje, podnožje, `<head>` |
| `public/` | CSS, slike, fontovi, ikone (ide na stranicu takvo kakvo je) |
| `scripts/knjige.mjs` | kopira i prilagođava knjige za platformu |
| `scripts/slike.py` | pravi slike i fontove u `public/` iz izvornih fajlova |

## Adrese

- `/` bosanski, `/en/` engleski
- `/citaj/b01/?lang=bs` čitač (jezik iz linka)
- `/q/b01-bs-p` QR iz štampane knjige, `/q/b01-en-k` dugme iz Kindle knjige. Otvara knjigu odmah, bez prijave i bez provjere kupovine.
  **Ovi linkovi su odštampani u knjigama i ne smiju se nikad ukloniti ni promijeniti.**

## Šta `npm run knjige` mijenja na kopiji knjige

Izvorne knjige se ne diraju. Na kopiji:
1. jezik se čita iz `?lang=bs|en`, a logo KIDOVERY vodi nazad na početnu;
2. sakriveno je dugme za preuzimanje knjige u jednom fajlu (fajl od 40–60 MB ne staje na Cloudflare Pages, limit 25 MB);
3. svaka knjiga dobija svoj offline keš (`kidovery-b02-…`). Izvorni `sw.js` za B02 koristi ime `kidovery-b01-`, pa bi na istoj stranici brisao offline kopiju B01.

Knjige (oko 100 MB) nisu u gitu. Na Cloudflare se postavljaju iz lokalnog `dist/`:
`npx wrangler pages deploy dist --project-name kidovery`
