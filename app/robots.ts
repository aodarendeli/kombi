import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/config";

// /_next/ ENGELLENMEMELİ: sayfanın CSS/JS dosyaları ve next/image ile sunulan
// görseller oradan gelir. Engellenirse Google sayfayı düzgün render edemez ve
// görseller Google Görseller'e giremez.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
