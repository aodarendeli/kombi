import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BlogListe } from "@/components/blog/BlogListe";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { getBlogKategorileri, getBlogYazilari } from "@/lib/data/blog";
import { SITE_URL } from "@/lib/seo/config";
import { isletme } from "@/lib/data/isletme";

const title = `Kombi ve Klima Blogu: Bakım ve Tasarruf | ${isletme.ad}`;
const description =
  "Kombi bakımı, basınç sorunları, petek temizliği, klima gaz dolumu ve doğalgaz tasarrufu üzerine teknisyenlerimizden pratik ve güncel rehber yazılar.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: `${SITE_URL}/blog`, type: "website" },
};

const breadcrumbItems = [
  { name: "Anasayfa", path: "/" },
  { name: "Blog", path: "/blog" },
];

export default async function BlogPage() {
  const [yazilar, kategoriler] = await Promise.all([getBlogYazilari(), getBlogKategorileri()]);

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />
      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={Newspaper}
        title="Kombi ve Klima Blogu"
        description="Kombi ve klimanızı daha verimli, daha güvenli ve daha uzun ömürlü kullanmanız için teknisyenlerimizden pratik bilgiler."
      />
      <BlogListe yazilar={yazilar} kategoriler={kategoriler} />
      <CtaBanner />
    </>
  );
}
