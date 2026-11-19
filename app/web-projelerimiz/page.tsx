import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import {
  WebProjectCard,
  type WebProject,
} from "@/components/web-projelerimiz/web-project-card";

export const metadata: Metadata = pageMetadata(
  "Projelerimiz",
  "Vexloft tarafından hayata geçirilen web platformları, SaaS ürünleri ve mobil uygulamalar.",
  "/web-projelerimiz",
);

// Etiketler projelerin gerçek stack'i — vitrinde yalnızca doğru bilgi durur.
const projects: WebProject[] = [
  {
    id: "barberbook",
    name: "BarberBook",
    description:
      "Berber, kuaför ve dövme stüdyoları için çok kiracılı randevu platformu. Her işletme kendi temasıyla hazır bir sayfaya, takvime ve müşteri geçmişine sahip oluyor; müşteri üye olmadan randevusunu alıyor.",
    badge: "SaaS Platform",
    status: "live",
    tags: ["Next.js 16", "PostgreSQL", "Multi-tenant", "Özel Domain", "SMS"],
    href: "https://arfabarbershop.online",
    visual: {
      kind: "browser",
      image: "/projects/barberbook.jpg",
      url: "arfabarbershop.online",
    },
  },
  {
    id: "zamlandi",
    name: "Zamlandı",
    description:
      "Aboneliklerine zam geldiğinde ilk haber veren uygulama. Fiyat değişimini biz takip ediyoruz; kullanıcı bildirimi alıyor ve zammın kendi aylık toplamına etkisini görüyor.",
    badge: "iOS Uygulama",
    status: "building",
    tags: ["React Native", "Expo", "Push Bildirim", "Otonom Zam Takibi"],
    ctaNote: "TestFlight yakında",
    visual: {
      kind: "phones",
      images: [
        "/projects/zamlandi/1.png",
        "/projects/zamlandi/2.png",
        "/projects/zamlandi/3.png",
      ],
    },
  },
  {
    id: "velora",
    name: "Velora Chocolate",
    description:
      "3D kutu konfigüratörü ile müşteri kendi çikolata kutusunu kuruyor; otellere özel sipariş akışı aynı panelden yönetiliyor.",
    badge: "E-Ticaret",
    status: "live",
    tags: ["Next.js", "Three.js", ".NET Core", "Admin Panel"],
    href: "https://velorachocos.com",
    visual: { kind: "photo", image: "/projects/velora.jpg" },
  },
  {
    id: "denta7",
    name: "Denta7",
    description:
      "Kepez'deki ağız ve diş sağlığı polikliniği için iki dilli tanıtım sitesi. Tedaviler tek tek anlatılıyor, ilk ziyaretin beş adımı ve sık sorulanlar hazır; implant sayfasında 3D diş modeli var. Hasta formdan ya da WhatsApp'tan randevu talebi bırakıyor.",
    badge: "Kurumsal Web",
    status: "live",
    tags: ["Next.js 16", "Three.js", "TR / EN", "Randevu Formu", "SEO"],
    href: "https://www.denta7.com",
    visual: {
      kind: "browser",
      image: "/projects/denta7-site.jpg",
      url: "denta7.com",
    },
  },
  {
    id: "surekli-tiyatro",
    name: "Sürekli Tiyatro",
    description:
      "Antalya'daki aile tiyatrosu için site ve yönetim paneli. Repertuvar, gösterim takvimi ve her gösterimin koltuk durumu tek yerde; bilet Biletinial'dan, soru WhatsApp'tan. Atölyelere siteden başvuruluyor. Tiyatro oyun, tarih, haber ve sayfa metinlerini kod bilmeden panelden yönetiyor.",
    badge: "Kurumsal Web",
    status: "live",
    tags: [
      "Next.js 16",
      "Payload CMS",
      "Gösterim Takvimi",
      "Başvuru Formu",
      "SEO",
    ],
    href: "https://sureklitiyatro.com",
    visual: {
      kind: "browser",
      image: "/projects/surekli-tiyatro-site.jpg",
      url: "sureklitiyatro.com",
    },
  },
  {
    id: "queenspalace",
    name: "Queens Palace",
    description:
      "Saf mantık kraliçe bulmacası: her satıra, sütuna ve renk bölgesine bir kraliçe. 1.000 bölüm, 10 saray odası ve herkes için aynı Günlük Bulmaca. Tanıtım sitesinde 1. bölüm tarayıcıda oynanabiliyor. iPhone'da App Store'da yayında.",
    badge: "iOS Oyun",
    status: "live",
    tags: ["React Native", "Expo", "Next.js", "8 Dil"],
    href: "https://apps.apple.com/app/id6818169394",
    visual: {
      kind: "browser",
      image: "/projects/queenspalace-site.jpg",
      url: "queenspalace.vexloft.com",
    },
  },
  {
    id: "animyst",
    name: "AniMyst",
    description:
      "Anime karakter tahmin ve kart koleksiyon oyunu. Bulanık görselden karakteri bil, paket aç, 600 kart topla; günlük meydan okuma ve aylık liderlik tablosu.",
    badge: "iOS Oyun",
    status: "live",
    tags: ["React Native", "Expo", "Gacha Sistemi", "Liderlik Tablosu"],
    href: "https://animyst.vexloft.com",
    visual: {
      kind: "browser",
      image: "/projects/animyst-site.jpg",
      url: "animyst.vexloft.com",
    },
  },
  {
    id: "loc",
    name: "Loc",
    description:
      "Konum tabanlı sosyal harita. Gittiğin mekânı seçip uygulama içi kamerayla anlık bir kare bırakıyorsun; kare o mekânın üstünde 24 saat kalıyor, sonra haritadan kalkıyor. Kareni görenler istek atıyor, sohbet ancak iki taraf da kabul edince açılıyor. Canlı konum takibi yok: paylaşılan şey bulunduğun nokta değil, gittiğin mekân. Antalya'da kapalı betada (iOS'ta TestFlight, Android'de Google Play iç test); mağazalarda henüz yok.",
    badge: "iOS + Android Uygulama",
    status: "building",
    tags: ["React Native", "Expo", "Fastify", "PostGIS", "MapLibre", "TR / EN"],
    href: "https://loc.vexloft.com",
    visual: {
      kind: "browser",
      image: "/projects/loc.jpg",
      url: "loc.vexloft.com",
    },
  },
  {
    id: "blobs",
    name: "Blobs vs Humans",
    description:
      "Piksel sanatlı şerit savunma oyunu. Uçan dairen bir tarlaya düştü ve komşular dirgenle geliyor. Beş şeritte blob'larını diz; her blob karşılaştığı insanı inceliyor ve üstüne ikinci bir kopya bırakınca onun gücünü kazanıyor. Beş dünyada 24 blob, ek paketler isteğe bağlı. iPhone için App Store'a hazırlanıyor.",
    badge: "iOS Oyun",
    status: "building",
    tags: ["React Native", "Expo", "Skia", "Piksel Sanat"],
    href: "https://blobsvshumans.vexloft.com",
    visual: {
      kind: "browser",
      image: "/projects/blobs-site.jpg",
      url: "blobsvshumans.vexloft.com",
    },
  },
  {
    id: "hollowcall",
    name: "Hollowcall",
    description:
      "Kulaklık için tasarlanmış, baştan sona seslendirilmiş korku hikâyesi. Harlow State Forest'ta kaybolan bir belgesel ekibini arıyorsun; ormandaki şey duyduğu her sesi öğrenip sana o sesle sesleniyor. Hangisine cevap vereceğin, kime güveneceğin senin seçimin: 55 farklı son. Altyazı ve menüler dokuz dilde. iPhone için yakında.",
    badge: "iOS Oyun",
    status: "building",
    tags: ["React Native", "Expo", "Seslendirme", "55 Son", "9 Dil"],
    href: "https://hollowcall.vexloft.com",
    visual: {
      kind: "browser",
      image: "/projects/hollowcall-site.jpg",
      url: "hollowcall.vexloft.com",
    },
  },
  {
    id: "sizzle",
    name: "Sizzle Street",
    description:
      "Sıcacık bir sokak lezzetleri düellosu. Gece pazarından ocak ve malzeme al, tezgâhına diz; 20 saniyelik akşam kalabalığı kendiliğinden oynanıyor ve müşteri en lezzetli tezgâha yürüyor. Gerçek oyuncuların tezgâhlarına karşı asenkron düello, herkese aynı Bugünün Pazarı ve altı hayvan şef. iOS'ta App Store incelemesinde, Android sürümü Google Play'e hazırlanıyor.",
    badge: "iOS + Android Oyun",
    status: "building",
    tags: ["React Native", "Expo", "Fastify", "PostgreSQL", "TR / EN"],
    href: "https://sizzle.vexloft.com",
    visual: {
      kind: "phones",
      images: [
        "/projects/sizzle/1.jpg",
        "/projects/sizzle/2.jpg",
        "/projects/sizzle/3.jpg",
      ],
    },
  },
  {
    id: "astra",
    name: "ASTRA",
    description:
      "Antika bir yıldız atlası gibi çizilmiş 2–5 dakikalık sinerji roguelike. 5×5 gökyüzüne sembol diz; her sembol komşusunu dönüştürüyor, çarpıyor ya da yeniden tetikliyor. Takımyıldızı tamamla, kuralları değiştiren Kozmik Yasalar bağla. Herkese aynı Günün Gökyüzü, seri ve liderlik tablosu. iOS'ta App Store incelemesinde, Android sürümü Google Play'e hazırlanıyor.",
    badge: "iOS + Android Oyun",
    status: "building",
    tags: ["React Native", "Expo", "Fastify", "PostgreSQL", "TR / EN"],
    href: "https://astra.vexloft.com",
    visual: {
      kind: "phones",
      images: [
        "/projects/astra/1.jpg",
        "/projects/astra/2.jpg",
        "/projects/astra/3.jpg",
      ],
    },
  },
  {
    id: "pacopilot",
    name: "PA Copilot",
    description:
      "Havayolu pilotları için yolcu anonsu yardımcısı. Uçuşu bir kez girin; boarding'den divert'e 10 anons tipi İngilizce, Türkçe ve Almanca hazır, büyük yazılı teleprompter'dan okunuyor. Cihaz üstü doğal sesle prova, tamamen çevrimdışı. iOS'ta App Store incelemesinde, Android sürümü Google Play'e hazırlanıyor.",
    badge: "iOS + Android Uygulama",
    status: "building",
    tags: ["React Native", "Expo", "On-device TTS", "EN / TR / DE"],
    href: "https://pacopilot.vexloft.com",
    visual: {
      kind: "phones",
      images: [
        "/projects/pacopilot/1.jpg",
        "/projects/pacopilot/2.jpg",
        "/projects/pacopilot/3.jpg",
      ],
    },
  },
  {
    id: "alkor-cms",
    name: "Alkor CMS",
    description:
      "Çok dilli içerik yönetim sistemi. Sayfalar, hizmetler, projeler ve medya kütüphanesi tek panelden yönetiliyor.",
    badge: "CMS",
    status: "live",
    tags: ["Next.js", "Multi-language", "Admin Panel", "REST API"],
    href: "https://alkorcephesistemleri.com/tr",
    visual: {
      kind: "browser",
      image: "/projects/alkor-cms.jpg",
      url: "alkorcephesistemleri.com",
    },
  },
];

