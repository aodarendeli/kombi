import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/brand/Logo";
import { isletme } from "@/lib/data/isletme";
import { ogFontlari, publicGorselDataUrl } from "@/lib/seo/og";

export const alt = `${isletme.ad} – İstanbul Kombi ve Klima Teknik Servisi`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [fonts, arkaPlan] = await Promise.all([
    ogFontlari(),
    publicGorselDataUrl("/images/kombi-bakim-teknik-servis.jpg"),
  ]);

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
        <img
          src={arkaPlan}
          alt=""
          width={1200}
          height={800}
          style={{ position: "absolute", right: -260, top: -60, width: 1000, height: 667, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(90deg, #1a0e10 0%, #1a0e10 45%, rgba(26,14,16,0.75) 70%, rgba(26,14,16,0.2) 100%)",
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

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
            <span style={{ fontSize: 64, fontWeight: 800, color: "#fff", lineHeight: 1.08 }}>
              İstanbul Kombi ve Klima Servisi
            </span>
            <span style={{ fontSize: 26, fontWeight: 600, color: "rgba(255,255,255,0.72)", marginTop: 20 }}>
              Aynı gün servis · Ücretsiz arıza tespiti · Garantili işçilik
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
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
            <span style={{ fontSize: 24, fontWeight: 600, color: "rgba(255,255,255,0.6)" }}>
              eflteknikservis.com
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
