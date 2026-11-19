// Home page project showcase. Every project gets the same
// asset pair (desktop + mobile shot of its live site) so none dominates.
export interface ShowcaseProject {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  domain: string;
  desktop: string;
  mobile: string;
  accent: string;
  glow: string;
}

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "queenspalace",
    name: "Queens Palace",
    category: "Mobil oyun + site",
    description:
      "Saf mantık kraliçe bulmacası. 1.000 bölüm, 10 saray odası, herkes için aynı Günlük Bulmaca. App Store'da yayında.",
    url: "https://queenspalace.vexloft.com",
    domain: "queenspalace.vexloft.com",
    desktop: "/showcase/queenspalace-desktop.jpg",
    mobile: "/showcase/queenspalace-mobile.jpg",
    accent: "#f4c66a",
    glow: "rgba(168, 85, 247, 0.45)",
  },
  {
    id: "animyst",
    name: "AniMyst",
    category: "Mobil oyun + site",
    description:
      "Bulanık görselden anime karakterini bil, paket aç, 600 kart topla. Günlük meydan okuma ve aylık sıralama.",
    url: "https://animyst.vexloft.com",
    domain: "animyst.vexloft.com",
    desktop: "/showcase/animyst-desktop.jpg",
    mobile: "/showcase/animyst-mobile.jpg",
    accent: "#e879f9",
    glow: "rgba(217, 70, 239, 0.42)",
  },
  {
    id: "denta7",
    name: "Denta7",
    category: "Klinik web sitesi",
    description:
      "Kepez'deki ağız ve diş sağlığı polikliniği için TR/EN site. Tedaviler, ilk ziyaret adımları, 3D implant anlatımı ve randevu talebi.",
    url: "https://www.denta7.com",
    domain: "denta7.com",
    desktop: "/showcase/denta7-desktop.jpg",
    mobile: "/showcase/denta7-mobile.jpg",
    accent: "#d9b77e",
    glow: "rgba(45, 120, 100, 0.40)",
  },
  {
    id: "surekli-tiyatro",
    name: "Sürekli Tiyatro",
    category: "Tiyatro sitesi + CMS",
    description:
      "Antalya'daki Sürekli Tiyatro'nun sitesi ve yönetim paneli. Oyunlar, gösterim takvimi, koltuk durumu ve Biletinial bilet bağlantıları; atölyelere başvuru formu. Tiyatro hepsini kendi panelinden güncelliyor.",
    url: "https://sureklitiyatro.com",
    domain: "sureklitiyatro.com",
    desktop: "/showcase/surekli-tiyatro-desktop.jpg",
    mobile: "/showcase/surekli-tiyatro-mobile.jpg",
    accent: "#e9c11a",
    glow: "rgba(233, 193, 26, 0.35)",
  },
  {
    id: "loc",
    name: "Loc",
    category: "iOS + Android uygulama + site",
    description:
      "Antalya'dan başlayan sosyal harita. Gittiğin mekânda bir kare bırakırsın, kare haritada o mekânın üstünde 24 saat kalır. Canlı konum paylaşılmaz. iOS ve Android'de kapalı beta.",
    url: "https://loc.vexloft.com",
    domain: "loc.vexloft.com",
    desktop: "/showcase/loc-desktop.jpg",
    mobile: "/showcase/loc-mobile.jpg",
    accent: "#3dd6de",
    glow: "rgba(0, 124, 137, 0.45)",
  },
  {
    id: "blobs",
    name: "Blobs vs Humans",
    category: "iOS oyun + site",
    description:
      "Piksel sanatlı şerit savunma oyunu. Uçan dairen bir tarlaya düştü, komşular dirgenle geliyor. 24 blob dizip insanların numaralarını öğren, herkesi eve götür. Yakında iPhone'da.",
    url: "https://blobsvshumans.vexloft.com",
    domain: "blobsvshumans.vexloft.com",
    desktop: "/showcase/blobs-desktop.jpg",
    mobile: "/showcase/blobs-mobile.jpg",
    accent: "#f2e08a",
    glow: "rgba(45, 212, 191, 0.35)",
  },
  {
    id: "hollowcall",
    name: "Hollowcall",
    category: "iOS oyun + site",
    description:
      "Kulaklık için tasarlanmış, seslendirmeli korku hikâyesi. Ormandaki şey duyduğu sesleri taklit edip sana adınla sesleniyor; kime cevap vereceğine sen karar veriyorsun. 55 son. Yakında iPhone'da.",
    url: "https://hollowcall.vexloft.com",
    domain: "hollowcall.vexloft.com",
    desktop: "/showcase/hollowcall-desktop.jpg",
    mobile: "/showcase/hollowcall-mobile.jpg",
    accent: "#e8692e",
    glow: "rgba(232, 105, 46, 0.32)",
  },
  {
    id: "astra",
    name: "ASTRA",
    category: "iOS + Android oyun + site",
    description:
      "Yıldız atlası gibi çizilmiş 2–5 dakikalık sinerji roguelike. 5×5 gökyüzü, takımyıldızlar, günlük ortak gökyüzü. iOS ve Android'de.",
    url: "https://astra.vexloft.com",
    domain: "astra.vexloft.com",
    desktop: "/showcase/astra-desktop.jpg",
    mobile: "/showcase/astra-mobile.jpg",
    accent: "#e9d5a1",
    glow: "rgba(234, 179, 8, 0.28)",
  },
  {
    id: "sizzle",
    name: "Sizzle Street",
    category: "iOS + Android oyun + site",
    description:
      "Sokak lezzetleri düellosu. Tezgâhını diz, 20 saniyelik akşam kalabalığı kendiliğinden oynasın; müşteri en lezzetli tezgâha yürür. iOS ve Android'de.",
    url: "https://sizzle.vexloft.com",
    domain: "sizzle.vexloft.com",
    desktop: "/showcase/sizzle-desktop.jpg",
    mobile: "/showcase/sizzle-mobile.jpg",
    accent: "#ffc857",
    glow: "rgba(255, 122, 61, 0.40)",
  },
  {
    id: "pacopilot",
    name: "PA Copilot",
    category: "iOS + Android uygulama + site",
    description:
      "Pilotlar için anons yardımcısı. Uçuşu bir kez girin; anons İngilizce, Türkçe ve Almanca hazır. Tamamen çevrimdışı. iOS ve Android için.",
    url: "https://pacopilot.vexloft.com",
    domain: "pacopilot.vexloft.com",
    desktop: "/showcase/pacopilot-desktop.jpg",
    mobile: "/showcase/pacopilot-mobile.jpg",
    accent: "#67d4f5",
    glow: "rgba(56, 189, 248, 0.38)",
  },
  {
    id: "velora",
    name: "Velora Chocolate",
    category: "E-ticaret",
    description:
      "Premium çikolata markası için 3D önizlemeli kutu tasarlama, kurumsal hediye ve çok dilli katalog.",
    url: "https://velorachocos.com",
    domain: "velorachocos.com",
    desktop: "/showcase/velora-desktop.jpg",
    mobile: "/showcase/velora-mobile.jpg",
    accent: "#d6a86a",
    glow: "rgba(180, 83, 9, 0.38)",
  },
  {
    id: "alkor",
    name: "Alkor Cephe Sistemleri",
    category: "Kurumsal web + CMS",
    description:
      "Çok dilli kurumsal site ve içerik paneli. Projeler, hizmetler ve medya tek yerden yönetiliyor.",
    url: "https://alkorcephesistemleri.com/tr",
    domain: "alkorcephesistemleri.com",
    desktop: "/showcase/alkor-desktop.jpg",
    mobile: "/showcase/alkor-mobile.jpg",
    accent: "#d4b46a",
    glow: "rgba(59, 130, 246, 0.35)",
  },
];
