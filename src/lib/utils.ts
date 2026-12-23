export function slugify(text: string): string {
  const turkishMap: Record<string, string> = {
    'ş': 's', 'Ş': 'S', 'ı': 'i', 'İ': 'I', 'ç': 'c', 'Ç': 'C',
    'ü': 'u', 'Ü': 'U', 'ö': 'o', 'Ö': 'O', 'ğ': 'g', 'Ğ': 'G',
  };
  return text
    .split('')
    .map(char => turkishMap[char] || char)
    .join('')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Başarısız yanıttaki gerekçeyi okur; yoksa verilen metni döndürür. */
export async function hataMetni(res: Response, yedek: string): Promise<string> {
  const veri = await res.json().catch(() => null);
  return veri?.error ?? veri?.message ?? yedek;
}

/* Etkinlik saatleri Türkiye saatidir (UTC+3, yaz saati yok). Sunucu UTC ile çalıştığı için Date'in yerel saat
   işlevleri 3 saat geri gösterir; gün ve saat bu yüzden aşağıdaki işlevlerle okunur ve yazılır. */
const TR_FARKI = 3 * 60 * 60 * 1000;

/** Türkiye saatini getUTC* işlevleriyle veren tarih. Yalnız göstermek içindir, karşılaştırmada kullanılmaz. */
export function trTarih(tarih: Date | string): Date {
  return new Date(new Date(tarih).getTime() + TR_FARKI);
}

/** <input type="datetime-local"> değeri, Türkiye saatiyle: 2027-07-22T09:00 */
export function trGirdi(tarih: Date | string): string {
  return trTarih(tarih).toISOString().slice(0, 16);
}

/** Formdan gelen saati (Türkiye saati) gerçek zamana çevirir. */
export function trGirdiden(deger: string): Date {
  return new Date(/Z$|[+-]\d\d:\d\d$/.test(deger) ? deger : `${deger}+03:00`);
}
