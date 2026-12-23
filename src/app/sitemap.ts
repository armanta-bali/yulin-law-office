import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.yulinlawoffice.com";

  return ["", "/tentang", "/layanan", "/insight", "/kontak"].map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
