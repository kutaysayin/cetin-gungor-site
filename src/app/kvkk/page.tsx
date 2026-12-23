/**
 * KVKK Aydinlatma Metni sayfasi
 * 6698 sayili Kisisel Verilerin Korunmasi Kanunu kapsaminda aydinlatma metni.
 */

import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description:
    "Manisa İnşaat Malzemecileri Derneği KVKK Aydınlatma Metni — 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerinizin işlenmesine ilişkin bilgilendirme.",
};

export default function KVKKPage() {
  return (
    <>
      <PageHeader
        title="KVKK Aydınlatma Metni"
        subtitle="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni"
        breadcrumbs={[{ label: "KVKK Aydınlatma Metni" }]}
      />

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="space-y-10">
            {/* 1. Veri Sorumlusu */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                1. Veri Sorumlusu
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Manisa İnşaat Malzemecileri Derneği (&quot;Dernek&quot;) olarak
                kişisel verilerinizin güvenliğine önem veriyoruz. 6698 sayılı
                Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;)
                kapsamında aşağıdaki aydınlatma metnini bilginize sunuyoruz.
              </p>
            </div>

            {/* 2. Islenen Kisisel Veriler */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                2. İşlenen Kişisel Veriler
              </h2>
              <ul className="list-disc list-inside space-y-2 text-neutral-700 leading-relaxed">
                <li>
                  <strong>Kimlik bilgileri:</strong> Ad, soyad
                </li>
                <li>
                  <strong>İletişim bilgileri:</strong> E-posta adresi, telefon
                  numarası, adres
                </li>
                <li>
                  <strong>Mesleki bilgiler:</strong> Firma adı, sektör, unvan
                </li>
                <li>
                  <strong>Dijital veriler:</strong> IP adresi, çerez verileri,
                  site kullanım istatistikleri
                </li>
                <li>
                  <strong>Üyelik bilgileri:</strong> Üyelik tarihi, aidat
                  durumu, etkinlik katılım bilgileri
                </li>
              </ul>
            </div>

            {/* 3. Kisisel Verilerin Islenme Amaci */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                3. Kişisel Verilerin İşlenme Amacı
              </h2>
              <ul className="list-disc list-inside space-y-2 text-neutral-700 leading-relaxed">
                <li>Dernek üyelik işlemlerinin yürütülmesi</li>
                <li>Etkinlik ve toplantı organizasyonu</li>
                <li>Aidat takibi ve mali işlemlerin yürütülmesi</li>
                <li>İletişim faaliyetlerinin yürütülmesi</li>
                <li>Yasal yükümlülüklerin yerine getirilmesi</li>
                <li>Dernek faaliyetleri hakkında bilgilendirme</li>
              </ul>
            </div>

            {/* 4. Kisisel Verilerin Aktarilmasi */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                4. Kişisel Verilerin Aktarılması
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Kişisel verileriniz, yasal zorunluluklar çerçevesinde yetkili
                kamu kurumlarına ve iş ortaklarımıza aktarılabilir. Verileriniz
                yurt dışına aktarılmamaktadır.
              </p>
            </div>

            {/* 5. Kisisel Veri Toplamanin Yontemi ve Hukuki Sebebi */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                5. Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Kişisel verileriniz; web sitemiz, üyelik başvuru formu, iletişim
                formu ve etkinlik kayıt formları aracılığıyla elektronik ortamda
                toplanmaktadır. Hukuki sebepler: açık rıza, sözleşmenin
                kurulması/ifası, hukuki yükümlülük, meşru menfaat.
              </p>
            </div>

            {/* 6. KVKK Madde 11 Kapsamindaki Haklariniz */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                6. KVKK Madde 11 Kapsamındaki Haklarınız
              </h2>
              <ul className="list-disc list-inside space-y-2 text-neutral-700 leading-relaxed">
                <li>
                  Kişisel verilerinizin işlenip işlenmediğini öğrenme
                </li>
                <li>İşlenmişse buna ilişkin bilgi talep etme</li>
                <li>
                  İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını
                  öğrenme
                </li>
                <li>
                  Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri
                  bilme
                </li>
                <li>
                  Eksik veya yanlış işlenmişse düzeltilmesini isteme
                </li>
                <li>
                  KVKK&apos;nın 7. maddesinde öngörülen şartlar çerçevesinde
                  silinmesini/yok edilmesini isteme
                </li>
                <li>
                  Düzeltme/silme işlemlerinin aktarılmış üçüncü kişilere
                  bildirilmesini isteme
                </li>
                <li>
                  İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla
                  analiz edilmesi suretiyle aleyhinize bir sonucun ortaya
                  çıkmasına itiraz etme
                </li>
                <li>
                  Kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız
                  halinde zararın giderilmesini talep etme
                </li>
              </ul>
            </div>

            {/* 7. Veri Saklama Suresi */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                7. Veri Saklama Süresi
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Kişisel verileriniz, işlenme amacının gerektirdiği süre boyunca
                ve yasal yükümlülüklerin öngördüğü zorunlu saklama süreleri
                boyunca muhafaza edilir. Üyelik sona erdikten sonra yasal
                zorunluluklar dışında verileriniz silinir veya anonim hale
                getirilir.
              </p>
            </div>

            {/* 8. Iletisim */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                8. İletişim
              </h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Kişisel verilerinizle ilgili taleplerinizi aşağıdaki iletişim
                bilgileri üzerinden iletebilirsiniz:
              </p>
              <div className="bg-neutral-50 rounded-2xl p-6 space-y-2 text-neutral-700">
                <p className="font-semibold text-primary-800">
                  Manisa İnşaat Malzemecileri Derneği
                </p>
                <p>
                  <strong>Adres:</strong> Laleli Mah. Mimar Sinan Blv. No:45
                  Kat:3, Şehzadeler/Manisa
                </p>
                <p>
                  <strong>E-posta:</strong>{" "}
                  <a
                    href="mailto:kvkk@cetingungor.org.tr"
                    className="text-accent-600 hover:underline"
                  >
                    kvkk@cetingungor.org.tr
                  </a>
                </p>
                <p>
                  <strong>Telefon:</strong>{" "}
                  <a
                    href="tel:+902362314567"
                    className="text-accent-600 hover:underline"
                  >
                    (236) 231 45 67
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
