/**
 * Tanıtım sürümü ayarları.
 *
 * Giriş bilgileri bilerek herkese açıktır (demo-hesaplar.json); bu yüzden sunucu, veri değiştiren
 * istekleri geri çevirir (src/proxy.ts). Gerçek kullanıma geçerken ortam değişkeni olarak
 * DEMO_MODU=kapali verilir ve hesapların şifresi değiştirilir.
 */
import demo from "./demo-hesaplar.json";

export const DEMO_MODU = process.env.DEMO_MODU !== "kapali";
export const DEMO_MESAJI = "Bu bir tanıtım sitesi, değişiklikler kaydedilmez.";
export const DEMO_GIRISI = DEMO_MODU ? { sifre: demo.sifre, hesaplar: demo.hesaplar } : null;

/** Tohumdaki örnek kişilerin adresleri. */
export const ORNEK_EPOSTALAR = demo.ornekEpostalar;

/** NextAuth'un kendi istekleri: giriş, çıkış, oturum. */
const OTURUM = /^\/api\/auth\/(signin|callback|signout|session|_log)(\/|$)/;

/** Tanıtımda denenebilenler: yalnız tanıtım üyesinin kendi etkinlik kaydına dokunur ya da ödemeyi canlandırır. */
const DENENEBILIR = ["/api/events/register", "/api/events/unregister", "/api/portal/payments/process"];

export function demodaKapali(yol: string, metot: string): boolean {
  if (!DEMO_MODU || ["GET", "HEAD", "OPTIONS"].includes(metot)) return false;
  return !OTURUM.test(yol) && !DENENEBILIR.includes(yol);
}
