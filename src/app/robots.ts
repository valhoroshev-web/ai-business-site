import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const ready = process.env.SITE_READY_FOR_INDEXING === "true";
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://ai-profi.pro").replace(/\/$/, "");

  return {
    // Робот должен прочитать noindex в HTML и X-Robots-Tag даже при отключённой индексации.
    rules: {
      userAgent: "*",
      allow: ready ? "/" : undefined,
      disallow: ["/api/", "/signin", "/signup", "/blog-details", "/blog-sidebar", "/error"],
    },
    sitemap: ready ? site + "/sitemap.xml" : undefined,
  };
}
