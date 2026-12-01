import type { MetadataRoute } from "next";
import { getHizmetler } from "@/lib/data/hizmetler";
import { getKonumlar } from "@/lib/data/konumlar";
import { getBlogKategorileri, getBlogYazilari } from "@/lib/data/blog";
import { SITE_URL } from "@/lib/seo/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [hizmetler, konumlar, yazilar, blogKategorileri] = await Promise.all([
    getHizmetler(),
    getKonumlar(),
    getBlogYazilari(),
    getBlogKategorileri(),
  ]);
  const sonYazi = yazilar[0];

  const statik: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/hizmetler`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/hizmet-bolgeleri`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/hakkimizda`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/iletisim`, changeFrequency: "yearly", priority: 0.6 },
    {
      url: `${SITE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.7,
      ...(sonYazi ? { lastModified: sonYazi.guncellemeTarihi ?? sonYazi.yayinTarihi } : {}),
    },
  ];

  const blogKategoriSayfalari: MetadataRoute.Sitemap = blogKategorileri.map((k) => ({
    url: `${SITE_URL}/blog/kategori/${k.slug}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const blogYazilari: MetadataRoute.Sitemap = yazilar.map((y) => ({
    url: `${SITE_URL}/blog/${y.slug}`,
    lastModified: y.guncellemeTarihi ?? y.yayinTarihi,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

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

  return [...statik, ...hizmetSayfalari, ...landingler, ...blogKategoriSayfalari, ...blogYazilari];
}
