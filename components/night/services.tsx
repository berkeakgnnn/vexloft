"use client";

import Link from "next/link";
import { services } from "@/components/home/services";
import { useNight } from "./stage";

// 06.50. The four services are written on the side of the building; the first
// sun sinks along the wall and lights them one after the other.
export function Services(): React.ReactElement {
  const { steps, go, words } = useNight();
  const now = steps.services;

  return (
    <section id="hizmetler" data-scene="services" data-steps={services.length} aria-labelledby="hizmet-baslik" className="scene" style={{ "--steps": services.length } as React.CSSProperties}>
      <div data-panel className="scene-panel">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[52%] bg-linear-to-t from-deep from-30% via-deep/75 to-transparent land:hidden" />
        <h2 id="hizmet-baslik" className="sr-only">
          Hizmetlerimiz
        </h2>
        <p className="absolute left-10 top-[15%] hidden w-[30vw] text-balance font-heading text-[clamp(1.7rem,min(3.7vw,7.4svh),5.2rem)] font-bold leading-[1] tracking-[-0.025em] land:block lg:left-16 short:hidden">
          Tasarlıyoruz, kodluyoruz, yayına alıyoruz.
        </p>
        {words.map((w, i) => (
          <button
            key={services[i].name}
            type="button"
            aria-label={services[i].name}
            aria-current={i === now || undefined}
            onClick={() => go("services", i)}
            className="absolute"
            style={w}
          />
        ))}
        <ul className="absolute inset-x-6 bottom-[6rem] grid items-end sm:inset-x-10 land:inset-x-auto land:bottom-auto land:left-10 land:top-[calc(15%+min(16vw,31svh))] land:w-[29vw] land:items-start lg:land:left-16 short:top-[12%] short:w-[38vw]">
          {services.map((s, i) => (
            <li key={s.name} data-on={i === now || undefined} className="step">
              <h3 className="font-heading text-[1.75rem] font-bold leading-[1.05] tracking-[-0.02em] land:text-[clamp(1.25rem,1.9vw,2.6rem)]">{s.name}</h3>
              <p className="mt-2 max-w-[28em] text-pretty text-[1.0625rem] leading-[1.45] land:text-[clamp(1rem,1.3vw,1.7rem)]">{s.text}</p>
              <ul className="mt-1 flex flex-wrap gap-x-5 land:mt-[1.2svh]">
                {s.examples.map((e) => (
                  <li key={e.name}>
                    <a href={e.url} target="_blank" rel="noopener noreferrer" className="line-link text-[1rem] land:text-[clamp(1rem,1.15vw,1.5rem)]">
                      {e.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <Link href="/hizmetler" className="line-link absolute bottom-[5.25rem] left-10 hidden text-[clamp(0.95rem,1.05vw,1.3rem)] land:inline-flex lg:left-16 short:hidden">
          Hizmetlerin tamamı
        </Link>
      </div>
    </section>
  );
}