export default function WebProjelerimizPage(): React.ReactElement {
  const [featured, zamlandi, velora, ...rest] = projects;

  return (
    <div className="noise-bg">
      <Navbar />

      <main className="min-h-screen" style={{ backgroundColor: "#060a14" }}>
        {/* Page header */}
        <div
          className="pt-32 pb-16 md:pt-40 md:pb-24"
          style={{
            background:
              "radial-gradient(1100px 420px at 12% -10%, rgba(67,56,202,.35), transparent 70%), radial-gradient(700px 300px at 92% 0%, rgba(124,58,237,.22), transparent 70%)",
          }}
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 max-w-[780px]">
              <div className="flex items-center gap-2.5 font-mono text-[12.5px] tracking-[0.2em] uppercase text-cyan-400">
                <span className="block w-[22px] h-px bg-cyan-400" />
                Portfolyo
              </div>
              <h1
                className="m-0 font-extrabold text-[40px] md:text-[76px] leading-[1.02] tracking-[-0.035em] text-white"
                style={{
                  fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
                }}
              >
                Projelerimiz
              </h1>
              <p className="m-0 text-[15.5px] md:text-[19px] leading-[1.65] text-slate-400 max-w-[620px] text-pretty">
                Kendi ürünlerimiz ve birlikte çalıştığımız markalar için
                kurduğumuz platformlar. Hepsi yayında ya da yayına hazırlanıyor
                — vitrinde yalnızca gerçekten yaptığımız işler var.
              </p>
            </div>
          </div>
        </div>

        {/* Showcase: featured → pair → reversed featured */}
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pb-24 md:pb-32">
          <div className="flex flex-col gap-5 md:gap-10">
            <WebProjectCard project={featured} index={0} layout="split" />

            <div className="grid lg:grid-cols-2 gap-5 md:gap-10">
              <WebProjectCard project={zamlandi} index={1} />
              <WebProjectCard project={velora} index={2} />
            </div>

            {rest.map((project, i) => (
              <WebProjectCard
                key={project.id}
                project={project}
                index={3 + i}
                layout="reversed"
              />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-20 md:mt-24 text-center">
            <p className="text-sm text-slate-500 mb-4">
              Kendi projeniz için bir şeyler yapalım mı?
            </p>
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors border-b border-white/30 hover:border-white pb-0.5"
            >
              Bize Ulaşın
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
