import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/brand/Logo";

// Organization / LocalBusiness JSON-LD'deki `logo` alanı için kare PNG
// (Google, logo için en az 112x112 piksel raster görsel önerir).
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
        }}
      >
        <LogoMark size={420} />
      </div>
    ),
    { width: 512, height: 512 },
  );
}
