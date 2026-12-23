/**
 * Yayındaki veritabanını günceller: `npm run build` içinde, derlemeden önce çalışır.
 *
 *  1. İlk tohumdan kalan Türkçe harfsiz metinleri düzeltir (metin-duzeltme.json). Yalnız değeri ilk
 *     tohumla birebir aynı kalmış alanlara dokunur; sonradan eklenen ya da değiştirilen kayda dokunmaz.
 *  2. Tanıtım hesaplarının şifresini src/lib/demo-hesaplar.json'daki şifreye getirir (DEMO_MODU=kapali ise atlar).
 *
 * Satır eklemez, satır silmez; tekrar çalıştırmak zararsızdır. Hata olursa yazar, derlemeyi durdurmaz.
 */
import { readFileSync } from "node:fs";
import pg from "pg";
import bcrypt from "bcryptjs";

const oku = (yol) => JSON.parse(readFileSync(new URL(yol, import.meta.url), "utf8"));
const adres = process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL;

async function calistir(db) {
  const alanlar = oku("./metin-duzeltme.json");
  let metin = 0;
  for (const [alan, ciftler] of Object.entries(alanlar)) {
    const [tablo, sutun] = alan.split(".");
    for (const [eski, yeni] of ciftler) {
      const s = await db.query(
        `UPDATE "${tablo}" SET "${sutun}" = $1 WHERE "${sutun}" = $2`,
        [yeni, eski]
      );
      metin += s.rowCount;
    }
  }
  console.log(`[canli-duzelt] düzeltilen alan: ${metin}`);

  if (process.env.DEMO_MODU !== "kapali") {
    const demo = oku("../src/lib/demo-hesaplar.json");
    let hesap = 0;
    const { rows } = await db.query(`SELECT id, password FROM "User" WHERE email = ANY($1)`, [demo.ornekEpostalar]);
    for (const u of rows) {
      if (await bcrypt.compare(demo.sifre, u.password)) continue;
      await db.query(`UPDATE "User" SET password = $1 WHERE id = $2`, [await bcrypt.hash(demo.sifre, 12), u.id]);
      hesap++;
    }
    console.log(`[canli-duzelt] şifresi değiştirilen tanıtım hesabı: ${hesap}`);
  }
}

if (!adres) {
  console.log("[canli-duzelt] veritabanı adresi yok, atlandı");
} else {
  const db = new pg.Client({ connectionString: adres, connectionTimeoutMillis: 15000 });
  try {
    await db.connect();
    await db.query("BEGIN");
    await calistir(db);
    await db.query("COMMIT");
  } catch (e) {
    await db.query("ROLLBACK").catch(() => {});
    console.error("[canli-duzelt] yapılamadı, veritabanı değişmedi:", e.message);
  } finally {
    await db.end().catch(() => {});
  }
}
