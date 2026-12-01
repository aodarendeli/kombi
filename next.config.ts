import type { NextConfig } from "next";

// Kaldırılan mahalle sayfaları → bağlı oldukları ilçe sayfası (kalıcı 301).
// Mahalleler artık ilçe sayfalarının "Hizmet Verdiğimiz Mahalleler" listesinde.
const kaldirilanMahalleler: Record<string, string> = {
  sirinevler: "bahcelievler",
  yenibosna: "bahcelievler",
  atakoy: "bakirkoy",
  halkali: "kucukcekmece",
};

const hizmetSluglari =
  "kombi-servisi|petek-temizligi|klima-servisi|klima-gaz-dolumu|klima-montaji";

const nextConfig: NextConfig = {
  output: "standalone", // Docker imajı için (bkz. Dockerfile)
  // VPS (2 çekirdek) üzerinde ~280 hizmet×konum OG görseli paralel üretilirken
  // varsayılan 60 sn sınırı aşılıyor; build'in tamamlanması için yükseltildi.
  staticPageGenerationTimeout: 600,
  allowedDevOrigins: ["*.devtunnels.ms"],
  async redirects() {
    return Object.entries(kaldirilanMahalleler).map(([mahalle, ilce]) => ({
      source: `/:hizmet(${hizmetSluglari})/${mahalle}`,
      destination: `/:hizmet/${ilce}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
