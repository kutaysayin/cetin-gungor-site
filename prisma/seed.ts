import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";
import demo from "../src/lib/demo-hesaplar.json";

const url = process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString: url });
const prisma = new PrismaClient({ adapter }) as unknown as PrismaClient;

async function main() {
  console.log("Tohum verisi yükleniyor...");

  // Mevcut verileri temizle
  await prisma.payment.deleteMany();
  await prisma.newsletter.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.eventRegistration.deleteMany();
  await prisma.user.deleteMany();
  await prisma.galleryPhoto.deleteMany();
  await prisma.galleryAlbum.deleteMany();
  await prisma.advantage.deleteMany();
  await prisma.publication.deleteMany();
  await prisma.memberCompany.deleteMany();
  await prisma.workGroup.deleteMany();
  await prisma.event.deleteMany();
  await prisma.news.deleteMany();
  await prisma.boardMember.deleteMany();
  await prisma.siteSettings.deleteMany();

  console.log("Mevcut veriler temizlendi.");

  // 1. Site Ayarlari
  await prisma.siteSettings.create({
    data: {
      name: "Çetin Güngör - Manisa İnşaat Malzemecileri Derneği",
      description:
        "Manisa ve çevresindeki inşaat malzemeleri sektörü esnaf ve ticaret erbabının ortak çıkarları doğrultusunda faaliyet gösteren profesyonel meslek kuruluşu.",
      address: "Manisa Organize Sanayi Bölgesi, Manisa",
      phone: "0236 555 12 34",
      email: "info@cetingungor.org.tr",
      socialMedia: JSON.stringify({
        instagram: "https://instagram.com/cetingungormanisa",
        facebook: "https://facebook.com/cetingungormanisa",
        twitter: "https://twitter.com/cetingungormanisa",
        linkedin: "https://linkedin.com/company/cetingungormanisa",
        youtube: "https://youtube.com/@cetingungormanisa",
      }),
    },
  });

  console.log("Site ayarları oluşturuldu.");

  // 2. Yonetim Kurulu Uyeleri
  const boardMembers = [
    {
      name: "Çetin Güngör",
      title: "Başkan",
      company: "Güngör Yapı Malzemeleri",
      bio: "Manisa inşaat malzemeleri sektöründe 25 yılı aşkın deneyimiyle faaliyet gösteren Çetin Güngör, 2020 yılından bu yana dernek başkanlığını yürüten bir lider olarak sektöre önemli katkılar sunmaktadır. Güngör Yapı Malzemeleri'nin kurucusu ve yönetim kurulu başkanı olarak sektörün gelişimi, esnaf haklarının korunması ve derneğimizin kurumsallaşma sürecinde belirleyici roller üstlenmiştir. Sanayi Odası ve TIMFED nezdinde aktif temsilcilik görevlerini sürdüren Güngör, Manisa'nın yapı sektörü ekosisteminin güçlenmesi için kesintisiz çaba göstermektedir.",
      order: 0,
      period: "2024-2028",
      active: true,
    },
    {
      name: "Ali Yılmaz",
      title: "Başkan Yardımcısı",
      company: "Yılmaz İnşaat",
      bio: "Yılmaz İnşaat'ın sahibi Ali Yılmaz, 18 yıldır inşaat malzemeleri ve satış sektöründe aktif olarak çalışmaktadır. Dernekte başkan yardımcısı görevini üstlenen Yılmaz, özellikle üye ilişkileri, fuarlar ve sektöre yeni giren işletmelerin yönlendirilmesi konularında önemli görevler ifa etmektedir. Ayrıca Ege Bölge İnşaat Malzemecileri platformunda Manisa temsilcisi olarak derneği temsil etmektedir.",
      order: 1,
      period: "2024-2028",
      active: true,
    },
    {
      name: "Mehmet Demir",
      title: "Genel Sekreter",
      company: "Demir Yapı Market",
      bio: "Demir Yapı Market'in üç nesil sürdürülen aile işletmesinin başında bulunan Mehmet Demir, derneğimizin idari ve kurumsal hafızasının önemli bir parçasıdır. Genel sekreter sıfatıyla yönetim kurulu kararlarının kayıt altına alınması, resmi yazışmalar ve üye kayıt işlemlerinin düzenlenmesinde kritik bir rol üstlenmektedir. Manisa Ticaret ve Sanayi Odası ile koordinasyonu sağlayan Demir, sektörel diyaloğun güçlendirilmesine büyük katkı sunmaktadır.",
      order: 2,
      period: "2024-2028",
      active: true,
    },
    {
      name: "Ayşe Kaya",
      title: "Sayman",
      company: "Kaya Ticaret",
      bio: "Mali müşavirlik altyapısına sahip Ayşe Kaya, Kaya Ticaret'in genel müdürlüğünü üstlenmekte olup derneğimizin mali işlerini titizlikle yönetmektedir. Sayman olarak bütçe planlama, gelir-gider takibi ve mali raporlama konularında profesyonel bir yaklaşım sergilemektedir. Kaya, kadın girişimcilerin sektördeki görünürlüğünün arttırılmasına yönelik çalışmalar yürüterek gençler için mentorluk programları düzenlenmesine de ön ayak olmaktadır.",
      order: 3,
      period: "2024-2028",
      active: true,
    },
    {
      name: "Hasan Çelik",
      title: "Üye",
      company: "Çelik Malzeme",
      bio: "Çelik Malzeme'nin kurucusu Hasan Çelik, bölgede demir-çelik ve yapı malzemeleri ticaretinde 20 yılı aşkın bir kariyere sahiptir. Yönetim kurulu üyesi sıfatıyla özellikle teknik komiteler, mevzuat takibi ve sektörde standardizasyon çalışmalarında aktif rol oynamaktadır. Üye dernekle ilişkiler komitesinde de görev yapan Çelik, sektörün ulusal ve uluslararası platformlarda temsili konusunda değerli katkılar sağlamaktadır.",
      order: 4,
      period: "2024-2028",
      active: true,
    },
  ];

  for (const member of boardMembers) {
    await prisma.boardMember.create({ data: member });
  }

  console.log("Yönetim kurulu üyeleri oluşturuldu.");

  // Tarihler icin yardimci
  const now = new Date("2026-04-09");
  const daysAgo = (n: number) => new Date(now.getTime() - n * 86400000);

  // 3. Haberler
  const newsItems = [
    // SEKTOR haberleri (4 adet)
    {
      title: "2026 Yılı İnşaat Malzemeleri Fiyat Endeksi Açıklandı",
      slug: "2026-insaat-malzemeleri-fiyat-endeksi-aciklandi",
      category: "SEKTOR",
      featured: true,
      publishedAt: daysAgo(5),
      authorName: "Sektör Masası",
      excerpt:
        "Türkiye İnşaat Malzemeleri Sanayicileri Derneği, 2026 yılı ilk çeyrek fiyat endeksini açıkladı. Demir-çelik ve çimento fiyatlarında belirgin artışlar göze çarpıyor.",
      content: `Türkiye İnşaat Malzemeleri Sanayicileri Derneği (TİMSAD) tarafından yayımlanan 2026 yılı ilk çeyrek fiyat endeksine göre, temel yapı malzemelerinde bir önceki yılın aynı dönemine kıyasla yüzde on üç ile yüzde yirmi üç arasında değişen oranlarda fiyat artışı yaşanmıştır. En yüksek artış, inşaat demiri ve lamine çatı malzemelerinde gözlemlenirken çimento ve tuğla fiyatlarındaki yükseliş görece sınırlı kalmıştır.

Raporda belirtilen temel nedenlerin başında enerji maliyetlerindeki artış, döviz kurundaki dalgalanmalar ve ham madde teminindeki aksaklıklar gelmektedir. Uzmanlar, ikinci çeyrekte de benzer bir seyrin devam edebileceğini ifade ederken sektörel talep canlanmasının fiyatlar üzerindeki baskıyı daha da arttırabileceği uyarısında bulunmaktadır.

Manisa İnşaat Malzemecileri Derneği olarak, üyelerimizi bu gelişmeler hakkında bilgilendirmek ve ortaya çıkan zorluklarla birlikte baş etme stratejileri geliştirmek için yakın zamanda özel bir panel düzenleyeceğiz. Üye işletmelerimizin fiyat politikaları ve stok yönetimi konusunda destek talep etmeleri halinde teknik ekibimiz hazır bulunmaktadır.`,
    },
    {
      title: "Cephe Sistemlerinde Yeni Yangın Güvenliği Yönetmeliği Yürürlüğe Girdi",
      slug: "cephe-sistemleri-yangin-guvenligi-yonetmeligi",
      category: "SEKTOR",
      featured: false,
      publishedAt: daysAgo(18),
      authorName: "Mevzuat Birimi",
      excerpt:
        "Bayındırlık ve İskân Bakanlığı tarafından hazırlanan yeni yangın güvenliği yönetmeliği, dış cephe ve yalıtım malzemeleri üretici ve satıcılarını doğrudan etkiliyor.",
      content: `Bayındırlık ve İskân Bakanlığı'nın yayımladığı yeni yangın güvenliği yönetmeliği, 1 Nisan 2026 tarihi itibarıyla yürürlüğe girerek cephe kaplama ve ısı yalıtım malzemeleri sektöründe önemli değişikliklere yol açmaktadır. Yönetmelik kapsamında; bina dış cephelerinde kullanılacak malzemelerin en az A1 ya da A2 yangına dayanıklılık sınıfına sahip olması zorunlu kılınmış, C sınıfı veya altındaki malzemelerin kullanımı yurt genelinde yasaklanmıştır.

Uygulamayı denetlemekle yükümlü olan belediye fen işleri müdürlüklerinin ve yapı denetim kuruluşlarının net bir program çerçevesinde harekete geçmesi beklenmekte olup, sertifikasyon süreçleri de hızlandırılmaktadır. Uyumsuz malzemelerin piyasadan çekilmesi aşamasında işletmeler, mevcut stoklarını nakde dönüştürmek ya da ürün yelpazelerini hızla güncellemek durumunda kalacaklar.

Manisa İnşaat Malzemecileri Derneği, bu yönetmeliği derin bir dikkatle incelemekte; üye işletmelerin compliance (uyum) süreçlerinde aksaksız destek alabilmesi için bir danışmanlık protokolü geliştirmektedir. Detaylı bilgilendirme ve sorularınız için dernek sekreterliğimizle iletişime geçmenizi öneririz.`,
    },
    {
      title: "Ege Bölgesi İnşaat Sektörü 2025 Yılını Büyüme ile Kapattı",
      slug: "ege-bolgesi-insaat-sektoru-2025-yili-degerlendirme",
      category: "SEKTOR",
      featured: false,
      publishedAt: daysAgo(35),
      authorName: "Araştırma Birimi",
      excerpt:
        "TürkStat verilerine göre Ege Bölgesi inşaat sektörü 2025 yılında yüzde sekiz büyüme kaydetti. Manisa ili bu performansın önde gelen katkı sağlayanları arasında yer aldı.",
      content: `Türkiye İstatistik Kurumu'nun (TürkStat) 2025 yılı sonu verilerine göre, Ege Bölgesi inşaat sektörü bir önceki yıla kıyasla yüzde sekiz büyüme kaydetmiştir. Bu oran, ülke ortalamasının belirgin biçimde üzerinde olup bölgenin sanayi ve konut yatırımlarındaki güçlenmesini yansıtıyor. Manisa ilindeki organize sanayi bölgeleri genişlemesi ve kentsel dönüşüm projeleri, bu büyümeye önemli katkı sağlamıştır.

Raporun dikkat çeken bulguları arasında inşaat ruhsatlarındaki artış, yabancı sermayeli projelerin bölgeye çekimi ve kamu alt yapı yatırımlarının ivmelenmesi yer almaktadır. Manisa Büyükşehir Belediyesi'nin son birkaç yılda hayata geçirdiği projeler, inşaat malzemeleri piyasasına önemli bir canlılık kazandırmıştır.

Derneğimiz bu gelişmelerin üye işletmelerimize sürekli kaynak olarak yansıması için Manisa Büyükşehir Belediyesi İmar ve Şehircilik Dairesi ile aktif diyalog içindedir. Bölgesel büyüme trendi, yakın vadede yapı malzemeleri talebinin artmasını destekleyecek gözükmektedir.`,
    },
    {
      title: "Deprem Yönetmeliği Kapsamında Yapı Malzemelerinde Zorunlu Sertifikasyon Genişledi",
      slug: "deprem-yonetmeligi-zorunlu-sertifikasyon",
      category: "SEKTOR",
      featured: true,
      publishedAt: daysAgo(52),
      authorName: "Teknik Komite",
      excerpt:
        "Güncellenen deprem yönetmeliği uyarınca kolon, kiriş ve temel sistemleri için kullanılan malzemelerin zorunlu TSE sertifikasyonu kapsamına alınması sektörde yeni düzenlemeler gerektiriyor.",
      content: `Afet ve Acil Durum Yönetimi Başkanlığı (AFAD) ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın ortaklaşa hazırlanan güncel deprem yönetmeliğinin yapı malzemeleri sertifikasyonuna ilişkin eki 15 Şubat 2026 tarihinde Resmi Gazete'de yayımlanarak yürürlüğe girdi. Buna göre kolon, kiriş ve temel yapılarında kullanılan beton, çelik ve ankraj malzemeleri TSE zorunlu belgelendirme kapsamına alınmıştır.

Yönetmelikteki değişiklikler, bayi ve distribütörlerin envanter yönetimine de doğrudan etki etmektedir. Belgesiz malzeme satışı yapan işletmelere uygulanacak idari para cezaları ile satış durdurma yaptırımları ciddi boyutlara ulaşmaktadır. Sektör aktörleri, bu sürecin geçiş döneminin asıl zorluğu olacağını vurgulamaktadır.

Dernek olarak Mevzuat Komisyonumuz bu düzenlemelere ilişkin kapsamlı bir kıyaslama rehberi hazırlamış olup üye işletmelerimize dağıtılmak üzere baskı sürecindedir. Belgelendirme konusundaki destek ve sorularınız için komisyon başkanınız Hasan Çelik ile doğrudan iletişime geçebilirsiniz.`,
    },

    // DERNEK haberleri (4 adet)
    {
      title: "Olağan Genel Kurul Toplantısı Başarıyla Tamamlandı",
      slug: "olagan-genel-kurul-toplantisi-tamamlandi",
      category: "DERNEK",
      featured: true,
      publishedAt: daysAgo(10),
      authorName: "Dernek Sekreterya",
      excerpt:
        "Manisa İnşaat Malzemecileri Derneği'nin 2026 yılı olağan genel kurulu gerçekleştirildi. Toplantıda mali tablo onaylandı, yeni dönem hedefleri belirlendi.",
      content: `Manisa İnşaat Malzemecileri Derneği'nin 2026 yılı Olağan Genel Kurul Toplantısı, 5 Nisan 2026 Pazar günü Manisa Büyükşehir Belediyesi Konferans Salonu'nda 87 üye işletme temsilcisinin katılımıyla gerçekleştirildi. Toplantıda 2025 yılı faaliyet raporu ve mali tablolar oybirliğiyle kabul edildi.

Yönetim Kurulu Başkanı Çetin Güngör, açılış konuşmasında derneğimizin 2025 yılında kazandığı yeni üyeleri, gerçekleştirilen eğitim ve fuarcılık faaliyetlerini ve TIMFED nezdinde sağladığımız temsil başarısını vurguladı. 2026-2028 dönemi için hazırlanan stratejik plan da üyelerin onayına sunuldu ve kabul gördü.

Toplantının gündem dışında kalan serbest konuşma bölümünde üyeler, fiyat artışları, mevzuat uyum süreleri ve genç girişimci desteği konularında öneri ve görüşlerini paylaşarak aktif bir katılım sergiledi. Bir sonraki olağanüstü genel kurul gerektiği takdirde üç ay içinde yapılacağı da duyuruldu.`,
    },
    {
      name: "Yönetim Kurulu Yıllık Bütçe ve Faaliyet Planını Onayladı",
      title: "Yönetim Kurulu Yıllık Bütçe ve Faaliyet Planını Onayladı",
      slug: "yonetim-kurulu-butce-faaliyet-plan-2026",
      category: "DERNEK",
      featured: false,
      publishedAt: daysAgo(22),
      authorName: "Dernek Sekreterya",
      excerpt:
        "Mart 2026 yönetim kurulu toplantısında 2026 yılı bütçesi ve faaliyet planı onaylandı. Eğitim, fuarcılık ve dijital dönüşüm odaklı yatırımlar ön plana çıktı.",
      content: `Manisa İnşaat Malzemecileri Derneği Yönetim Kurulu'nun Mart 2026 olağanüstü toplantısında 2026 yılı bütçesi ve faaliyet planı oybirliğiyle kabul edildi. Toplam bütçenin yüzde kırk beşi eğitim faaliyetleri ve kapasite geliştirme programlarına, yüzde yirmisi fuar organizasyonları ve katılımlarına, yüzde on beşi dijital altyapı yatırımına ve kalan bölümü operasyonel giderlere ayrıldı.

Başkan Çetin Güngör, onaylanan planın Manisa sektörünün ulusal gündeme taşınmasında etkili bir araç olacağını belirterek yeni döneme ilişkin iyimserliği yansıtan bir konuşma yaptı. Sayman Ayşe Kaya ise bütçe kalemi detaylarını ve tasarruf öngörülen harcamaları kurula aktarırken mali disiplinin her aşamada korunması gerektiğini vurguladı.

Faaliyet planının önemli maddelerinden birini oluşturan dijital üye portalı projesinin Haziran 2026'ya kadar tamamlanması planlanmaktadır. Ayrıca gençlik komisyonu kurulmasına yönelik ön çalışmaların başlatılması da kabul edilen maddeler arasında yer aldı.`,
    },
    {
      title: "Dernek Üyelerine Yönetim Becerisi ve Muhasebe Eğitimi Verildi",
      slug: "uyelere-yonetim-muhasebe-egitimi",
      category: "DERNEK",
      featured: false,
      publishedAt: daysAgo(48),
      authorName: "Eğitim Komisyonu",
      excerpt:
        "Eğitim Komisyonu tarafından düzenlenen işletme yönetimi ve ön muhasebe eğitimi programına 34 üye işletme temsilcisi katıldı.",
      content: `Manisa İnşaat Malzemecileri Derneği Eğitim Komisyonu'nun organizasyonuyla düzenlenen iki günlük işletme yönetimi ve ön muhasebe eğitimi, 10-11 Şubat 2026 tarihlerinde Manisa Ticaret ve Sanayi Odası toplantı salonunda gerçekleştirildi. Programa 34 üye işletme sahibi ve yöneticisi katıldı.

Eğitimin ilk günü, temel finans okur-yazarlığına ilişkin çalıştay ile stok yönetimi ilkeleri üzerine yoğunlaşırken ikinci gün dijital muhasebe yazılımları ve e-belge sistemleri konuları işlendi. Eğitmen olarak görev yapan Serbest Mali Müşavir Özlem Şahin, büyük bir ilgiyle karşılanan sunumlarında sektöre özel pratik uygulamalara geniş yer verdi.

Eğitim sonucunda hazırlanan geri bildirim formlarında katılımcılar yüzde doksan beşlik bir memnuniyet oranı kaydetmiş ve bunun gibi etkinliklerin yıl boyunca daha sık düzenlenmesi talep edilmiştir. Eğitim Komisyonu, bir sonraki programı Mayıs 2026 için daha geniş bir kapsam ve katılımcıyla planlamaktadır.`,
    },
    {
      title: "Üye İşletme Ziyaret Programı Tamamlandı: Saha Gözlemleri Raporlandı",
      slug: "uye-isletme-ziyaret-programi-tamamlandi",
      category: "DERNEK",
      featured: false,
      publishedAt: daysAgo(70),
      authorName: "Ali Yılmaz",
      excerpt:
        "Başkan Yardımcısı Ali Yılmaz liderliğindeki heyet, Ocak ayında 20 üye işletmeyi ziyaret ederek saha gözlemlerini tamamladı. Raporun temel bulguları paylaşılıyor.",
      content: `Dernek Başkan Yardımcısı Ali Yılmaz ve iki yönetim kurulu üyesi eşliğindeki heyet, Ocak 2026 boyunca 20 üye işletmeyi yerinde ziyaret etti. Programın amacı, üyelerin güncel sorunlarını doğrudan sahada tespit etmek ve stratejik plan için somut veri toplamaktır.

Ziyaret raporuna göre işletmelerin başlıca sorunları; artan kira maliyetleri, nitelikli eleman teminindeki güçlükler ve tedarik süreçlerindeki belirsizlikler olarak sıralanmaktadır. Özellikle KOBİ desteklerine erişimde bürokratik engellerden yakınan işletme sahipleri, dernekten lobi ve aracılık desteği talep etmiştir.

Ziyaret bulguları yönetim kuruluna sunulmuş olup bu bulgular ışığında eğitim programı içerikleri revize edilmiş ve yeni bir üye destek hattı oluşturulmuştur. Ziyaret programının yıllık periyodik bir uygulama olarak sürdürülebilmesi için gereken kaynaklar bütçede ayrılmıştır.`,
    },

    // TIMFED haberleri (2 adet)
    {
      title: "TIMFED 2026 Olağanüstü Genel Kurulu Ankara'da Yapıldı",
      slug: "timfed-2026-olaganustu-genel-kurulu",
      category: "TIMFED",
      featured: true,
      publishedAt: daysAgo(14),
      authorName: "TIMFED Haber Merkezi",
      excerpt:
        "Türkiye İnşaat Malzemecileri Federasyonu'nun olağanüstü genel kurulunda sektöre ilişkin kritik kararlar alındı. Manisa Derneği de bu toplantıda temsil edildi.",
      content: `Türkiye İnşaat Malzemecileri Federasyonu (TIMFED), 28 Mart 2026 tarihinde Ankara Kongre Merkezi'nde olağanüstü genel kurul toplantısı düzenledi. Yurt genelinden 38 üye derneğin temsilcilerinin katıldığı toplantıda federasyonun 2026-2028 stratejik planı ve bütçesi oylandı. Manisa İnşaat Malzemecileri Derneği'ni Başkan Çetin Güngör temsil etti.

Toplantının en kritik gündemi, son iki yılda yaşanan fiyat artışlarına ve KOBİ'lerin hammadde teminindeki zorluklara karşı federasyon düzeyi ortak savunuculuk stratejisinin şekillenmesiydi. Alınan kararlar arasında Hazine ve Maliye Bakanlığı ile görüşme talebinde bulunulması, KOSGEB destek paketlerinin güncellenmesi için ortak bildiri hazırlanması ve bölgesel federasyon temsilciliklerinin güçlendirilmesi yer aldı.

Manisa Derneği bu süre içinde sunulan tekliflerin birçoğuna destek vermiş ve Ege Bölgesi'nin özel koşullarını vurgulayan ek bir mutabakat notu toplantıya sunmuştur. Federasyon kararları yakın zamanda üye derneklere resmi yazışmayla iletilecektir.`,
    },
    {
      title: "TIMFED Sektör Raporu: Türkiye İnşaat Malzemeleri İhracatı Yüzde On Beş Arttı",
      slug: "timfed-sektor-raporu-insaat-ihracat-artisi",
      category: "TIMFED",
      featured: false,
      publishedAt: daysAgo(42),
      authorName: "TIMFED Araştırma Birimi",
      excerpt:
        "TIMFED'in 2025 yılı ihracat raporuna göre Türkiye inşaat malzemeleri ihracatı 8,4 milyar dolara ulaşarak yüzde on beş artış kaydetti.",
      content: `Türkiye İnşaat Malzemecileri Federasyonu (TIMFED) tarafından yayımlanan 2025 yılı ihracat raporuna göre, Türkiye'nin inşaat malzemeleri sektörü ihracatı bir önceki yıla kıyasla yüzde on beş artışla 8,4 milyar dolara ulaşmıştır. En yüksek ihracat payı seramik kaplamalar, cam sistemleri ve saniter ürünlerde gerçekleşmiştir.

Raporda Orta Asya, Orta Doğu ve Afrika pazarlarının Türkiye kökenli yapı malzemeleri için en dinamik talebi oluşturan bölgeler olduğu vurgulanmaktadır. AB ülkeleri de özellikle sürdürülebilir bina malzemeleri ve yalıtım sistemleri alanında dikkat çeken alımlar yapmıştır.

TIMFED Genel Başkanı, ihracat alanındaki bu başarının sürekliliğini sağlamak için üretici-ihracatçı-bayi zincirindeki iş birliğinin kritik öneme sahip olduğunu vurgulamıştır. Derneğimiz, üye işletmelere ihracata yönelik destek programları ve Ticaret Bakanlığı ihracat teşvikleri hakkında bilgi sunmaya hazırdır.`,
    },

    // DERNEKLERDEN haberleri (2 adet)
    {
      title: "İzmir Yapı Malzemecileri Derneği ile Kardeş Dernek Protokolü İmzalandı",
      slug: "izmir-yapi-malzemecileri-kardes-dernek-protokolu",
      category: "DERNEKLERDEN",
      featured: false,
      publishedAt: daysAgo(28),
      authorName: "Dernek Sekreterya",
      excerpt:
        "Manisa ve İzmir inşaat malzemecileri dernekleri arasında iş birliği ve kardeş dernek protokolü imzalandı. Ortak eğitim ve fuar projeleri hayata geçirilecek.",
      content: `Manisa İnşaat Malzemecileri Derneği ile İzmir Yapı Malzemecileri ve Esnafı Derneği arasında 20 Mart 2026 tarihinde bir iş birliği ve kardeş dernek protokolü imzalandı. İzmir'deki Büyük Efes Oteli'nde gerçekleştirilen imza törenine her iki dernekten yönetim kurulu üyeleri katıldı.

Protokol çerçevesinde iki dernek; ortak fuarcılık projeleri, eğitim programları, hukuki ve mevzuat bilgi paylaşımı ile genç girişimci desteği konularında yıllık en az iki ortak etkinlik düzenlemeyi taahhüt etmiştir. Ayrıca her iki derneğin üye işletmelerine karşılıklı ziyaret ve iş birliği fırsatları sağlanacaktır.

Manisa Derneği Başkanı Çetin Güngör, kardeş dernek protokolünün iki kentin ekonomik dinamiklerini birbiriyle bütünleştirme yolunda önemli bir adım olduğunu belirtti. İlk ortak fuar projesinin Eylül 2026'da hayata geçirilmesi planlanmaktadır.`,
    },
    {
      title: "Ankara İnşaat Malzemecileri Derneği'nin Dijital Dönüşüm Deneyimi Paylaşımı",
      slug: "ankara-insaat-dijital-donusum-deneyimi",
      category: "DERNEKLERDEN",
      featured: false,
      publishedAt: daysAgo(60),
      authorName: "Araştırma Birimi",
      excerpt:
        "Ankara İnşaat Malzemecileri Derneği'nin üye işletmelere yönelik dijital dönüşüm programından elde ettiği deneyimler ve başarı hikayeleri Manisa Derneği ile paylaşıldı.",
      content: `Ankara İnşaat Malzemecileri Derneği Başkanı Ahmet Öztürk ve teknoloji danışmanları, 15 Şubat 2026 tarihinde bir ziyaret programı kapsamında Manisa'ya gelerek üye işletmelerin dijital dönüşüm süreçlerine ilişkin deneyimlerini paylaştı. Sunuş ve soru-cevap formatında yürütülen etkinliğe 28 üye işletme temsilcisi katıldı.

Ankara Derneği'nin iki yıl önce başladığı dijital dönüşüm programında işletmelerin e-ticaret platformlarına entegrasyonu, dijital stok takip sistemleri ve müşteri ilişkileri yönetimi yazılımlarının benimsenmesi gerçekleştirilmiş; bu uygulamaların üye işletmelerin cirosuna yıllık ortalama yüzde yirmi ila otuz arasında net katkı sağladığı aktarılmıştır.

Manisa Derneği bu deneyimlerden yola çıkarak kendi dijital dönüşüm programını 2026 yılı ikinci yarısı için gündemine almıştır. Eğitim Komisyonu, Ankara Derneği ile iş birliği içinde hazırlanacak bir pilot proje modeli üzerinde çalışmalarını sürdürmektedir.`,
    },
  ] as const;

  for (const item of newsItems) {
    await prisma.news.create({
      data: {
        title: item.title,
        slug: item.slug,
        category: item.category,
        featured: item.featured,
        publishedAt: item.publishedAt,
        authorName: item.authorName,
        excerpt: item.excerpt,
        content: item.content,
      },
    });
  }

  console.log("Haberler oluşturuldu.");

  // 4. Etkinlikler
  const events = [
    {
      title: "2026-2027 Dönemi Olağan Genel Kurul Toplantısı",
      slug: "2026-2027-donemi-genel-kurul-toplantisi",
      description:
        "Manisa İnşaat Malzemecileri Derneği'nin 2026-2027 dönemi olağan genel kurul toplantısı. Toplantıda yönetim kurulu faaliyet raporu, mali tablo denetim raporu ve 2027 yılı bütçe taslağı oylanacaktır. Tüm üye işletme temsilcilerinin katılımı beklenmektedir. Toplantıda dernek içeriğine ilişkin önerilerin sunulabilmesi için önerilerin en geç toplantı tarihinden on gün önce sekreterliğe bildirilmesi gerekmektedir.",
      date: new Date("2026-06-15T10:00:00"),
      endDate: new Date("2026-06-15T13:00:00"),
      location: "Manisa Büyükşehir Belediyesi Konferans Salonu, Manisa",
      capacity: 150,
    },
    {
      title: "Sektör Buluşma Etkinliği: Yapı Malzemeleri ve Gelecek",
      slug: "sektor-bulusma-etkinligi-yapi-malzemeleri-gelecek",
      description:
        "Ege Bölgesi inşaat malzemeleri sektörünün lider temsilcilerini bir araya getiren bu etkinlikte güncel piyasa eğilimleri, sürdürülebilir malzeme trendleri ve dijital ticaret fırsatları ele alınacaktır. İzmir, Aydın ve Muğla derneklerinin temsilcilerinin de katılması beklenen etkinlikte panel oturumları, ürün tanıtım alanları ve networking bölümü yer alacaktır. Erken kayıt fırsatını kaçırmayın.",
      date: new Date("2027-07-22T09:00:00"),
      endDate: new Date("2027-07-22T18:00:00"),
      location: "Manisa Büyükşehir Belediyesi Kültürpark Açıkhava Sahnesi, Manisa",
      capacity: 300,
    },
    {
      title: "TIMFED Ege Bölgesi Temsilciler Toplantısı",
      slug: "timfed-ege-bolgesi-temsilciler-toplantisi",
      description:
        "Türkiye İnşaat Malzemecileri Federasyonu'nun Ege Bölgesi temsilcilerini buluşturan bu çeyreklik toplantıda federasyon stratejik planı güncellemesi, bölgesel piyasa verileri ve yasal mevzuat değişikliklerinin bölgedeki etkileri tartışılacaktır. Manisa İnşaat Malzemecileri Derneği ev sahibi derneğimiz sıfatıyla toplantıya katkılarını sunacaktır. Toplantıya katılım, yönetim kurulu üyelerini ve komisyon başkanlarını kapsamaktadır.",
      date: new Date("2027-09-10T10:30:00"),
      endDate: new Date("2027-09-10T16:00:00"),
      location: "Manisa Ticaret ve Sanayi Odası Toplantı Salonu, Manisa",
      capacity: 80,
      fee: 500,
    },
  ];

  for (const event of events) {
    await prisma.event.create({ data: event });
  }

  console.log("Etkinlikler oluşturuldu.");

  // 5. Calisma Gruplari
  const workGroups = [
    {
      name: "Eğitim Komisyonu",
      description:
        "Üye işletme çalışanlarının mesleki gelişimini desteklemek amacıyla eğitim programları, seminerler ve sertifikasyon süreçlerini planlayan ve yürüten komisyon. Komisyon, yılda en az dört eğitim etkinliği düzenlemekte; içerik konusunda akademik kurumlar ve sertifikasyon organlarıyla iş birliği yapmaktadır.",
      members: JSON.stringify([
        "Ayşe Kaya",
        "Fatma Arslan",
        "İbrahim Şahin",
        "Zeynep Yıldırım",
        "Murat Özkan",
      ]),
      order: 0,
    },
    {
      name: "Fuarlar Komisyonu",
      description:
        "Yurt içi ve yurt dışı fuar katılımlarını organize eden, dernek üyelerinin kolektif fuar organizasyonlarından maksimum fayda sağlamasını destekleyen komisyon. Komisyon, CNR Expo, WIN İstanbul ve bölgesel fuar takvimlerini takip ederek üye işletmelerin katılımını koordine etmektedir.",
      members: JSON.stringify([
        "Ali Yılmaz",
        "Serkan Demir",
        "Nurcan Koç",
        "Burak Yıldız",
      ]),
      order: 1,
    },
    {
      name: "Mevzuat Komisyonu",
      description:
        "İnşaat malzemeleri sektörünü etkileyen yasal düzenleme, yönetmelik değişiklikleri ve standart güncellemelerini takip eden ve üye işletmelere zamanında bilgi sağlayan komisyon. Komisyon, Ticaret Bakanlığı, TSE ve ilgili resmi kuruluşlarla sürekli iletişim içinde bulunmaktadır.",
      members: JSON.stringify([
        "Hasan Çelik",
        "Leyla Aktaş",
        "Mustafa Karaca",
        "Emre Bulut",
        "Senem Yılmaz",
      ]),
      order: 2,
    },
    {
      name: "Sosyal Sorumluluk Komisyonu",
      description:
        "Derneğimizin toplumsal etki alanını genişleten sosyal sorumluluk projeleri, çevre duyarlılığı girişimleri ve toplumla bütünleşme çalışmalarını koordine eden komisyon. Komisyon; okul desteği, meslek lisesi iş birlikleri ve çevre bilinci kampanyaları gibi projeleri hayata geçirmektedir.",
      members: JSON.stringify([
        "Mehmet Demir",
        "Selin Kaya",
        "Ömer Polat",
        "Gamze Arslan",
      ]),
      order: 3,
    },
  ];

  for (const wg of workGroups) {
    await prisma.workGroup.create({ data: wg });
  }

  console.log("Çalışma grupları oluşturuldu.");

  // 6. Uye Sirketler
  const memberCompanies = [
    // Seramik & Fayans (4)
    {
      name: "Ege Seramik Market",
      owner: "Bülent Öztürk",
      sector: "Seramik & Fayans",
      address: "Yunusemre Mahallesi, Atatürk Caddesi No:45, Yunusemre / Manisa",
      phone: "0236 231 44 10",
      email: "info@egeseramik.com.tr",
      website: "https://www.egeseramik.com.tr",
      active: true,
    },
    {
      name: "Manisa Fayans Dünyası",
      owner: "Recep Kaplan",
      sector: "Seramik & Fayans",
      address: "Şehzadeler Mahallesi, İzmir Caddesi No:78, Şehzadeler / Manisa",
      phone: "0236 234 15 62",
      email: "info@manisafayans.com.tr",
      active: true,
    },
    {
      name: "Öztürk Seramik",
      owner: "Hikmet Öztürk",
      sector: "Seramik & Fayans",
      address: "Cumhuriyet Mahallesi, Kazım Karabekir Caddesi No:12, Turgutlu / Manisa",
      phone: "0236 312 88 20",
      email: "info@ozturkseramik.com.tr",
      website: "https://www.ozturkseramik.com.tr",
      active: true,
    },
    {
      name: "Şehzade Kaplama",
      owner: "Tayfun Arslan",
      sector: "Seramik & Fayans",
      address: "Yeni Mahalle, Ege Caddesi No:33, Akhisar / Manisa",
      phone: "0236 418 07 55",
      email: "info@sehzadekaplama.com.tr",
      active: true,
    },
    // Boya & Yalitim (3)
    {
      name: "Renk Dünyası Boya",
      owner: "Serdar Polat",
      sector: "Boya & Yalıtım",
      address: "Barbaros Mahallesi, Cumhuriyet Bulvarı No:91, Yunusemre / Manisa",
      phone: "0236 233 60 41",
      email: "info@renkdunyasi.com.tr",
      website: "https://www.renkdunyasi.com.tr",
      active: true,
    },
    {
      name: "Yıldırım Yalıtım Sistemleri",
      owner: "Fatih Yıldırım",
      sector: "Boya & Yalıtım",
      address: "Emre Mahallesi, Sanayii Caddesi No:22, Salihli / Manisa",
      phone: "0236 715 33 80",
      email: "info@yildirimyalitim.com.tr",
      active: true,
    },
    {
      name: "Manisa Boya Merkezi",
      owner: "Gülsen Akdeniz",
      sector: "Boya & Yalıtım",
      address: "Şehzadeler Mahallesi, Doğancılar Caddesi No:5, Şehzadeler / Manisa",
      phone: "0236 236 19 73",
      email: "info@manisaboyamerkezi.com.tr",
      active: true,
    },
    // Tesisat & Isitma (4)
    {
      name: "Aksu Tesisat",
      owner: "Orhan Aksu",
      sector: "Tesisat & Isıtma",
      address: "Organize Sanayi Bölgesi, 3. Cadde No:14, Yunusemre / Manisa",
      phone: "0236 239 50 04",
      email: "info@aksutesisat.com.tr",
      website: "https://www.aksutesisat.com.tr",
      active: true,
    },
    {
      name: "Merkez Isıtma Sistemleri",
      owner: "Cengiz Turan",
      sector: "Tesisat & Isıtma",
      address: "Şahintepe Mahallesi, İzmir Caddesi No:100, Şehzadeler / Manisa",
      phone: "0236 235 77 18",
      email: "info@merkezisitma.com.tr",
      active: true,
    },
    {
      name: "Güngör Tesisat",
      owner: "Sinan Güngör",
      sector: "Tesisat & Isıtma",
      address: "Atatürk Mahallesi, Bahar Sokak No:8, Turgutlu / Manisa",
      phone: "0236 313 24 66",
      email: "info@gungortesisat.com.tr",
      active: true,
    },
    {
      name: "Ege Kombi",
      owner: "Süleyman Çakır",
      sector: "Tesisat & Isıtma",
      address: "Yeni Sanayi Sitesi, 5. Blok No:18, Akhisar / Manisa",
      phone: "0236 414 92 37",
      email: "info@egekombi.com.tr",
      website: "https://www.egekombi.com.tr",
      active: true,
    },
    // Elektrik & Aydinlatma (3)
    {
      name: "Volt Elektrik",
      owner: "Emre Koçak",
      sector: "Elektrik & Aydınlatma",
      address: "Küçük Sanayi Sitesi, B Blok No:31, Yunusemre / Manisa",
      phone: "0236 232 41 58",
      email: "info@voltlektrik.com.tr",
      active: true,
    },
    {
      name: "Işık Aydınlatma",
      owner: "Dilek Şahin",
      sector: "Elektrik & Aydınlatma",
      address: "Merkez Mahallesi, Anafartalar Caddesi No:62, Salihli / Manisa",
      phone: "0236 713 05 29",
      email: "info@isikaydinlatma.com.tr",
      website: "https://www.isikaydinlatma.com.tr",
      active: true,
    },
    {
      name: "Manisa Kablo",
      owner: "Kemal Doğan",
      sector: "Elektrik & Aydınlatma",
      address: "OSB, Plastikçiler Caddesi No:7, Yunusemre / Manisa",
      phone: "0236 238 63 14",
      email: "info@manisakablo.com.tr",
      active: true,
    },
    // Hirdavat & Nalburiye (4)
    {
      name: "Demir Hırdavat",
      owner: "İsmail Demir",
      sector: "Hırdavat & Nalburiye",
      address: "Şehzadeler Mahallesi, Çarşamba Pazarı Caddesi No:17, Şehzadeler / Manisa",
      phone: "0236 237 80 03",
      email: "info@demirhirdavat.com.tr",
      website: "https://www.demirhirdavat.com.tr",
      active: true,
    },
    {
      name: "Ustalar Nalburiye",
      owner: "Mevlüt Uslu",
      sector: "Hırdavat & Nalburiye",
      address: "Bahçelievler Mahallesi, Esnaf Sokak No:4, Turgutlu / Manisa",
      phone: "0236 314 55 92",
      email: "info@ustarlar.com.tr",
      active: true,
    },
    {
      name: "Şehir Hırdavat",
      owner: "Ramazan Çetin",
      sector: "Hırdavat & Nalburiye",
      address: "Cumhuriyet Mahallesi, Sanayi Caddesi No:53, Akhisar / Manisa",
      phone: "0236 415 67 44",
      email: "info@sehirhirdavat.com.tr",
      active: true,
    },
    {
      name: "Manisa Vida",
      owner: "Erkan Bulut",
      sector: "Hırdavat & Nalburiye",
      address: "Organize Sanayi Bölgesi, Metal Sanayicileri Caddesi No:29, Yunusemre / Manisa",
      phone: "0236 240 11 76",
      email: "info@manisavida.com.tr",
      website: "https://www.manisavida.com.tr",
      active: true,
    },
  ];

  for (const company of memberCompanies) {
    await prisma.memberCompany.create({ data: company });
  }

  console.log("Üye şirketler oluşturuldu.");

  // 7. Ek Etkinlikler (5 yeni)
  const additionalEvents = [
    {
      title: "2024 Genel Kurul Toplantısı",
      slug: "2024-genel-kurul-toplantisi",
      description:
        "Manisa İnşaat Malzemecileri Derneği'nin 2024 yılı olağan genel kurul toplantısı Manisa Atatürk Kültür Merkezi'nde gerçekleştirildi. Toplantıda 2023 yılı faaliyet raporu ve mali tablolar oybirliğiyle kabul edildi. Yeni dönem yönetim kurulu görevlendirmeleri tamamlandı ve 2024-2026 dönemi stratejik hedefleri belirlendi.",
      date: new Date("2025-03-20T10:00:00"),
      endDate: new Date("2025-03-20T13:30:00"),
      location: "Atatürk Kültür Merkezi, Manisa",
      capacity: 130,
    },
    {
      title: "Sektör Buluşma Kahvaltısı",
      slug: "sektor-bulusma-kahvaltisi-2025",
      description:
        "Manisa inşaat malzemeleri sektörü temsilcilerinin bir araya geldiği geleneksel sektör buluşma kahvaltısı Point Hotel Manisa'da yapıldı. Etkinlikte sektörün güncel sorunları, fuar takvimi ve üye derneklerin katkısıyla oluşturulan piyasa değerlendirme raporu ele alındı. Kahvaltı formatının sağladığı samimi atmosfer, üye işletmeler arasında yeni iş birliklerinin temelini attı.",
      date: new Date("2025-06-10T09:00:00"),
      endDate: new Date("2025-06-10T12:00:00"),
      location: "Point Hotel Manisa, Manisa",
      capacity: 80,
    },
    {
      title: "İş Güvenliği Eğitimi",
      slug: "is-guvenligi-egitimi-2025",
      description:
        "Manisa İnşaat Malzemecileri Derneği ve Manisa Ticaret Odası iş birliği ile düzenlenen iş güvenliği eğitimi OSB Konferans Salonu'nda gerçekleştirildi. Eğitimde yapı malzemeleri deposu ve satış noktalarında iş kazası önleme, yangın güvenliği prosedürleri ve ilk yardım konuları uzman eğitmenler tarafından aktarıldı. Programa katılan işletme temsilcilerine katılım sertifikası düzenlendi.",
      date: new Date("2025-11-15T09:30:00"),
      endDate: new Date("2025-11-15T17:00:00"),
      location: "OSB Konferans Salonu, Manisa",
      capacity: 60,
    },
    {
      title: "Yapı Fuarı Gezisi 2026",
      slug: "yapi-fuari-gezisi-2026",
      description:
        "Manisa İnşaat Malzemecileri Derneği organizasyonuyla İzmir'de düzenlenecek Yapı Fuarı'na toplu katılım gezisi planlanmaktadır. Üye işletme temsilcilerinin yeni ürün ve tedarikçi ağıyla tanışması, sektördeki yeni trendleri yerinde gözlemlemesi ve fuarda bulunan diğer dernek temsilcileriyle ağ kurabilmesi için özel bir program hazırlandı. Katılım için ön kayıt zorunludur; kontenjan sınırlıdır.",
      date: new Date("2026-10-05T07:30:00"),
      endDate: new Date("2026-10-05T20:00:00"),
      location: "Manisa Ticaret Odası Toplantı Salonu (Buluş Noktası), Manisa",
      capacity: 50,
    },
    {
      title: "Dijital Dönüşüm Semineri",
      slug: "dijital-donusum-semineri-2026",
      description:
        "İnşaat malzemeleri sektöründe dijital dönüşümün pratik boyutlarını ele alan bu seminer Manisa Ticaret Odası konferans salonunda yapılacaktır. E-ticaret entegrasyonu, dijital envanter yönetimi, müşteri ilişkileri yazılımları ve sosyal medya ile marka yönetimi konularında uzman konuşmacılar sunum yapacak. Seminer sonrasında uygulamalı demo oturumu ve soru-cevap bölümü yer alacaktır.",
      date: new Date("2027-04-16T10:00:00"),
      endDate: new Date("2027-04-16T17:30:00"),
      location: "Manisa Ticaret Odası Konferans Salonu, Manisa",
      capacity: 100,
    },
  ];

  for (const event of additionalEvents) {
    await prisma.event.create({ data: event });
  }

  console.log("Ek etkinlikler oluşturuldu.");

  // 8. Yayinlar
  const publications = [
    // DERGI (4 adet)
    {
      title: "Çetin Güngör Dergisi Sayı 1",
      type: "DERGI",
      description:
        "Manisa İnşaat Malzemecileri Derneği'nin ilk kurumsal dergisi. Bu sayıda dernek tarihçesi, kurucu üye profilleri ve Manisa inşaat sektörü genel değerlendirmesi yer almaktadır.",
      issueNumber: 1,
      publishedAt: new Date("2024-03-01"),
    },
    {
      title: "Çetin Güngör Dergisi Sayı 2",
      type: "DERGI",
      description:
        "Derginin ikinci sayısında sürdürülebilir yapı malzemeleri, enerji verimliliği trendleri ve Manisa'daki kentsel dönüşüm projelerinin sektöre yansımaları ele alınmaktadır.",
      issueNumber: 2,
      publishedAt: new Date("2024-06-01"),
    },
    {
      title: "Çetin Güngör Dergisi Sayı 3",
      type: "DERGI",
      description:
        "Üçüncü sayıda deprem yönetmeliği güncellemeleri, üye işletme başarı hikayeleri ve Ege Bölgesi inşaat sektörü piyasa analizi kapsamlı biçimde incelenmektedir.",
      issueNumber: 3,
      publishedAt: new Date("2024-09-01"),
    },
    {
      title: "Çetin Güngör Dergisi Sayı 4",
      type: "DERGI",
      description:
        "Dördüncü sayıda yıl sonu sektör değerlendirmesi, 2025 yılı beklentileri ve üye şirketlerin yeni ürün ve hizmetleri tanıtım bölümü yer almaktadır.",
      issueNumber: 4,
      publishedAt: new Date("2024-12-01"),
    },
    // RAPOR (3 adet)
    {
      title: "2024 Manisa İnşaat Sektörü Raporu",
      type: "RAPOR",
      description:
        "Manisa ilinin 2024 yılı inşaat malzemeleri sektörü büyüme verileri, fiyat endeksleri, istihdam istatistikleri ve öngörüler bu raporda derlenmiştir. Üye işletmeler ve paydaş kuruluşlar için temel referans kaynağı niteliğindedir.",
      issueNumber: null,
      publishedAt: new Date("2025-02-15"),
    },
    {
      title: "Sektör Analiz Raporu Q3 2025",
      type: "RAPOR",
      description:
        "2025 yılı üçüncü çeyrek dönemini kapsayan bu rapor, ham madde fiyat hareketleri, ithalat-ihracat verileri ve Manisa bölgesi satış endekslerini analiz etmektedir. Piyasa beklentileri ve risk faktörleri de ayrıntılı biçimde değerlendirilmiştir.",
      issueNumber: null,
      publishedAt: new Date("2025-10-20"),
    },
    {
      title: "Deprem Risk Değerlendirmesi Manisa",
      type: "RAPOR",
      description:
        "Manisa ve çevresindeki deprem risk haritası ile bölgedeki yapı stokunun mevcut durumunu değerlendiren bu rapor, yapı malzemeleri sektörü için önerileri de içerir. Teknik komite ve bağımsız uzman akademisyenler tarafından hazırlanan rapor, merkezi ve yerel yönetimlere sunulmak üzere derlenmiştir.",
      issueNumber: null,
      publishedAt: new Date("2025-07-10"),
    },
    // REHBER (2 adet)
    {
      title: "Üye El Kitabı 2024",
      type: "REHBER",
      description:
        "Manisa İnşaat Malzemecileri Derneği'ne yeni katılan üyelerin dernek hizmetleri, tüzük hükümleri, iletişim kanalları ve üye hakları konusunda bilgi edinebileceği kapsamlı el kitabı. Tüm üye işletmelere başvuru kaynağı olarak dağıtılmaktadır.",
      issueNumber: null,
      publishedAt: new Date("2024-01-15"),
    },
    {
      title: "Kaliteli Malzeme Seçim Rehberi",
      type: "REHBER",
      description:
        "İnşaat malzemeleri alımında dikkat edilmesi gereken kalite standartları, TSE sertifikaları ve sahte ürün tespitine ilişkin pratik bilgileri içeren rehber. Hem üye işletmeler hem de tüketici bilincini geliştirmeye yönelik kapsamlı bir kaynak olarak hazırlanmıştır.",
      issueNumber: null,
      publishedAt: new Date("2024-05-20"),
    },
  ];

  for (const pub of publications) {
    await prisma.publication.create({ data: pub });
  }

  console.log("Yayınlar oluşturuldu.");

  // 9. Galeri Albumleri ve Fotograflari
  await prisma.galleryAlbum.create({
    data: {
      title: "Genel Kurul 2024",
      slug: "genel-kurul-2024",
      description:
        "Manisa İnşaat Malzemecileri Derneği 2024 yılı Olağan Genel Kurul Toplantısı'ndan fotoğraflar. Toplantıya 130'dan fazla üye katıldı.",
      date: new Date("2025-03-20"),
      photos: {
        create: [
          { url: "/placeholder/gallery/genel-kurul-2024-1.jpg", caption: "Genel kurul açılış konuşması — Başkan Çetin Güngör", order: 0 },
          { url: "/placeholder/gallery/genel-kurul-2024-2.jpg", caption: "Yönetim kurulu üyeleri kürsüde", order: 1 },
          { url: "/placeholder/gallery/genel-kurul-2024-3.jpg", caption: "Oy sayım süreci", order: 2 },
          { url: "/placeholder/gallery/genel-kurul-2024-4.jpg", caption: "Üye işletme temsilcilerinden genel görünüm", order: 3 },
          { url: "/placeholder/gallery/genel-kurul-2024-5.jpg", caption: "Mali tablo sunumu — Sayman Ayşe Kaya", order: 4 },
          { url: "/placeholder/gallery/genel-kurul-2024-6.jpg", caption: "Stratejik plan tanıtımı", order: 5 },
          { url: "/placeholder/gallery/genel-kurul-2024-7.jpg", caption: "Kapanışta yönetim kurulu ve katılımcılar toplu fotoğrafı", order: 6 },
        ],
      },
    },
  });

  await prisma.galleryAlbum.create({
    data: {
      title: "Sektör Buluşma Etkinliği",
      slug: "sektor-bulusma-etkinligi",
      description:
        "2025 yılı haziran ayında Point Hotel'de düzenlenen sektör buluşma kahvaltısı etkinliğinden kareler.",
      date: new Date("2025-06-10"),
      photos: {
        create: [
          { url: "/placeholder/gallery/sektor-bulusma-1.jpg", caption: "Etkinlik giriş tabelası ve kayıt masası", order: 0 },
          { url: "/placeholder/gallery/sektor-bulusma-2.jpg", caption: "Açılış konuşması — Başkan Çetin Güngör", order: 1 },
          { url: "/placeholder/gallery/sektor-bulusma-3.jpg", caption: "Kahvaltı sırasında networking anları", order: 2 },
          { url: "/placeholder/gallery/sektor-bulusma-4.jpg", caption: "Piyasa değerlendirme sunumu", order: 3 },
          { url: "/placeholder/gallery/sektor-bulusma-5.jpg", caption: "Üye işletmeler arasında sohbet ve iş görüşmesi", order: 4 },
          { url: "/placeholder/gallery/sektor-bulusma-6.jpg", caption: "Panel oturumu — sektördeki güncel sorunlar", order: 5 },
          { url: "/placeholder/gallery/sektor-bulusma-7.jpg", caption: "Etkinlik kapanışında toplu fotoğraf", order: 6 },
          { url: "/placeholder/gallery/sektor-bulusma-8.jpg", caption: "Manisa'nın ileri gelen inşaat malzemecileri bir arada", order: 7 },
        ],
      },
    },
  });

  await prisma.galleryAlbum.create({
    data: {
      title: "TIMFED Toplantısı",
      slug: "timfed-toplantisi",
      description:
        "Türkiye İnşaat Malzemecileri Federasyonu toplantısına Manisa Derneği temsilcilerinin katılımından kareler.",
      date: new Date("2025-09-15"),
      photos: {
        create: [
          { url: "/placeholder/gallery/timfed-1.jpg", caption: "TIMFED toplantı salonu genel görünüm", order: 0 },
          { url: "/placeholder/gallery/timfed-2.jpg", caption: "Manisa Derneği Başkanı Çetin Güngör federasyon temsilcileriyle", order: 1 },
          { url: "/placeholder/gallery/timfed-3.jpg", caption: "Federasyon genel başkanı açılış konuşması", order: 2 },
          { url: "/placeholder/gallery/timfed-4.jpg", caption: "Bölgesel rapor sunumu sırasında", order: 3 },
          { url: "/placeholder/gallery/timfed-5.jpg", caption: "Ege Bölgesi dernekleri temsilcileri bir arada", order: 4 },
          { url: "/placeholder/gallery/timfed-6.jpg", caption: "Toplantı arası networking", order: 5 },
          { url: "/placeholder/gallery/timfed-7.jpg", caption: "İmzalanan mutabakat notunun teslimi", order: 6 },
        ],
      },
    },
  });

  await prisma.galleryAlbum.create({
    data: {
      title: "Fuar Ziyareti 2024",
      slug: "fuar-ziyareti-2024",
      description:
        "Manisa İnşaat Malzemecileri Derneği üyelerinin 2024 yılında birlikte katıldığı yapı malzemeleri fuarından görüntüler.",
      date: new Date("2025-04-22"),
      photos: {
        create: [
          { url: "/placeholder/gallery/fuar-2024-1.jpg", caption: "Fuar girişinde dernek temsilcileri", order: 0 },
          { url: "/placeholder/gallery/fuar-2024-2.jpg", caption: "Seramik ve fayans fuarcıları standını gezerken", order: 1 },
          { url: "/placeholder/gallery/fuar-2024-3.jpg", caption: "Yeni yalıtım ürün tanıtımı sırasında", order: 2 },
          { url: "/placeholder/gallery/fuar-2024-4.jpg", caption: "Tedarikçi firma temsilcileriyle görüşme", order: 3 },
          { url: "/placeholder/gallery/fuar-2024-5.jpg", caption: "Elektrik ve aydınlatma sektörü standları", order: 4 },
          { url: "/placeholder/gallery/fuar-2024-6.jpg", caption: "Üye işletmeler ürün incelerken", order: 5 },
          { url: "/placeholder/gallery/fuar-2024-7.jpg", caption: "Fuar çıkışında grup hatıra fotoğrafı", order: 6 },
          { url: "/placeholder/gallery/fuar-2024-8.jpg", caption: "Yeni ürün kataloğu inceleme oturumu", order: 7 },
        ],
      },
    },
  });

  console.log("Galeri albümleri ve fotoğrafları oluşturuldu.");

  // 10. Avantajlar (Uye Haklari)
  const advantages = [
    // UYELARARASI (4 adet)
    {
      companyName: "Çelik A.Ş.",
      description:
        "Dernek üyelerinin Çelik A.Ş. ürünlerinden toplu alım yapmasına özel yüzde on indirim hakkı. İndirimden yararlanmak için dernek üye kimlik belgesi ibraz edilmesi yeterlidir.",
      category: "UYELARARASI",
      discount: "%10 toplu alım indirimi",
      contact: "0236 241 33 55",
      active: true,
    },
    {
      companyName: "Manisa Nakliyat",
      description:
        "Üye işletmelerin il sınırı içerisinde yapacakları malzeme taşımacılığında ücretsiz teslimat hizmeti. Haftalık en fazla iki teslimat hakkını kapsayan bu avantaj, üye işletme sahibinin talep etmesiyle aktif olur.",
      category: "UYELARARASI",
      discount: "Ücretsiz il içi teslimat",
      contact: "0236 225 80 17",
      active: true,
    },
    {
      companyName: "Özdemir Depo",
      description:
        "Üye işletmelerin Özdemir Depo'nun modern depolarında yapacakları stok depolama işlemlerinde yüzde beş indirim uygulanmaktadır. Uzun süreli depolama anlaşmaları için ek dönem indirimi de mümkündür.",
      category: "UYELARARASI",
      discount: "%5 depolama indirimi",
      contact: "0236 243 10 64",
      active: true,
    },
    {
      companyName: "Güven Sigorta Acentesi",
      description:
        "İş yeri sigortasında üye işletmelere özel yüzde sekiz prim indirimi sağlayan anlaşma. Yangın, hırsızlık ve işyeri sorumluluk sigortalarını kapsamaktadır; kapsam için acente ile görüşünüz.",
      category: "UYELARARASI",
      discount: "İş yeri sigortasında %8 indirim",
      contact: "0236 231 76 90",
      active: true,
    },
    // ANLASMALI (4 adet)
    {
      companyName: "Özel Manisa Hastanesi",
      description:
        "Üye işletme sahipleri ve birinci derece yakınları için Özel Manisa Hastanesi'nde kapsamlı sağlık check-up paketinde yüzde yirmi indirim imkanı. Randevu için dernek kimliğini ibraz ediniz.",
      category: "ANLASMALI",
      discount: "%20 sağlık check-up paketi indirimi",
      contact: "0236 236 50 00",
      active: true,
    },
    {
      companyName: "ABC Sigorta",
      description:
        "Üye işletmelerin ABC Sigorta aracılığıyla yaptıracakları işyeri sigortasında yüzde on beş oranında prim indirimi sağlanmaktadır. Teklife başvuru sırasında dernek üyelik belgesi sunulması gerekmektedir.",
      category: "ANLASMALI",
      discount: "İşyeri sigortasında %15 indirim",
      contact: "0236 234 44 22",
      active: true,
    },
    {
      companyName: "Manisa Park Otel",
      description:
        "İş seyahatlerinizde Manisa Park Otel'in standart oda fiyatlarından yüzde yirmi beş indirimle yararlanabilirsiniz. Rezervasyon yapılırken dernek üye numaranızı belirtmeniz yeterlidir.",
      category: "ANLASMALI",
      discount: "Konaklama %25 indirim",
      contact: "0236 239 75 00",
      active: true,
    },
    {
      companyName: "Ege Rent A Car",
      description:
        "İş amaçlı araç kiralama ihtiyaçları için Ege Rent A Car'dan üye işletmelere özel yüzde on beş indirim. Tüm araç sınıflarını kapsayan bu indirimden yararlanmak için rezervasyon sırasında dernek üyelik numaranızı kullanınız.",
      category: "ANLASMALI",
      discount: "Araç kiralamada %15 indirim",
      contact: "0236 230 58 13",
      active: true,
    },
  ];

  for (const adv of advantages) {
    await prisma.advantage.create({ data: adv });
  }

  console.log("Avantajlar oluşturuldu.");

  // 11. Kullanicilar
  // Tanitim sifresi: src/lib/demo-hesaplar.json
  const demoSifre = await hash(demo.sifre, 12);

  const adminUser = await prisma.user.create({
    data: {
      email: "admin@cetingungor.org.tr",
      password: demoSifre,
      name: "Çetin Güngör",
      role: "ADMIN",
      active: true,
      duesStatus: "ODENDI",
      companyName: "Güngör Yapı Malzemeleri",
      sector: "Hırdavat & Nalburiye",
      memberSince: new Date("2024-01-15"),
    },
  });

  const uye1 = await prisma.user.create({
    data: {
      email: "uye1@test.com",
      password: demoSifre,
      name: "Ahmet Yılmaz",
      role: "MEMBER",
      active: true,
      duesStatus: "ODENDI",
      companyName: "Yılmaz Tesisat",
      sector: "Tesisat & Isıtma",
      memberSince: new Date("2024-03-01"),
    },
  });

  const uye2 = await prisma.user.create({
    data: {
      email: "uye2@test.com",
      password: demoSifre,
      name: "Fatma Demir",
      role: "MEMBER",
      active: true,
      duesStatus: "GECIKTI",
      companyName: "Demir Seramik",
      sector: "Seramik & Fayans",
      memberSince: new Date("2024-06-15"),
    },
  });

  console.log("Kullanıcılar oluşturuldu.");

  // 12. Etkinlik Kayitlari
  const regEvent1 = await prisma.event.findUnique({
    where: { slug: "2026-2027-donemi-genel-kurul-toplantisi" },
  });
  const regEvent2 = await prisma.event.findUnique({
    where: { slug: "sektor-bulusma-etkinligi-yapi-malzemeleri-gelecek" },
  });
  const regEvent3 = await prisma.event.findUnique({
    where: { slug: "timfed-ege-bolgesi-temsilciler-toplantisi" },
  });

  if (regEvent1) {
    await prisma.eventRegistration.create({
      data: { userId: adminUser.id, eventId: regEvent1.id, status: "ONAYLANDI" },
    });
    await prisma.eventRegistration.create({
      data: { userId: uye1.id, eventId: regEvent1.id, status: "ONAYLANDI" },
    });
  }

  if (regEvent2) {
    await prisma.eventRegistration.create({
      data: { userId: adminUser.id, eventId: regEvent2.id, status: "ONAYLANDI" },
    });
  }

  if (regEvent3) {
    await prisma.eventRegistration.create({
      data: { userId: uye2.id, eventId: regEvent3.id, status: "ONAYLANDI" },
    });
  }

  console.log("Etkinlik kayıtları oluşturuldu.");

  // 13. Iletisim Mesajlari
  await prisma.contactMessage.createMany({
    data: [
      {
        name: "Murat Özkan",
        email: "murat.ozkan@example.com",
        subject: "Üyelik Başvurusu",
        message:
          "Merhabalar, Manisa İnşaat Malzemecileri Derneği'ne üye olmak istiyorum. Üyelik şartları ve başvuru süreci hakkında bilgi alabilir miyim? İnşaat malzemeleri perakende sektöründe faaliyet göstermekteyim.",
        read: false,
      },
      {
        name: "Selin Arslan",
        email: "selin.arslan@example.com",
        subject: "İş Birliği Teklifi",
        message:
          "Sayın Yetkili, seramik ve yapı malzemeleri alanında ulusal çaplı bir distribütörüz. Derneğiniz ile stratejik iş birliği yaparak üye işletmelere özel avantajlı tedarik koşulları sunmak istiyoruz. Görüşme talebimizi iletmek için bu formu kullanıyorum.",
        read: false,
      },
      {
        name: "Kemal Yıldız",
        email: "kemal.yildiz@example.com",
        subject: "Genel Bilgi",
        message:
          "Merhaba, derneğinizin düzenlediği etkinlikler ve eğitim programları hakkında bilgi almak istiyorum. Ayrıca yeni açılan işletmeler için özel bir üyelik programı var mı? Teşekkürler.",
        read: false,
      },
    ],
  });

  console.log("İletişim mesajları oluşturuldu.");

  // 14. Odemeler
  const allUsers = await prisma.user.findMany();
  for (const user of allUsers) {
    // Aidat odendi
    await prisma.payment.create({
      data: {
        userId: user.id,
        amount: 5000,
        description: "2025 Yıllık Aidat",
        type: "AIDAT",
        status: "ODENDI",
        paymentMethod: "HAVALE",
        transactionId: `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        paidAt: new Date("2025-02-15"),
      },
    });
    // Aidat beklemede
    await prisma.payment.create({
      data: {
        userId: user.id,
        amount: 6000,
        description: "2026 Yıllık Aidat",
        type: "AIDAT",
        status: "BEKLEMEDE",
      },
    });
    // Etkinlik ucreti (sadece uyeler)
    if (user.role !== "ADMIN") {
      await prisma.payment.create({
        data: {
          userId: user.id,
          amount: 500,
          description: "TIMFED Bölge Toplantısı Katılım Ücreti",
          type: "ETKINLIK",
          status: "BEKLEMEDE",
        },
      });
    }
  }

  console.log("Ödeme verileri oluşturuldu.");

  // 15. Newsletter
  const newsletterEmails = [
    { email: "abone1@test.com", name: "Ahmet Yılmaz" },
    { email: "abone2@test.com", name: "Fatma Demir" },
    { email: "abone3@test.com", name: "Mehmet Kaya" },
    { email: "info@egeseramik.com.tr", name: "Ege Seramik" },
    { email: "bilgi@manisayapi.com.tr", name: "Manisa Yapı" },
  ];
  for (const sub of newsletterEmails) {
    await prisma.newsletter.create({ data: sub });
  }

  console.log("Newsletter verileri oluşturuldu.");
  console.log("Tohum verisi başarıyla yüklendi!");
}

main()
  .catch((e) => {
    console.error("Tohum yükleme hatası:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
