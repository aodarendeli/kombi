import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/brand/Logo";
import { isletme } from "@/lib/data/isletme";
import { ogFontlari, publicGorselDataUrl } from "@/lib/seo/og";

// Tüm sayfaların paylaşım (Open Graph) görseli bu tek şablondan üretilir:
// solda logo + sayfaya özel başlık + telefon, sağda konuyla ilgili fotoğraf.

export const OG_BOYUT = { width: 1200, height: 630 };

export async function ogKartiOlustur({
  baslik,
  altBaslik = "Aynı gün servis · Ücretsiz arıza tespiti · Garantili işçilik",
  gorselYolu = "/images/kombi-bakim-teknik-servis.jpg",
}: {
  baslik: string;
  altBaslik?: string;
  gorselYolu?: string;
}) {
  const [fonts, arkaPlan] = await Promise.all([ogFontlari(), publicGorselDataUrl(gorselYolu)]);
  const alanAdi = new URL(isletme.domain).host;
  // Uzun ilçe+hizmet adları ("Gaziosmanpaşa Klima Gaz Dolumu") taşmasın
  const baslikBoyutu = baslik.length > 30 ? 54 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#1a0e10",
          fontFamily: "Poppins",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (Satori) içinde next/image çalışmaz */}
        <img
          src={arkaPlan}
          alt=""
          width={780}
          height={630}
          style={{ position: "absolute", left: 420, top: 0, width: 780, height: 630, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage:
              "linear-gradient(90deg, #1a0e10 0%, #1a0e10 36%, rgba(26,14,16,0.82) 58%, rgba(26,14,16,0.25) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <LogoMark size={84} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 48, fontWeight: 800, color: "#fff", lineHeight: 1 }}>EFL</span>
              <span style={{ fontSize: 18, fontWeight: 600, color: "#f4594c", letterSpacing: 5, marginTop: 6 }}>
                TEKNİK SERVİS
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
            <span style={{ fontSize: baslikBoyutu, fontWeight: 800, color: "#fff", lineHeight: 1.08 }}>
              {baslik}
            </span>
            <span style={{ fontSize: 26, fontWeight: 600, color: "rgba(255,255,255,0.72)", marginTop: 20 }}>
              {altBaslik}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#ca0700",
                color: "#fff",
                borderRadius: 999,
                padding: "16px 32px",
                fontSize: 32,
                fontWeight: 800,
              }}
            >
              {isletme.telefonGorunen}
            </div>
            <span style={{ fontSize: 24, fontWeight: 600, color: "rgba(255,255,255,0.6)" }}>{alanAdi}</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_BOYUT, fonts },
  );
}
