"use client";

import { useEffect, useRef, useState } from "react";
import { Basket } from "@/components/loft/basket";
import { cover } from "@/components/loft/crop";
import path from "@/components/loft/flight-path.json";
import { SITE_EMAIL } from "@/lib/site";
import { ContactForm } from "./contact-form";

const RATIO = { wide: 2880 / 1620, tall: 1290 / 2796 };

interface ContactSceneProps {
  /** the same place at night: nobody home, and with the light on */
  dark: React.ReactElement;
  lit: React.ReactElement;
  heading: "h1" | "h2";
}

// The last picture of the site. A sent note goes up in the basket; when it
// reaches the beam, the light in the studio comes on.
export function ContactScene({ dark, lit, heading: Heading }: ContactSceneProps): React.ReactElement {
  const box = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const rope = useRef<SVGPathElement>(null);
  const basketImg = useRef<HTMLImageElement>(null);
  const mirror = useRef<HTMLImageElement>(null);
  const up = useRef(false);
  const [light, setLight] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const b = scene.current;
    if (!b) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const land = window.matchMedia("(min-aspect-ratio: 11/10)");
    const basket = new Basket({ rope: rope.current, basket: basketImg.current, mirror: mirror.current }, still);
    basket.length = 1;
    let raf = 0;
    let last = 0;
    let lastY = window.scrollY;
    let px = 0;
    let seen = false;

    const place = (): void => {
      const { clientWidth: w, clientHeight: h } = b;
      const shape = land.matches ? "wide" : "tall";
      const crop = cover(RATIO[shape], w, h, shape === "wide" ? [0.88, 0.5] : [0.5, 0.44]);
      const point = (path[shape] as (number[] | null)[])[0];
      if (!point) return;
      basket.draw({
        x: ((point[0] - crop.x) / crop.w) * w,
        y: ((point[1] - crop.y) / crop.h) * h,
        water: ((point[2] - crop.y) / crop.h) * h,
        width: Math.max(66, (point[3] / crop.w) * w * 1.12),
      });
    };
    const tick = (now: number): void => {
      raf = 0;
      if (!seen) return;
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      basket.push((window.scrollY - lastY) * 0.0012);
      lastY = window.scrollY;
      const to = up.current ? 0.1 : 1;
      const way = to - basket.length;
      basket.length += Math.sign(way) * Math.min(Math.abs(way), dt * 0.42);
      if (up.current && basket.length < 0.13) setLight(true);
      basket.step(dt, now);
      place();
      raf = requestAnimationFrame(tick);
    };
    const watch = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!seen || raf || still) return;
      last = performance.now();
      lastY = window.scrollY;
      raf = requestAnimationFrame(tick);
    });
    const sized = new ResizeObserver(place);
    const pointer = (e: PointerEvent): void => {
      basket.touch(e, e.clientX - px);
      px = e.clientX;
    };
    watch.observe(b);
    sized.observe(b);
    window.addEventListener("pointermove", pointer, { passive: true });
    return () => {
      seen = false;
      cancelAnimationFrame(raf);
      watch.disconnect();
      sized.disconnect();
      window.removeEventListener("pointermove", pointer);
    };
  }, []);

  return (
    <section ref={box} id="iletisim" className="relative bg-deep">
      <div ref={scene} className="sticky top-0 h-[100svh] overflow-hidden">
        {dark}
        <div className={`transition-opacity duration-1000 ${light ? "opacity-100" : "opacity-0"}`}>{lit}</div>
        {/* eslint-disable-next-line @next/next/no-img-element -- the basket's own reflection */}
        <img ref={mirror} src="/giris/sepet.webp" alt="" width={336} height={479} className="pointer-events-none absolute left-0 top-0 h-auto opacity-0 blur-[1.5px] brightness-[0.3]" />
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
          <path ref={rope} fill="none" stroke="#8d8a86" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element -- one small fixed picture, moved every frame */}
        <img ref={basketImg} src="/giris/sepet.webp" alt="" width={336} height={479} className="absolute left-0 top-0 h-auto origin-top opacity-0 brightness-[0.62] saturate-[0.8]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-deep to-transparent" />
      </div>
      <div className="relative -mt-[100svh] flex min-h-[100svh] flex-col justify-center px-6 pb-16 pt-28 upright:pt-[62svh] sm:px-10 lg:px-16">
        <div className="max-w-[35rem] land:w-[44vw]">
          <Heading className="font-heading text-[clamp(2.4rem,5.4vw,4.75rem)] font-bold leading-[1] tracking-[-0.025em]">Bize yazın</Heading>
          {!sent && (
            <p className="mt-4 text-pretty text-[1.1875rem] leading-[1.5]">
              Notunuzu bırakın, okuyup e-postayla dönelim. Doğrudan yazmak isterseniz:{" "}
              <a href={`mailto:${SITE_EMAIL}`} className="underline underline-offset-[5px] hover:decoration-2">
                {SITE_EMAIL}
              </a>
            </p>
          )}
          <div className="mt-7">
            <ContactForm
              onSent={() => {
                up.current = true;
                setSent(true);
                const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                if (still) setLight(true);
                box.current?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
              }}
              onReset={() => {
                up.current = false;
                setSent(false);
                setLight(false);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
