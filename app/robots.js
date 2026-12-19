export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/private/", "/api/", "/recenzija"],
      },
    ],
    sitemap: "https://www.taxinis.rs/sitemap.xml",
  };
}
