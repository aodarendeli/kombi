// Özel isimlere Türkçe ek eklemek için yardımcılar. Konum adları veriden
// geldiği için "Beşiktaş'ta", "Şişli'de" gibi ekler sabit yazılamaz.

const KALIN_UNLULER = "aıou";
const UNLULER = "aıoueiöü";
const SERT_UNSUZLER = "fstkçşhp";

function sonUnlu(kelime: string): string | undefined {
  const kucuk = kelime.toLocaleLowerCase("tr");
  for (let i = kucuk.length - 1; i >= 0; i--) {
    if (UNLULER.includes(kucuk[i])) return kucuk[i];
  }
  return undefined;
}

/** Bulunma eki: "Beşiktaş" → "Beşiktaş'ta", "Şişli" → "Şişli'de", "Bağcılar" → "Bağcılar'da" */
export function bulunmaEki(ad: string): string {
  const sonHarf = ad.toLocaleLowerCase("tr").at(-1) ?? "";
  const unlu = sonUnlu(ad);
  const a = unlu && KALIN_UNLULER.includes(unlu) ? "a" : "e";
  const d = SERT_UNSUZLER.includes(sonHarf) ? "t" : "d";
  return `${ad}'${d}${a}`;
}
