import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Newspaper } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BlogListe } from "@/components/blog/BlogListe";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import {
  getBlogKategorileri,
  getBlogKategorisi,
  getKategoriYazilari,
} from "@/lib/data/blog";
import { SITE_URL } from "@/lib/seo/config";

type Props = { params: Promise<{ kategori: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const kategoriler = await getBlogKategorileri();
  return kategoriler.map((k) => ({ kategori: k.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const k = await getBlogKategorisi(kategori);
  if (!k) return {};
  const title = `${k.ad} Yazıları`;
  return {
    title,
    description: k.aciklama,
    alternates: { canonical: `/blog/kategori/${k.slug}` },
    openGraph: { title, description: k.aciklama, url: `${SITE_URL}/blog/kategori/${k.slug}` },
  };
}

export default async function BlogKategoriPage({ params }: Props) {
  const { kategori } = await params;
  const [k, kategoriler, yazilar] = await Promise.all([
    getBlogKategorisi(kategori),
    getBlogKategorileri(),
    getKategoriYazilari(kategori),
  ]);
  if (!k) notFound();

  const breadcrumbItems = [
    { name: "Anasayfa", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: k.ad, path: `/blog/kategori/${k.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />
      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={Newspaper}
        title={k.ad}
        description={k.aciklama}
      />
      <BlogListe yazilar={yazilar} kategoriler={kategoriler} aktifKategori={k.slug} />
      <CtaBanner />
    </>
  );
}
