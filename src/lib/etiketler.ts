/* Veritabanındaki kodların ekranda görünen karşılıkları */
const ETIKETLER: Record<string, string> = {
  SEKTOR: "Sektör",
  DERNEK: "Dernek",
  TIMFED: "TIMFED",
  DERNEKLERDEN: "Derneklerden",
  ONAYLANDI: "Onaylandı",
  BEKLEMEDE: "Beklemede",
  IPTAL: "İptal",
};

export function etiket(kod: string): string {
  return ETIKETLER[kod] ?? kod;
}
