import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema, localBusinessSchema } from "@/lib/seo/schema";
import { isletme } from "@/lib/data/isletme";
import { SITE_URL } from "@/lib/seo/config";
import { getIlceler } from "@/lib/data/konumlar";

// Türkçe karakterler (ğ, ş, ı, İ) latin-ext alt kümesinde — eksik olursa
// fallback font'a düşer ve layout kayması (CLS) oluşur.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${isletme.ad} – İstanbul Kombi ve Klima Teknik Servisi`,
    template: `%s | ${isletme.ad}`,
  },
  description:
    "İstanbul geneli kombi ve klima teknik servisi. Aynı gün yerinde müdahale, ücretsiz arıza tespiti, garantili işçilik. Hemen arayın.",
  applicationName: isletme.ad,
  authors: [{ name: isletme.ad }],
  generator: "Next.js",
  keywords: [
    "kombi servisi",
    "klima servisi",
    "kombi tamiri",
    "klima bakımı",
    "İstanbul teknik servis",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: isletme.ad,
    title: `${isletme.ad} – İstanbul Kombi ve Klima Teknik Servisi`,
    description:
      "İstanbul geneli kombi ve klima için aynı gün, garantili teknik servis.",
  },
  twitter: {
    card: "summary_large_image",
    title: isletme.ad,
    description: "İstanbul geneli garantili kombi ve klima teknik servisi.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2b161b",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const ilceler = await getIlceler();

  return (
    <html lang="tr" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd
          data={[organizationSchema(), websiteSchema(), localBusinessSchema(ilceler.map((k) => k.ad))]}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
