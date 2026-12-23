/**
 * Cerez Politikasi sayfasi
 * Web sitesinde kullanilan cerezler hakkinda bilgilendirme.
 */

import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description:
    "Manisa İnşaat Malzemecileri Derneği Çerez Politikası — web sitemizde kullanılan çerezler ve yönetimi hakkında bilgilendirme.",
};

export default function CerezPolitikasiPage() {
  return (
    <>
      <PageHeader
        title="Çerez Politikası"
        subtitle="Web sitemizde kullanılan çerezler hakkında bilgilendirme"
        breadcrumbs={[{ label: "Çerez Politikası" }]}
      />

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="space-y-10">
            {/* 1. Cerez Nedir? */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                1. Çerez Nedir?
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Bu web sitesi, kullanıcı deneyimini iyileştirmek ve site
                işlevselliğini sağlamak amacıyla çerezler (cookies)
                kullanmaktadır. Çerezler, web sitesini ziyaret ettiğinizde
                cihazınıza kaydedilen küçük metin dosyalarıdır.
              </p>
            </div>

            {/* 2. Kullanilan Cerez Turleri */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                2. Kullanılan Çerez Türleri
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-neutral-200">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-primary-50">
                      <th className="px-4 py-3 font-semibold text-primary-800">
                        Çerez Adı
                      </th>
                      <th className="px-4 py-3 font-semibold text-primary-800">
                        Türü
                      </th>
                      <th className="px-4 py-3 font-semibold text-primary-800">
                        Amacı
                      </th>
                      <th className="px-4 py-3 font-semibold text-primary-800">
                        Süresi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-neutral-700">
                    <tr className="border-t border-neutral-100">
                      <td className="px-4 py-3 font-mono text-xs">
                        next-auth.session-token
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-primary-100 text-primary-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          Zorunlu
                        </span>
                      </td>
                      <td className="px-4 py-3">Oturum yönetimi</td>
                      <td className="px-4 py-3">Oturum süresi</td>
                    </tr>
                    <tr className="border-t border-neutral-100 bg-neutral-50/50">
                      <td className="px-4 py-3 font-mono text-xs">
                        next-auth.csrf-token
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-primary-100 text-primary-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          Zorunlu
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        Güvenlik (CSRF koruması)
                      </td>
                      <td className="px-4 py-3">Oturum süresi</td>
                    </tr>
                    <tr className="border-t border-neutral-100">
                      <td className="px-4 py-3 font-mono text-xs">
                        next-auth.callback-url
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-primary-100 text-primary-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          Zorunlu
                        </span>
                      </td>
                      <td className="px-4 py-3">Yönlendirme bilgisi</td>
                      <td className="px-4 py-3">Oturum süresi</td>
                    </tr>
                    <tr className="border-t border-neutral-100 bg-neutral-50/50">
                      <td className="px-4 py-3 font-mono text-xs">
                        cookie-consent
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-primary-100 text-primary-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          Zorunlu
                        </span>
                      </td>
                      <td className="px-4 py-3">Çerez tercihi kaydı</td>
                      <td className="px-4 py-3">1 yıl</td>
                    </tr>
                    <tr className="border-t border-neutral-100">
                      <td className="px-4 py-3 font-mono text-xs">_ga</td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-accent-100 text-accent-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          Analitik
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        Google Analytics ziyaretçi takibi
                      </td>
                      <td className="px-4 py-3">2 yıl</td>
                    </tr>
                    <tr className="border-t border-neutral-100 bg-neutral-50/50">
                      <td className="px-4 py-3 font-mono text-xs">_gid</td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-accent-100 text-accent-700 text-xs font-medium px-2 py-0.5 rounded-full">
                          Analitik
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        Google Analytics oturum takibi
                      </td>
                      <td className="px-4 py-3">24 saat</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. Cerez Kategorileri */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                3. Çerez Kategorileri
              </h2>
              <ul className="list-disc list-inside space-y-2 text-neutral-700 leading-relaxed">
                <li>
                  <strong>Zorunlu Çerezler:</strong> Site işlevselliğini sağlar,
                  devre dışı bırakılamaz.
                </li>
                <li>
                  <strong>Analitik Çerezler:</strong> Ziyaretçi istatistikleri
                  toplar, anonim veriler içerir.
                </li>
                <li>
                  <strong>Pazarlama Çerezleri:</strong> Şu an
                  kullanılmamaktadır.
                </li>
              </ul>
            </div>

            {/* 4. Cerez Yonetimi */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                4. Çerez Yönetimi
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Tarayıcı ayarlarınızdan çerezleri yönetebilir veya
                silebilirsiniz. Ancak zorunlu çerezleri devre dışı bırakmak
                sitenin düzgün çalışmamasına neden olabilir.
              </p>
            </div>

            {/* 5. Iletisim */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-4">
                5. İletişim
              </h2>
              <div className="bg-neutral-50 rounded-2xl p-6 space-y-2 text-neutral-700">
                <p className="font-semibold text-primary-800">
                  Manisa İnşaat Malzemecileri Derneği
                </p>
                <p>
                  <strong>Web:</strong>{" "}
                  <span className="text-accent-600">cetingungor.org.tr</span>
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
