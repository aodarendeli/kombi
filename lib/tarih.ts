const bicim = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Istanbul",
});

/** "2026-12-01" → "1 Aralık 2026" */
export function tarihYaz(iso: string): string {
  return bicim.format(new Date(`${iso}T12:00:00+03:00`));
}
