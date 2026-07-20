import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

const baseUrl = "https://sailaundry.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    "/pricing",
    "/gallery",
    "/branches",
    "/contact",
  ];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
  );
}
