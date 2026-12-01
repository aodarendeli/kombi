import type { MetadataRoute } from "next";
import { getHizmetler } from "@/lib/data/hizmetler";
import { getKonumlar } from "@/lib/data/konumlar";
import { SITE_URL } from "@/lib/seo/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [hizmetler, konumlar] = await Promise.all([getHizmetler(), getKonumlar()]);

  const statik: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/hizmetler`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/hizmet-bolgeleri`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/hakkimizda`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/iletisim`, changeFrequency: "yearly", priority: 0.6 },
  ];

  const hizmetSayfalari: MetadataRoute.Sitemap = hizmetler.map((h) => ({
    url: `${SITE_URL}/hizmetler/${h.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const landingler: MetadataRoute.Sitemap = hizmetler.flatMap((h) =>
    konumlar.map((k) => ({
      url: `${SITE_URL}/${h.slug}/${k.slug}`,
      changeFrequency: "monthly",
      priority: k.tip === "sehir" ? 0.7 : 0.9,
    })),
  );

  return [...statik, ...hizmetSayfalari, ...landingler];
}
