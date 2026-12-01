import { ornekYorumlar } from "@/lib/data/ornek-yorumlar";

export type Puan = 1 | 2 | 3 | 4 | 5;

export type Yorum = {
  id: string;
  ad: string; // gizlilik için "Ayşe K." biçiminde
  ilceSlug: string; // lib/data/konumlar.ts slug'ı
  hizmetSlug: string; // lib/data/hizmetler.ts slug'ı
  puan: Puan;
  metin: string;
  tarih: string; // ISO 8601, ör. "2026-09-14"
  kaynak: "google" | "site";
  /**
   * true: geliştirme için uydurulmuş örnek veri. Production build'de
   * gösterilmez — sahte tüketici yorumu yayınlamak hem yasal risk hem
   * Google yönergesi ihlalidir.
   */
  ornek?: boolean;
};

export type YorumOzeti = {
  ortalama: number; // 1 ondalık, ör. 4.8
  adet: number;
};

// Örnek yorumlar yalnızca geliştirmede görünür. Production'da önizleme için
// ORNEK_YORUMLARI_GOSTER=1 ile açılabilir (canlı sitede AÇMAYIN).
const ornekleriGoster =
  process.env.NODE_ENV !== "production" || process.env.ORNEK_YORUMLARI_GOSTER === "1";

// TODO: Backend/CMS hazır olduğunda bu fonksiyonun gövdesi `await fetch(...)`
// veya veritabanı sorgusuna dönüşecek (ör. Google Business Profile API'den
// çekilip onaylanan yorumlar). Çağıran kod değişmeyecek.
async function tumYorumlar(): Promise<Yorum[]> {
  const gercekYorumlar: Yorum[] = [];
  return ornekleriGoster ? [...gercekYorumlar, ...ornekYorumlar] : gercekYorumlar;
}

/** En yeni yorumlar önce. */
export async function getYorumlar(
  { limit, ilceSlug }: { limit?: number; ilceSlug?: string } = {},
): Promise<Yorum[]> {
  const yorumlar = (await tumYorumlar())
    .filter((y) => !ilceSlug || y.ilceSlug === ilceSlug)
    .sort((a, b) => b.tarih.localeCompare(a.tarih));
  return limit ? yorumlar.slice(0, limit) : yorumlar;
}

export async function getYorumOzeti(): Promise<YorumOzeti | undefined> {
  const yorumlar = await tumYorumlar();
  if (yorumlar.length === 0) return undefined;
  const toplam = yorumlar.reduce((t, y) => t + y.puan, 0);
  return {
    ortalama: Math.round((toplam / yorumlar.length) * 10) / 10,
    adet: yorumlar.length,
  };
}
