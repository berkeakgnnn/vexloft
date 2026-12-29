import { TugLink } from "@/components/shared/tug-link";

export function HeroCopy(): React.ReactElement {
  return (
    <div className="relative flex h-(--stage) opacity-(--copy,1) flex-col justify-end px-6 pb-[6.75rem] sm:px-10 lg:px-16">
      <h1 className="font-heading text-[clamp(1.95rem,8.9vw,5rem)] font-bold leading-[1.02] tracking-[-0.022em] land:text-[clamp(2.2rem,5.1vw,6.4rem)]">
        Aklınızdaki işi anlatın,
        <br />
        biz yapalım.
      </h1>
      <p className="mt-4 max-w-[27em] text-pretty text-[1.125rem] leading-[1.45] land:mt-[1.2vw] land:text-[clamp(1.0625rem,1.4vw,1.75rem)] short:hidden">
        Antalya&apos;da web sitesi, uygulama, mobil oyun ve kısa film yapıyoruz. Tasarımı, yazılımı ve yayına almayı aynı ekip üstleniyor.
      </p>
      <div className="mt-6 flex items-center gap-7">
        <TugLink href="#iletisim">Bize yazın</TugLink>
        <a href="#isler" className="line-link">
          İşlerimize bakın
        </a>
      </div>
    </div>
  );
}
