import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Closing } from "@/components/shared/closing";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Hizmetler",
  "Web sitesi, e-ticaret, QR menü, mobil uygulama, mobil oyun, kısa film, yönetim paneli ve API. Tasarımdan yayına kadar aynı ekip.",
  "/hizmetler",
);

interface Service {
  name: string;
  text: string;
  includes: string;
}

const services: Service[] = [
  {
    name: "Web sitesi",
    text: "Kurumsal site ya da tek sayfalık tanıtım. İçeriği kendi panelinizden değiştirirsiniz.",
    includes: "Tasarım, yazılım, çok dil, arama motoru ayarları ve yayın",
  },
  {
    name: "E-ticaret",
    text: "Satışa hazır çevrim içi mağaza.",
    includes: "Ödeme ve kargo bağlantıları, stok yönetimi",
  },
  {
    name: "QR menü",
    text: "Restoran, kafe ve barlar için telefonda açılan menü. Fiyatı panelden değiştirirsiniz.",
    includes: "İşletmenize uygun tema, Türkçe ve İngilizce, yönetim paneli",
  },
  {
    name: "Mobil uygulama",
    text: "iOS ve Android için tek projede geliştiriyoruz.",
    includes: "App Store ve Google Play başvurusu, bildirimler, abonelik, istatistik ve bakım",
  },
  {
    name: "Mobil oyun",
    text: "Birkaç dakikada oynanan telefon oyunları. Kendi oyunlarımız da App Store'da.",
    includes: "Oyun kuralları, çizim, ses, sıralama tabloları ve mağaza yayını",
  },
  {
    name: "Kısa film",
    text: "Telefon ekranı için üç boyutlu, dikey çizgi filmler.",
    includes: "Hikâye, karakter, çizim, kurgu ve ses",
  },
  {
    name: "Yönetim paneli ve CRM",
    text: "Müşterilerinizi, içeriğinizi ve raporlarınızı tek yerden yönettiğiniz, işinize göre yazılmış panel.",
    includes: "Yetki ayarları, raporlama, veri ekranları",
  },
  {
    name: "API ve altyapı",
    text: "Uygulamanın görünmeyen tarafı: sunucu yazılımı, veritabanı ve bulut.",
    includes: "REST API, veritabanı tasarımı, başka sistemlerle bağlantı",
  },
];

export default function HizmetlerPage(): React.ReactElement {
  return (
    <>
      <Navbar tone="ink" />
      <main>
        <section>
          <div className="panel pb-14 pt-36 lg:pb-28 lg:pt-52">
          <h1 className="font-heading text-[clamp(2.9rem,8.4vw,7.5rem)] font-bold leading-[0.96] tracking-[-0.03em]">Hizmetler</h1>
          <p className="mt-7 max-w-[34rem] text-pretty text-[1.3125rem] leading-[1.45] md:text-[1.5rem]">
            Tasarımı, yazılımı ve yayını aynı ekip yapıyor. Yayından sonra da bakımını üstleniyoruz.
          </p>
          </div>
            {services.map((s) => (
              <div key={s.name} className="panel panel-row grid gap-x-10 gap-y-3 py-9 md:grid-cols-[5fr_7fr] md:py-12">
                <h2 className="font-heading text-[2rem] font-bold leading-none tracking-[-0.02em] md:text-[2.75rem]">{s.name}</h2>
                <div className="max-w-[38rem]">
                  <p className="text-pretty text-[1.1875rem] leading-[1.5] md:text-[1.3125rem]">{s.text}</p>
                  <p className="mt-3 text-pretty text-[1.0625rem] leading-[1.5] text-ink/85">{s.includes}.</p>
                </div>
              </div>
            ))}
        </section>
        <Closing>Listede yoksa da yazın, konuşalım.</Closing>
      </main>
      <Footer />
    </>
  );
}
