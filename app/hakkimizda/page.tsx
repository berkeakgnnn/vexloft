import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Closing } from "@/components/shared/closing";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Hakkımızda",
  "Vexloft, Antalya'da yazılım ve kısa film stüdyosu. Tasarımı yapan, kodu yazan ve ürünü yayına alan aynı ekip.",
  "/hakkimizda",
);

const promises = [
  {
    title: "Önce işinizi soruyoruz",
    text: "Kim kullanacak, ne işe yarayacak? Tasarıma ondan sonra başlıyoruz.",
  },
  {
    title: "Sizi habersiz bırakmıyoruz",
    text: "Ne yaptığımızı, nedenini ve ne zaman biteceğini açıkça söylüyoruz.",
  },
  {
    title: "Yayından sonra da buradayız",
    text: "Hata çıkarsa düzeltiyoruz, güncellemeleri yapıyoruz.",
  },
];

export default function HakkimizdaPage(): React.ReactElement {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative flex min-h-[86svh] flex-col justify-end overflow-hidden bg-walnut px-6 pb-14 pt-40 sm:px-10 lg:px-16 lg:pb-20">
          <picture>
            <source media="(min-aspect-ratio: 11/10)" type="image/avif" srcSet="/giris/oda-ic-1920.avif 1920w, /giris/oda-ic-2880.avif 2880w" sizes="100vw" />
            <source media="(min-aspect-ratio: 11/10)" type="image/webp" srcSet="/giris/oda-ic-1920.webp 1920w" sizes="100vw" />
            <img
              src="/giris/oda-dik-1080.webp"
              alt="Stüdyonun içi: ceviz duvar, iki çalışma masası ve ekranlar."
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#160c07]/95 via-[#160c07]/55 to-[#160c07]/20" />
          <h1 className="relative max-w-[17ch] text-balance font-heading text-[clamp(2.4rem,6.6vw,6rem)] font-bold leading-[0.99] tracking-[-0.027em]">
            Konuştuğunuz kişi, işi yapan kişi.
          </h1>
        </section>

        <section className="grid gap-x-10 gap-y-8 bg-walnut px-6 pb-24 pt-10 text-[1.1875rem] leading-[1.55] sm:px-10 md:grid-cols-[5fr_7fr] md:text-[1.3125rem] lg:px-16 lg:pb-36">
          <p className="max-w-[24rem] text-pretty font-semibold">Vexloft, Antalya&apos;da bir yazılım ve kısa film stüdyosu.</p>
          <div className="max-w-[38rem] space-y-5 text-pretty">
            <p>
              Arada proje yöneticisi ya da aracı yok. Tasarımı yapan da, kodu yazan da, ürünü yayına
              alan da biziz.
            </p>
            <p>
              Diş kliniğinden tiyatroya, pilot uygulamasından telefon oyununa kadar farklı işler yaptık.
              Müşteri işlerinin yanında kendi oyunlarımızı, uygulamalarımızı ve çizgi filmlerimizi de
              yayınlıyoruz.
            </p>
          </div>
        </section>

        <section aria-labelledby="nasil">
          <h2 id="nasil" className="panel pb-12 pt-20 lg:pb-16 lg:pt-32 font-heading text-[clamp(2.4rem,6vw,5.25rem)] font-bold leading-[1] tracking-[-0.025em]">
            Nasıl çalışıyoruz
          </h2>
            {promises.map((p) => (
              <div key={p.title} className="panel panel-row grid gap-x-10 gap-y-3 py-9 md:grid-cols-[5fr_7fr] md:py-12">
                <h3 className="max-w-[16ch] font-heading text-[1.75rem] font-bold leading-[1.05] tracking-[-0.02em] md:text-[2.25rem]">{p.title}</h3>
                <p className="max-w-[38rem] text-pretty text-[1.1875rem] leading-[1.5] md:text-[1.3125rem]">{p.text}</p>
              </div>
            ))}
        </section>
        <Closing>Aklınızdaki işi anlatın.</Closing>
      </main>
      <Footer />
    </>
  );
}
