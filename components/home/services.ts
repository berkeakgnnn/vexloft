import { SOCIAL_LINKS } from "@/lib/site";
import { showcaseProjects } from "./projects";

export interface Service {
  name: string;
  text: string;
  examples: { name: string; url: string }[];
}

const work = (...ids: string[]): Service["examples"] =>
  ids.flatMap((id) => {
    const p = showcaseProjects.find((q) => q.id === id);
    return p ? [{ name: p.short ?? p.name, url: p.url }] : [];
  });

// The order and the names are also written on the wall: scripts/cephe/gece.py.
export const services: Service[] = [
  {
    name: "Web sitesi",
    text: "Kurumsal site, e-ticaret ve QR menü. İçeriği yönetim panelinden kendiniz güncelleyebilirsiniz.",
    examples: work("denta7", "akay", "surekli-tiyatro"),
  },
  {
    name: "Uygulama",
    text: "iOS ve Android için birlikte hazırlıyoruz. Mağaza başvurusunu, bildirimleri, uygulama içi aboneliği ve yayın sonrası bakımı da üstleniyoruz.",
    examples: work("pacopilot", "zamlandi", "loc"),
  },
  {
    name: "Mobil oyun",
    text: "Oyunun kurallarını, çizimlerini, seslerini ve yazılımını hazırlıyor, oyunu mağazada yayınlıyoruz. Aşağıdakiler kendi oyunlarımız.",
    examples: work(
      "queenspalace",
      "animyst",
      "sizzle",
      "blobs",
      "elevatorking",
      "honestgarage",
    ),
  },
  {
    name: "Kısa film",
    text: "Telefon ekranı için üç boyutlu çizgi filmler. Hikâye, çizim, kurgu ve ses bizde.",
    examples: [{ name: "Vexloft Studio kanalı", url: SOCIAL_LINKS[0].url }],
  },
];
