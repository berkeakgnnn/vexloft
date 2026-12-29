"use client";

import { films } from "@/components/home/films";
import { SOCIAL_LINKS } from "@/lib/site";
import { useNight } from "./stage";
import { Steps } from "./steps";

// 00.20. The film is thrown on the whole front of the building by the stage
// (outdoors.ts, reel.ts). This is the peak of the page, so the words keep low.
export function Films(): React.ReactElement {
  const { steps, go } = useNight();
  const now = steps.films;

  return (
    <section id="filmler" data-scene="films" data-steps={films.length} aria-labelledby="film-baslik" className="scene" style={{ "--steps": films.length } as React.CSSProperties}>
      <div data-panel className="scene-panel">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[46%] bg-linear-to-t from-deep from-20% via-deep/60 to-transparent land:h-[34%]" />
        <div className="scene-title absolute inset-x-6 top-[6.5svh] sm:inset-x-10 land:inset-x-auto land:left-10 land:top-[15%] land:w-[30vw] lg:land:left-16">
          <h2 id="film-baslik" className="font-heading text-[clamp(2.1rem,9vw,3rem)] font-bold leading-[1] tracking-[-0.025em] land:text-[clamp(1.9rem,min(4.5vw,8.6svh),6rem)]">
            Kısa filmler
          </h2>
          <p className="mt-3 hidden max-w-[26em] text-pretty leading-[1.45] land:mt-[2.2svh] land:block short:hidden land:text-[clamp(1rem,1.3vw,1.7rem)]">
            Vexloft Studio kanalında yayınlıyoruz. Çizimleri, kamera hareketlerini ve ışığı kod yazarak oluşturuyoruz.
          </p>
          <a href={SOCIAL_LINKS[0].url} target="_blank" rel="noopener noreferrer" className="line-link hidden land:mt-[0.8svh] land:inline-flex short:hidden">
            Bütün filmler YouTube&apos;da
          </a>
        </div>

        <ul className="absolute inset-x-6 bottom-[9.25rem] grid items-end sm:inset-x-10 land:inset-x-auto land:bottom-[8.5rem] land:left-10 land:w-[30vw] lg:land:left-16">
          {films.map((film, i) => (
            <li key={film.id} data-on={i === now || undefined} className="step">
              <h3 className="font-heading text-[clamp(1.9rem,8vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.02em] land:text-[clamp(1.5rem,2.5vw,3.4rem)]">{film.title}</h3>
              <p className="mt-1 text-pretty text-[1.0625rem] leading-[1.4] short:hidden land:mt-[1svh] land:max-w-[24em] land:text-[clamp(1rem,1.3vw,1.7rem)]">{film.description}</p>
              <a href={film.url} target="_blank" rel="noopener noreferrer" className="line-link">
                Filmi izleyin
              </a>
            </li>
          ))}
        </ul>
        <div className="absolute bottom-[5rem] left-10 hidden items-center gap-x-[1.9vw] land:flex lg:left-16">
          {films.map((film, i) => (
            <button key={film.id} type="button" aria-current={i === now || undefined} onClick={() => go("films", i)} className="scene-name">
              {film.title}
            </button>
          ))}
        </div>
        <Steps scene="films" names={films.map((f) => f.title)} label="Filmler" className="absolute inset-x-6 bottom-[5.5rem] sm:inset-x-10 land:hidden" />
      </div>
    </section>
  );
}
