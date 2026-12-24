import { pages } from "./src/studio.ts";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { loadEnv } from "vite";
const site = new URL(
  loadEnv("production", process.cwd()).VITE_SITE_URL ||
    "https://whygtech.vercel.app",
).origin;
const template = readFileSync("dist/index.html", "utf8");
for (const p of pages) {
  const url = site + p.path,
    title =
      (p.path === "/" ? "Web development in Chikkamagaluru" : p.name) +
      " | WhyG";
  const dir = "dist" + p.path;
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    dir + "/index.html",
    template.replace(
      "<title>WhyG</title>",
      `<title>${title}</title><link rel="canonical" href="${url}"><meta name="description" content="${p.description}"><meta property="og:title" content="${title}"><meta property="og:description" content="${p.description}"><meta property="og:url" content="${url}"><meta property="og:image" content="${site}/share.png"><meta property="og:type" content="website"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: title, url, description: p.description, publisher: { "@type": "Organization", name: "WhyG", url: site } })}</script>`,
    ),
  );
}
writeFileSync("dist/404.html", template);
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages.map((p) => "<url><loc>" + site + p.path + "</loc></url>").join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + site + "/sitemap.xml",
);
