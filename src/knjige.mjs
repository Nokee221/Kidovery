// Katalog knjiga. `izvor` je folder interaktivnog izdanja (oba jezika) u CuriousMinds/03_books.
// Nova knjiga: dodati red ovdje, pokrenuti `npm run knjige`, pa `npm run build`.

export const KNJIGE = [
  {
    id: "b01",
    izvor: "B01_my_amazing_body/interactive",
    status: "izdata",
    boja: "#EF6F5A",
    sjena: "#B9473A",
    naslov: { bs: "Moje čudesno tijelo", en: "My Amazing Body" },
  },
  {
    id: "b02",
    izvor: "B02_living_world/interactive",
    status: "izdata",
    boja: "#7BB662",
    sjena: "#4F8A3A",
    naslov: { bs: "Živi svijet", en: "The Living World" },
  },
  {
    id: "b03",
    status: "uskoro",
    boja: "#F7C98B",
    tamna: "#8A5410",
    naslov: { bs: "Čudesne životinje", en: "Amazing Animals" },
  },
  {
    id: "b04",
    status: "uskoro",
    boja: "#BFE3F2",
    tamna: "#245F7A",
    naslov: { bs: "Planeta Zemlja", en: "Planet Earth" },
  },
];

export const IZDATE = KNJIGE.filter((k) => k.status === "izdata");

// QR kodovi i dugmad u izdanjima na Amazonu: /q/<knjiga>-<jezik>-<oblik>
// oblik: p = štampano, k = Kindle. Ovi linkovi se štampaju u knjige i NIKAD se ne smiju ukloniti.
export const QR_KODOVI = IZDATE.flatMap((k) =>
  ["bs", "en"].flatMap((jez) => ["p", "k"].map((oblik) => ({ kod: `${k.id}-${jez}-${oblik}`, knjiga: k, jez, oblik }))),
);

export const citacUrl = (id, jez) => `/citaj/${id}/?lang=${jez}`;
