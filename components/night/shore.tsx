import Link from "next/link";
import { SITE_EMAIL, SOCIAL_LINKS } from "@/lib/site";

const pages = [
  { href: "/web-projelerimiz", label: "Bütün işlerimiz" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/data", label: "Veri panelleri" },
];

// The page ends where it began: the same water, a morning later. The last
// lines stand on it, below the building.
export function Shore(): React.ReactElement {
  const link = "inline-flex min-h-11 items-center underline-offset-[6px] hover:underline";
  return (
    <footer className="relative isolate flex min-h-[90svh] flex-col justify-end px-6 pb-[7.5rem] pt-24 text-cream sm:px-10 lg:px-16">
      <div className="relative">
        {/* As tall as the words, so they stand out from the white building on any screen */}
        <div aria-hidden="true" className="absolute -inset-x-6 -bottom-[7.5rem] -top-32 -z-10 bg-linear-to-t from-[#0d2450]/85 via-[#0d2450]/65 via-[calc(100%-8rem)] to-transparent sm:-inset-x-10 lg:-inset-x-16" />
        <p className="max-w-[17em] text-balance font-heading text-[clamp(1.5rem,3.7vw,4.6rem)] font-bold leading-[1.05] tracking-[-0.025em]">
          Projenizi doğrudan işi yapan kişiyle konuşursunuz.
        </p>
        <div className="mt-3 grid gap-x-12 text-[1.0625rem] md:mt-7 md:gap-y-4 md:grid-cols-[auto_auto_1fr] lg:text-[1.125rem]">
          <nav aria-label="Sayfalar" className="flex flex-wrap gap-x-6 sm:gap-x-7">
            {pages.map((p) => (
              <Link key={p.href} href={p.href} className={link}>
                {p.label}
              </Link>
            ))}
          </nav>
          <ul className="flex flex-wrap gap-x-7">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer me" className={link}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="flex min-h-11 flex-wrap items-center gap-x-5 sm:gap-x-7 md:justify-end">
            <a href={`mailto:${SITE_EMAIL}`} className={link}>
              {SITE_EMAIL}
            </a>
            <span>
              © {new Date().getFullYear()} Vexloft<span className="max-sm:hidden">, Antalya</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
