import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Closing } from "@/components/shared/closing";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "İşlerimiz",
  "Vexloft'un yaptığı web siteleri, mobil uygulamalar ve oyunlar: Denta7, Sürekli Tiyatro, Barber's Paris, Queens Palace, AniMyst, Loc ve diğerleri.",
  "/web-projelerimiz",
);

// Only what is true today: store and beta facts were checked in the App Store
// on 29 December 2026. The short versions for the home page are in
// components/home/projects.ts; when a fact changes, update both.
interface Work {
  id: string;
  name: string;
  kind: string;
  description: string;
  link?: { label: string; url: string };
  /** one picture of the site, or three phone screens */
  images: string[];
}

const appStore = (id: string): Work["link"] => ({
  label: "App Store'da açın",
  url: `https://apps.apple.com/app/id${id}`,
});
const site = (domain: string, url = `https://${domain}`): Work["link"] => ({
  label: domain,
  url,
});
const phones = (folder: string, type: "jpg" | "png"): string[] =>
  [1, 2, 3].map((n) => `/projects/${folder}/${n}.${type}`);

const groups: { title: string; works: Work[] }[] = [
  {
    title: "Web siteleri",
    works: [
      {
        id: "surekli-tiyatro",
        name: "Sürekli Tiyatro",
        kind: "Tiyatro sitesi ve yönetim paneli",
        description:
          "Antalya'daki aile tiyatrosunun sitesi. Repertuvar, gösterim takvimi ve her gösterimin koltuk durumu tek yerde. Bilet Biletinial'dan alınıyor, atölyelere siteden başvuruluyor. Tiyatro oyunları, tarihleri ve metinleri kod bilmeden panelden yönetiyor.",
        link: site("sureklitiyatro.com"),
        images: ["/projects/surekli-tiyatro-site.jpg"],
      },
      {
        id: "denta7",
        name: "Denta7",
        kind: "Klinik web sitesi",
        description:
          "Kepez'deki ağız ve diş sağlığı polikliniği için Türkçe ve İngilizce site. Tedaviler tek tek anlatılıyor, implant sayfasında üç boyutlu diş modeli var. Hasta formdan ya da WhatsApp'tan randevu istiyor.",
        link: site("denta7.com", "https://www.denta7.com"),
        images: ["/projects/denta7-site.jpg"],
      },
      {
        id: "barbersparis",
        name: "Barber's Paris",
        kind: "Berber sitesi ve online randevu",
        description:
          "Konyaaltı'ndaki berber salonunun sitesi. Hizmetler, fiyatlar ve salonun fotoğrafları tek sayfada. Müşteri hizmeti, berberi ve saati seçiyor, üye olmadan randevusunu alıyor. Altyapısı BarberBook.",
        link: site("barbersparis.com"),
        images: ["/projects/barbersparis-site.jpg"],
      },
      {
        id: "barberbook",
        name: "BarberBook",
        kind: "Randevu platformu",
        description:
          "Berber, kuaför ve dövme stüdyoları için. Her işletmenin kendi sayfası, takvimi ve müşteri geçmişi var. Müşteri üye olmadan randevu alıyor.",
        link: site("arfabarbershop.online"),
        images: ["/projects/barberbook.jpg"],
      },
      {
        id: "alkor",
        name: "Alkor Cephe Sistemleri",
        kind: "Kurumsal site ve içerik paneli",
        description:
          "Çok dilli kurumsal site. Sayfalar, hizmetler, projeler ve görseller tek panelden yönetiliyor.",
        link: site("alkorcephesistemleri.com", "https://alkorcephesistemleri.com/tr"),
        images: ["/projects/alkor-cms.jpg"],
      },
      {
        id: "akay",
        name: "Akay İnşaat",
        kind: "Kurumsal site ve yönetim paneli",
        description:
          "Villa projeleri yapan firmanın Türkçe, İngilizce ve Arapça sitesi. Her proje ilk çiziminden şantiyesine kadar fotoğraflarla anlatılıyor. Firma projelerini ve fotoğraflarını kendi panelinden ekliyor.",
        link: site("akayinşaat.com", "https://xn--akayinaat-52b.com/tr"),
        images: ["/projects/akay-site.jpg"],
      },
    ],
  },
  {
    title: "Uygulamalar",
    works: [
      {
        id: "zamlandi",
        name: "Zamlandı",
        kind: "iOS uygulama",
        description:
          "Aboneliklerinize zam geldiğinde haber veren uygulama. Fiyatları biz takip ediyoruz, siz bildirimi alıyor ve zammın aylık toplamınıza etkisini görüyorsunuz.",
        link: appStore("6790537389"),
        images: phones("zamlandi", "png"),
      },
      {
        id: "loc",
        name: "Loc",
        kind: "iOS ve Android uygulama, kapalı betada",
        description:
          "81 ili kapsayan sosyal harita. Gittiğiniz mekâna bir kare bırakıyorsunuz, kare haritada 24 saat kalıyor. Canlı konum paylaşılmıyor, sohbet ancak iki taraf da kabul edince açılıyor.",
        link: site("loc.vexloft.com"),
        images: ["/projects/loc.jpg"],
      },
      {
        id: "pacopilot",
        name: "PA Copilot",
        kind: "iOS ve Android uygulama, hazırlanıyor",
        description:
          "Havayolu pilotları için yolcu anonsu yardımcısı. Uçuş bir kez giriliyor, on anons tipi İngilizce, Türkçe ve Almanca hazırlanıyor ve büyük yazıyla okunuyor. İnternetsiz çalışıyor.",
        link: site("pacopilot.vexloft.com"),
        images: phones("pacopilot", "jpg"),
      },
    ],
  },
  {
    title: "Oyunlar",
    works: [
      {
        id: "queenspalace",
        name: "Queens Palace",
        kind: "iOS oyun",
        description:
          "Her satıra, sütuna ve renge bir kraliçe. 1.000 bölüm, 10 saray odası ve herkese aynı Günlük Bulmaca. Sekiz dilde. İlk bölümü sitesinde tarayıcıdan oynayabilirsiniz.",
        link: appStore("6818169394"),
        images: ["/projects/queenspalace-site.jpg"],
      },
      {
        id: "hollowcall",
        name: "Hollowcall",
        kind: "iOS oyun",
        description:
          "Kulaklık için tasarlanmış, baştan sona seslendirilmiş korku hikâyesi. Ormandaki şey duyduğu her sesi taklit ediyor. Kime cevap vereceğinizi siz seçiyorsunuz: 55 farklı son.",
        link: appStore("6826704291"),
        images: ["/projects/hollowcall-site.jpg"],
      },
      {
        id: "sizzle",
        name: "Sizzle Street",
        kind: "iOS oyun",
        description:
          "Sokak lezzetleri düellosu. Gece pazarından malzeme alıp tezgâhınızı diziyorsunuz, 20 saniyelik akşam kalabalığı en lezzetli tezgâha yürüyor. Rakipleriniz gerçek oyuncuların tezgâhları.",
        link: appStore("6820246758"),
        images: phones("sizzle", "jpg"),
      },
      {
        id: "animyst",
        name: "AniMyst",
        kind: "iOS oyun",
        description:
          "Bulanık görselden anime karakterini tahmin etme oyunu. 600 kartlık koleksiyon, günlük meydan okuma ve aylık sıralama.",
        link: appStore("6786710063"),
        images: ["/projects/animyst-site.jpg"],
      },
      {
        id: "blobs",
        name: "Blobs vs Humans",
        kind: "iOS oyun",
        description:
          "Piksel sanatlı şerit savunma oyunu. Uçan daireniz bir tarlaya düşüyor, komşular dirgenle geliyor. Beş dünya, 24 blob.",
        link: appStore("6833511737"),
        images: ["/projects/blobs-site.jpg"],
      },
      {
        id: "elevatorking",
        name: "Elevator King",
        kind: "iOS ve Android oyun, hazırlanıyor",
        description:
          "Üç boyutlu otel oyunu. Komi olarak başlıyor, misafirleri asansörle taşıyor, kazandıkça yeni katlar ve binalar açıyorsunuz. Yirmi ayrı dünya var, asansör de hiç susmuyor.",
        link: site("elevatorking.vexloft.com"),
        images: ["/projects/elevatorking-site.jpg"],
      },
      {
        id: "honestgarage",
        name: "Honest Garage",
        kind: "iOS ve Android oyun, hazırlanıyor",
        description:
          "Üç boyutlu tamirhane oyunu. Müşteri gelmeyince kazaları siz çıkarıyorsunuz: oyuncak arabayı geri çekip trafiğe bırakıyor, ezilenleri tamir edip faturayı kesiyorsunuz. Eksik tekerleğin yerine mantar da takabiliyorsunuz, o araba sonra yine trafiğe çıkıyor. On dilde. İlk kazayı sitesinde tarayıcıdan çıkarabilirsiniz.",
        link: site("honestgarage.vexloft.com"),
        images: ["/projects/honestgarage-site.jpg"],
      },
      {
        id: "astra",
        name: "ASTRA",
        kind: "iOS ve Android oyun, hazırlanıyor",
        description:
          "Eski bir yıldız atlası gibi çizilmiş, iki ile beş dakikada oynanan strateji oyunu. Gökyüzüne dizdiğiniz her sembol komşusunu değiştiriyor. Herkese aynı Günün Gökyüzü.",
        link: site("astra.vexloft.com"),
        images: phones("astra", "jpg"),
      },
      {
        id: "5clues",
        name: "5Clues",
        kind: "Günlük dedektif bilmecesi, hazırlanıyor",
        description:
          "Tarayıcıda oynanan günlük bilmece. Her dosya 1923-1950 İstanbul'unda geçiyor. Beş kanıtı okuyup suçluyu, yöntemi ve yalan ifadeyi buluyorsunuz. İlk dosyalar hazırlanıyor.",
        link: site("5clues.xyz"),
        images: ["/projects/5clues-site.jpg"],
      },
    ],
  },
];

