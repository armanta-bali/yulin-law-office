import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.yulinlawoffice.com";
  const pages = ["", "/tentang", "/layanan", "/insight", "/kontak"];
  const articles = getAllPosts().map((p) => `/insight/${p.slug}`);

  return [...pages, ...articles].map((path) => ({ url: `${baseUrl}${path}` }));
}
