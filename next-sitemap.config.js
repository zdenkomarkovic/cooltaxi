/** @type {import('next-sitemap').IConfig} */

// Datum poslednje stvarne izmene sadrzaja po stranici (YYYY-MM-DD).
// Azuriraj datum samo kada se sadrzaj stranice zaista promeni.
const DEFAULT_LASTMOD = "2026-12-02";
const lastmodByPath = {
  "/": "2026-12-19",
  "/taksi-nis-broj-telefona": "2026-12-19",
  "/blog/taxi-aerodrom-nis-konstantin-veliki": "2026-12-19",
  "/blog/taxi-nis-skoplje-sofija": "2026-12-19",
  "/blog/cenovnik-taxi-nis-kako-se-racuna-cena": "2026-12-19",
  "/blog": "2026-12-19",
  "/cenovnik": "2026-12-19",
  "/destinacije": "2026-12-19",
  "/destinacije/aerodrom-nis": "2026-12-19",
  "/destinacije/skoplje": "2026-12-19",
  "/destinacije/sofija": "2026-12-19",
  "/destinacije/sokobanja": "2026-12-19",
  "/destinacije/pirot": "2026-12-19",
  "/destinacije/novi-sad": "2026-12-19",
};

module.exports = {
  siteUrl: "https://www.taxinis.rs",
  // robots.txt generise app/robots.js
  generateRobotsTxt: false,
  sitemapSize: 5000,
  exclude: ["/private/*", "/robots.txt"],
  transform: async (config, path) => ({
    loc: path,
    lastmod: `${lastmodByPath[path] || DEFAULT_LASTMOD}T00:00:00.000Z`,
  }),
};
