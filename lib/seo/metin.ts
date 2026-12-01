// Title ve description üretimi için yardımcılar.
// Google, title'ı ~60, description'ı ~160 karakterden sonra kırpar. Şablonla
// üretilen metinlerde ilçe/hizmet adı uzunluğu değiştiği için, en zengin
// adaydan başlayıp sınıra sığan ilkini seçeriz — kelime ortasından kesmeyiz.

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;

/** Sınıra sığan ilk adayı döndürür; hiçbiri sığmazsa sonuncuyu kelime sınırında kısaltır. */
export function sigdir(adaylar: string[], max: number): string {
  const uygun = adaylar.find((a) => a.length <= max);
  if (uygun) return uygun;
  const son = adaylar[adaylar.length - 1];
  const kesik = son.slice(0, max - 1);
  return `${kesik.slice(0, kesik.lastIndexOf(" "))}…`;
}
