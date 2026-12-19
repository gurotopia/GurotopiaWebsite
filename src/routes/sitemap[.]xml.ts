import { createFileRoute } from "@tanstack/react-router";
import { getDocPaths } from "@/lib/docs";

const BASE_URL = "https://gurotopia.yoruakio.xyz";

// @note map a doc path (relative to content/docs) to its public url
function docUrl(path: string) {
  if (path === "index.mdx") return `${BASE_URL}/introduction`;
  return `${BASE_URL}/${path.replace(/\.mdx$/, "")}`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          `  <url><loc>${BASE_URL}/</loc><changefreq>weekly</changefreq><priority>1</priority></url>`,
          ...getDocPaths().map(
            (path) =>
              `  <url><loc>${docUrl(path)}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`,
          ),
        ];

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...entries,
          "</urlset>",
        ].join("\n");

        return new Response(xml, {
          headers: { "Content-Type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
