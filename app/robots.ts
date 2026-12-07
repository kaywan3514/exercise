import { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/checkout", "/profile"],
    },
    sitemap: "https://your-domain.vercel.app/sitemap.xml",
  };
}
