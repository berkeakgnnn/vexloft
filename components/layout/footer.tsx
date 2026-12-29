import Link from "next/link";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { SITE_EMAIL } from "@/lib/site";

const pages = [
  { href: "/web-projelerimiz", label: "İşlerimiz" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/data", label: "Veri panelleri" },
];

export function Footer(): React.ReactElement {
  const link = "flex min-h-11 items-center underline-offset-[6px] hover:underline";
  return (
    <footer className="bg-deep px-6 pb-10 pt-16 text-[1.0625rem] text-cream/80 sm:px-10 lg:px-16 lg:pt-20">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label="Vexloft ana sayfa" className="inline-flex min-h-11 items-center">
            <Logo variant="light" />
          </Link>
          <p className="mt-4 max-w-[26rem] leading-relaxed">
            Antalya&apos;da web sitesi, uygulama, mobil oyun ve kısa film yapıyoruz.
          </p>
        </div>
        <nav aria-label="Sayfalar">
          {pages.map((p) => (
            <Link key={p.href} href={p.href} className={link}>
              {p.label}
            </Link>
          ))}
        </nav>
        <div>
          <a href={`mailto:${SITE_EMAIL}`} className={`${link} text-cream`}>
            {SITE_EMAIL}
          </a>
          <p className="flex min-h-11 items-center">Antalya, Türkiye</p>
          <SocialLinks className="mt-1" />
        </div>
      </div>
      <p className="mt-14 text-[0.9375rem] text-cream/60">
        © {new Date().getFullYear()} Vexloft
      </p>
    </footer>
  );
}
