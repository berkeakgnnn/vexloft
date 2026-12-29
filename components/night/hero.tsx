import Link from "next/link";
import { HeroCopy } from "@/components/home/hero-copy";
import { Logo } from "@/components/logo";

/** 19.10, the first screen: the name, one sentence and the basket. */
export function Hero(): React.ReactElement {
  return (
    <div id="giris" className="relative">
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-3 opacity-(--copy,1) sm:px-10 md:py-5 lg:px-16">
        <Link href="/" aria-label="Vexloft ana sayfa" className="flex min-h-11 items-center">
          <Logo variant="light" />
        </Link>
        <Link href="/hakkimizda" className="flex min-h-11 items-center text-[1.0625rem] decoration-2 underline-offset-8 hover:underline">
          Hakkımızda
        </Link>
      </header>
      <HeroCopy />
    </div>
  );
}
