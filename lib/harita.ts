import { isletme } from "@/lib/data/isletme";

// Google Maps linkleri adres verisinden üretilir — adres değişirse harita,
// yol tarifi ve JSON-LD `hasMap` birlikte güncellenir (NAP tutarlılığı).

const adresSorgusu = () =>
  encodeURIComponent(
    `${isletme.adres.acikAdres}, ${isletme.adres.ilce}, ${isletme.adres.il}`,
  );

/** <iframe> için gömülü harita adresi (API anahtarı gerektirmez). */
export function haritaEmbedUrl(): string {
  return `https://www.google.com/maps?q=${adresSorgusu()}&output=embed`;
}

/** Ziyaretçinin konumundan işletmeye yol tarifi. */
export function yolTarifiUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${adresSorgusu()}`;
}

/** Adresi Google Haritalar'da açan link (JSON-LD `hasMap`). */
export function haritaUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${adresSorgusu()}`;
}
