// All of our work: websites, apps, games. Longer texts live in
// app/web-projelerimiz/page.tsx: when a public fact changes, update both.
export interface ShowcaseProject {
  id: string;
  name: string;
  kind: string;
  description: string;
  url: string;
  domain: string;
  short?: string; // where the full name does not fit
}

function project(
  id: string,
  name: string,
  kind: string,
  description: string,
  url: string,
  /** the address as people read it, where the link itself is encoded */
  domain: string = new URL(url).hostname.replace(/^www\./, ""),
): ShowcaseProject {
  return {
    id,
    name,
    kind,
    description,
    url,
    domain,
  };
}

export const showcaseProjects: ShowcaseProject[] = [
  project(
    "surekli-tiyatro",
    "Sürekli Tiyatro",
    "Tiyatro sitesi ve yönetim paneli",
    "Oyunlar, gösterim takvimi ve koltuk durumu tek yerde. Tiyatro bütün içeriği kendi panelinden güncelliyor.",
    "https://sureklitiyatro.com",
  ),
  project(
    "denta7",
    "Denta7",
    "Klinik web sitesi",
    "Kepez'deki ağız ve diş sağlığı polikliniği için Türkçe ve İngilizce site. Tedaviler, üç boyutlu implant anlatımı ve randevu talebi.",
    "https://www.denta7.com",
  ),
  project(
    "alkor",
    "Alkor Cephe Sistemleri",
    "Kurumsal site ve içerik paneli",
    "Çok dilli kurumsal site. Projeler, hizmetler ve görseller tek panelden yönetiliyor.",
    "https://alkorcephesistemleri.com/tr",
  ),
  project(
    "akay",
    "Akay İnşaat",
    "Kurumsal site ve yönetim paneli",
    "Villa yapan firmanın Türkçe, İngilizce ve Arapça sitesi. Projeler ilk çiziminden şantiyesine kadar fotoğraflarla anlatılıyor.",
    "https://xn--akayinaat-52b.com/tr",
    "akayinşaat.com",
  ),
  project(
    "barbersparis",
    "Barber's Paris",
    "Berber sitesi ve online randevu",
    "Konyaaltı'ndaki berber salonunun sitesi. Müşteri hizmeti, berberi ve saati seçiyor, üye olmadan randevusunu alıyor.",
    "https://barbersparis.com",
  ),
  project(
    "loc",
    "Loc",
    "iOS ve Android uygulama",
    "81 ili kapsayan sosyal harita. Gittiğiniz mekâna bıraktığınız kare haritada 24 saat kalıyor. Kapalı betada.",
    "https://loc.vexloft.com",
  ),
  project(
    "pacopilot",
    "PA Copilot",
    "iOS ve Android uygulama",
    "Pilotlar için anons yardımcısı. Uçuş bir kez giriliyor, anonslar İngilizce, Türkçe ve Almanca hazırlanıyor. İnternetsiz çalışıyor.",
    "https://pacopilot.vexloft.com",
  ),
  project(
    "zamlandi",
    "Zamlandı",
    "iOS uygulama",
    "Aboneliklerinize zam geldiğinde haber veren uygulama. Zammın aylık toplamınıza etkisini hemen görüyorsunuz. App Store'da yayında.",
    "https://zamlandi.vexloft.com",
  ),
  project(
    "queenspalace",
    "Queens Palace",
    "Mobil oyun",
    "Kraliçe yerleştirme bulmacası. 1.000 bölüm, 10 saray odası ve herkese aynı Günlük Bulmaca. App Store'da yayında.",
    "https://queenspalace.vexloft.com",
  ),
  project(
    "animyst",
    "AniMyst",
    "Mobil oyun",
    "Bulanık görselden anime karakterini tahmin etme oyunu. 600 kartlık koleksiyon, günlük meydan okuma ve aylık sıralama. App Store'da yayında.",
    "https://animyst.vexloft.com",
  ),
  project(
    "elevatorking",
    "Elevator King",
    "Mobil oyun",
    "Komi olarak başladığınız otel oyunu. Misafirleri asansörle taşıyıp yeni katlar açıyorsunuz, her kat başka bir dünya. App Store ve Google Play'e hazırlanıyor.",
    "https://elevatorking.vexloft.com",
  ),
  project(
    "honestgarage",
    "Honest Garage",
    "Mobil oyun",
    "Kimsenin uğramadığı bir tamirhane. Müşteriyi siz yapıyorsunuz: oyuncak arabayı geri çekip trafiğe bırakıyor, ezilenleri tamir edip faturayı kesiyorsunuz. App Store ve Google Play'e hazırlanıyor.",
    "https://honestgarage.vexloft.com",
  ),
  project(
    "astra",
    "ASTRA",
    "Mobil oyun",
    "Yıldız atlası gibi çizilmiş, iki ile beş dakikada oynanan bir strateji oyunu. Herkese aynı Günün Gökyüzü.",
    "https://astra.vexloft.com",
  ),
  project(
    "sizzle",
    "Sizzle Street",
    "Mobil oyun",
    "Sokak lezzetleri düellosu. Tezgâhınızı diziyorsunuz, akşam kalabalığı en lezzetli tezgâha yürüyor. App Store'da yayında.",
    "https://sizzle.vexloft.com",
  ),
  project(
    "blobs",
    "Blobs vs Humans",
    "Mobil oyun",
    "Piksel sanatlı şerit savunma oyunu. Beş dünya, 24 blob. App Store'da yayında.",
    "https://blobsvshumans.vexloft.com",
  ),
  project(
    "hollowcall",
    "Hollowcall",
    "Mobil oyun",
    "Kulaklık için tasarlanmış, baştan sona seslendirilmiş korku hikâyesi. 55 farklı son. App Store'da yayında.",
    "https://hollowcall.vexloft.com",
  ),
  project(
    "5clues",
    "5Clues",
    "Günlük dedektiflik oyunu, hazırlanıyor",
    "1923-1950 İstanbul'unda geçen bir dedektiflik oyunu. Beş kanıttan suçluyu, yöntemi ve yalan ifadeyi buluyorsunuz. İlk dosyalar hazırlanıyor.",
    "https://5clues.xyz",
  ),
];

// The eight the studio is dressed for (scripts/cephe/esya.py draws a room for
// each). The walk goes from the brightest room to the darkest, towards midnight.
const ROOMS = ["surekli-tiyatro", "barbersparis", "alkor", "loc", "zamlandi", "astra", "5clues", "hollowcall"];
const SHORT: Record<string, string> = { alkor: "Alkor", denta7: "Denta7" };

for (const p of showcaseProjects) p.short = SHORT[p.id];

export const roomProjects: ShowcaseProject[] = ROOMS.flatMap((id) => showcaseProjects.filter((p) => p.id === id));