function WorkRow({ work, flip, first }: { work: Work; flip: boolean; first: boolean }): React.ReactElement {
  const single = work.images.length === 1;
  return (
    <article id={work.id} className="grid scroll-mt-24 items-end gap-x-12 gap-y-7 lg:grid-cols-12">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}>
        {single ? (
          <Image
            src={work.images[0]}
            alt={`${work.name} sitesinin ekran görüntüsü`}
            width={1440}
            height={1100}
            sizes="(min-width:1024px) 56vw, 92vw"
            preload={first}
            className="h-auto w-full"
          />
        ) : (
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {work.images.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={`${work.name}, ${i + 1}. ekran`}
                width={600}
                height={1300}
                sizes="(min-width:1024px) 18vw, 30vw"
                className="h-auto w-full rounded-[clamp(8px,1.4vw,22px)]"
              />
            ))}
          </div>
        )}
      </div>
      <div className={`lg:row-start-1 ${flip ? "lg:order-1 lg:col-span-4 lg:col-start-1" : "lg:col-span-4 lg:col-start-9"}`}>
        <h3 className="text-balance font-heading text-[2.25rem] font-bold leading-[1] tracking-[-0.022em] lg:text-[clamp(2.4rem,3.4vw,3.5rem)]">{work.name}</h3>
        <p className="mt-2 text-[1.0625rem] text-cream/70">{work.kind}</p>
        <p className="mt-4 text-pretty text-[1.125rem] leading-[1.55]">{work.description}</p>
        {work.link && (
          <a href={work.link.url} target="_blank" rel="noopener noreferrer" className="line-link mt-2">
            {work.link.label}
          </a>
        )}
      </div>
    </article>
  );
}

