import { readFile } from "node:fs/promises";
import { join } from "node:path";

// ImageResponse (OG, apple-icon, logo.png) için ortak yardımcılar.
// Build sırasında Node runtime'da çalışır; dosyalar proje kökünden okunur.

export async function ogFontlari() {
  const [extraBold, semiBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Poppins-ExtraBold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Poppins-SemiBold.ttf")),
  ]);
  return [
    { name: "Poppins", data: extraBold, weight: 800 as const, style: "normal" as const },
    { name: "Poppins", data: semiBold, weight: 600 as const, style: "normal" as const },
  ];
}

export async function publicGorselDataUrl(yol: string) {
  const veri = await readFile(join(process.cwd(), "public", yol));
  return `data:image/jpeg;base64,${veri.toString("base64")}`;
}
