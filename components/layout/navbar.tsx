"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";

const links = [
  { href: "/web-projelerimiz", label: "İşlerimiz" },
  { href: "/#filmler", label: "Filmler" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "Bize yazın" },
];

interface NavbarProps {
  /** "ink" for pages that open on the light concrete wall */
  tone?: "cream" | "ink";
}

// At the top the menu lies on the picture. Further down it leaves, and comes
// back on a dark, half see-through strip as soon as the visitor scrolls up.
export function Navbar({ tone = "cream" }: NavbarProps): React.ReactElement {
  const [place, setPlace] = useState<"top" | "away" | "back">("top");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = (): void => {
      const y = window.scrollY;
      if (y < 40) setPlace("top");
      else if (y > last + 4) setPlace("away");
      else if (y < last - 4) setPlace("back");
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent): void => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const dark = open || place !== "top" || tone === "cream";
  const link = "flex min-h-11 items-center decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline";

  return (
    <header
      className={`${place === "top" ? "absolute" : "fixed"} inset-x-0 top-0 z-50 transition-[transform,background-color] duration-300 ${
        place === "away" && !open ? "-translate-y-full" : ""
      } ${open ? "bg-night" : place === "back" ? "bg-deep/80 backdrop-blur-md" : ""} ${dark ? "text-cream" : "text-ink"}`}
    >
      <div className="flex items-center justify-between px-6 py-3 sm:px-10 md:py-5 lg:px-16">
        <Link href="/" aria-label="Vexloft ana sayfa" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
          <Logo variant={dark ? "light" : "dark"} />
        </Link>
        <nav aria-label="Ana menü" className="hidden items-center gap-8 text-[1.0625rem] md:flex lg:gap-10">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined} className={link}>
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="flex min-h-11 items-center text-[1.125rem] underline decoration-1 underline-offset-[7px] md:hidden"
        >
          {open ? "Kapat" : "Menü"}
        </button>
      </div>
      <nav
        id="menu"
        aria-label="Ana menü"
        hidden={!open}
        className="h-[calc(100dvh-4.25rem)] overflow-y-auto bg-night px-6 pb-10 pt-6 sm:px-10 md:hidden"
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="flex min-h-16 items-center font-heading text-[2.25rem] font-bold tracking-[-0.02em]"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
