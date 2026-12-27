import type { APIRoute } from "astro";

// Every page in this folder, except the ones search engines should not list
const hidden = ["404", "gracias"];
const pages = Object.keys(import.meta.glob("./*.astro"))
  .map((file) => file.replace("./", "").replace(".astro", ""))
  .filter((page) => !hidden.includes(page))
  .map((page) => (page === "index" ? "/" : `/${page}/`))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((page) => `  <url><loc>${new URL(page, site)}</loc></url>`).join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } }
  );
};
