export const genres = [
  "Todos",
  "Romance",
  "Mangá",
  "Fantasia",
  "Ficção Científica",
  "Suspense",
];

function makeCoverSvg({ title, author, genre, bgFrom, bgTo }) {
  const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const safeAuthor = author.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const safeGenre = genre.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="440" viewBox="0 0 320 440">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgFrom}" />
          <stop offset="100%" stop-color="${bgTo}" />
        </linearGradient>
      </defs>
      <rect width="320" height="440" rx="16" fill="url(#g)" />
      <rect x="20" y="20" width="280" height="400" rx="12" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2" />
      <rect x="36" y="42" width="120" height="28" rx="14" fill="rgba(255,255,255,0.18)" />
      <text x="96" y="61" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">${safeGenre}</text>
      <foreignObject x="36" y="110" width="248" height="210">
        <div xmlns="http://www.w3.org/1999/xhtml" style="color:#ffffff;font-family:system-ui,sans-serif;font-size:24px;font-weight:800;line-height:1.25;">
          ${safeTitle}
        </div>
      </foreignObject>
      <line x1="36" y1="355" x2="284" y2="355" stroke="rgba(255,255,255,0.3)" stroke-width="1.5" />
      <text x="36" y="388" fill="rgba(255,255,255,0.9)" font-family="sans-serif" font-size="15">${safeAuthor}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const books = [
  {
    id: 1,
    title: "Para Todos os Garotos que Já Amei",
    author: "Jenny Han",
    genre: "Romance",
    pages: 320,
    available: true,
    cover: makeCoverSvg({
      title: "Para Todos os Garotos que Já Amei",
      author: "Jenny Han",
      genre: "Romance",
      bgFrom: "#9333ea",
      bgTo: "#db2777",
    }),
  },
  {
    id: 2,
    title: "Demon Slayer: Kimetsu no Yaiba — Vol. 1",
    author: "Koyoharu Gotouge",
    genre: "Mangá",
    pages: 192,
    available: true,
    cover: makeCoverSvg({
      title: "Demon Slayer: Kimetsu no Yaiba — Vol. 1",
      author: "Koyoharu Gotouge",
      genre: "Mangá",
      bgFrom: "#6d28d9",
      bgTo: "#1e1b4b",
    }),
  },
  {
    id: 3,
    title: "Jujutsu Kaisen — Vol. 1",
    author: "Gege Akutami",
    genre: "Mangá",
    pages: 192,
    available: true,
    cover: makeCoverSvg({
      title: "Jujutsu Kaisen — Vol. 1",
      author: "Gege Akutami",
      genre: "Mangá",
      bgFrom: "#4c1d95",
      bgTo: "#312e81",
    }),
  },
  {
    id: 4,
    title: "A Hipótese do Amor",
    author: "Ali Hazelwood",
    genre: "Romance",
    pages: 336,
    available: true,
    cover: makeCoverSvg({
      title: "A Hipótese do Amor",
      author: "Ali Hazelwood",
      genre: "Romance",
      bgFrom: "#a855f7",
      bgTo: "#c026d3",
    }),
  },
  {
    id: 5,
    title: "O Príncipe Cruel",
    author: "Holly Black",
    genre: "Fantasia",
    pages: 322,
    available: true,
    cover: makeCoverSvg({
      title: "O Príncipe Cruel",
      author: "Holly Black",
      genre: "Fantasia",
      bgFrom: "#581c87",
      bgTo: "#701a75",
    }),
  },
  {
    id: 6,
    title: "Spy x Family — Vol. 1",
    author: "Tatsuya Endo",
    genre: "Mangá",
    pages: 216,
    available: true,
    cover: makeCoverSvg({
      title: "Spy x Family — Vol. 1",
      author: "Tatsuya Endo",
      genre: "Mangá",
      bgFrom: "#7e22ce",
      bgTo: "#3b0764",
    }),
  },
  {
    id: 7,
    title: "Duna",
    author: "Frank Herbert",
    genre: "Ficção Científica",
    pages: 680,
    available: true,
    cover: makeCoverSvg({
      title: "Duna",
      author: "Frank Herbert",
      genre: "Ficção Científica",
      bgFrom: "#4338ca",
      bgTo: "#6b21a8",
    }),
  },
  {
    id: 8,
    title: "A Paciente Silenciosa",
    author: "Alex Michaelides",
    genre: "Suspense",
    pages: 364,
    available: true,
    cover: makeCoverSvg({
      title: "A Paciente Silenciosa",
      author: "Alex Michaelides",
      genre: "Suspense",
      bgFrom: "#2e1065",
      bgTo: "#4c0519",
    }),
  },
  {
    id: 9,
    title: "Heartstopper: Dois Garotos, Um Encontro",
    author: "Alice Oseman",
    genre: "Romance",
    pages: 288,
    available: true,
    cover: makeCoverSvg({
      title: "Heartstopper: Dois Garotos, Um Encontro",
      author: "Alice Oseman",
      genre: "Romance",
      bgFrom: "#8b5cf6",
      bgTo: "#ec4899",
    }),
  },
];