export default function WebProjelerimizPage(): React.ReactElement {
  return (
    <>
      <Navbar />
      <main className="bg-night">
        <header className="px-6 pt-36 sm:px-10 lg:px-16 lg:pt-52">
          <h1 className="font-heading text-[clamp(2.9rem,8.4vw,7.5rem)] font-bold leading-[0.96] tracking-[-0.03em]">İşlerimiz</h1>
          <p className="mt-7 max-w-[34rem] text-pretty text-[1.3125rem] leading-[1.45] md:text-[1.5rem]">
            Müşterilerimiz için yaptığımız işler ve kendi ürünlerimiz.
          </p>
        </header>
        {groups.map((g, gi) => (
          <section key={g.title} aria-labelledby={`grup-${gi}`} className="px-6 pt-24 sm:px-10 lg:px-16 lg:pt-36">
            <h2 id={`grup-${gi}`} className="border-t border-cream/30 pt-6 font-heading text-[1.75rem] font-bold tracking-[-0.015em] text-cream/80">
              {g.title}
            </h2>
            <div className="mt-10 space-y-24 lg:mt-14 lg:space-y-40">
              {g.works.map((w, i) => (
                <WorkRow key={w.id} work={w} flip={i % 2 === 1} first={gi === 0 && i === 0} />
              ))}
            </div>
          </section>
        ))}
        <div className="pt-16 lg:pt-28">
          <Closing>Aklınızdaki işi bize anlatın.</Closing>
        </div>
      </main>
      <Footer />
    </>
  );
}
