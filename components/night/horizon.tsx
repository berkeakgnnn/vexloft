"use client";

import { useEffect, useRef, useState } from "react";

// The menu of the home page: the line of the horizon with the night on it. The
// moon travels along it as the page scrolls and is the sun by the time it is
// morning. A name winds the night to that hour.
const STOPS = [
  { id: "giris", label: "Giriş", at: 0, minutes: 19 * 60 + 10 },
  { id: "isler", label: "İşler", at: 21, minutes: 21 * 60 + 40 },
  { id: "filmler", label: "Filmler", at: 43, minutes: 24 * 60 + 20 },
  { id: "hizmetler", label: "Hizmetler", at: 67, minutes: 30 * 60 + 50 },
  { id: "iletisim", label: "Bize yazın", at: 100, minutes: 32 * 60 + 15 },
] as const;

const clamp = (v: number): number => Math.max(0, Math.min(1, v));

export function Horizon(): React.ReactElement {
  const bar = useRef<HTMLElement>(null);
  const clock = useRef<HTMLTimeElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    let raf = 0;
    let tops: number[] = [];
    let last = -1;

    const measure = (): void => {
      tops = STOPS.map((s) => {
        const el = document.getElementById(s.id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
      draw();
    };
    function draw(): void {
      raf = 0;
      const y = window.scrollY;
      let i = tops.length - 1;
      while (i > 0 && y < tops[i] - 2) i--;
      const a = STOPS[i];
      const b = STOPS[Math.min(i + 1, STOPS.length - 1)];
      const p = a === b ? 0 : clamp((y - tops[i]) / Math.max(1, tops[i + 1] - tops[i]));
      const at = a.at + (b.at - a.at) * p;
      if (Math.abs(at - last) < 0.02) return;
      last = at;
      const minutes = Math.round((a.minutes + (b.minutes - a.minutes) * p) / 5) * 5;
      const s = bar.current?.style;
      s?.setProperty("--at", `${at}%`);
      // the moon wanes on its way; from the first light on the wall it is the sun
      s?.setProperty("--sun", String(clamp((at - 55) / 14)));
      s?.setProperty("--dark", `${3 + 13 * clamp(Math.abs(at - 40) / 30)}px`);
      if (clock.current) clock.current.textContent = `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}.${String(minutes % 60).padStart(2, "0")}`;
      setNow(p > 0.92 ? i + 1 : i);
    }
    const onScroll = (): void => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const sized = new ResizeObserver(measure);
    sized.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      sized.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav ref={bar} aria-label="Ana menü" className="horizon">
      <div className="relative mx-6 h-[4.5rem] sm:mx-10 lg:mx-16">
        <span aria-hidden="true" className="horizon-line" />
        <span aria-hidden="true" className="horizon-light">
          <time ref={clock}>19.10</time>
          <svg viewBox="-12 -12 24 24" width="24" height="24">
            <mask id="ay">
              <rect x="-12" y="-12" width="24" height="24" fill="#fff" />
              <circle className="horizon-shadow" r="8.6" fill="#000" />
            </mask>
            <circle r="8" fill="#fffaf0" mask="url(#ay)" className="horizon-moon" />
            <circle r="8" fill="#ffb84d" className="horizon-sun" />
          </svg>
        </span>
        <ul>
          {STOPS.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={i === now ? "true" : undefined} style={{ left: `${s.at}%` }} data-edge={i === 0 ? "start" : i === STOPS.length - 1 ? "end" : undefined}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
