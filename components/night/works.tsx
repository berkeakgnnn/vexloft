"use client";

import Link from "next/link";
import { roomProjects } from "@/components/home/projects";
import { useNight } from "./stage";
import { Steps } from "./steps";

// 21.40, inside the studio. The picture (rooms.tsx) belongs to the stage; here
// are the words. All of them are in the page, only the current one is shown.
export function Works(): React.ReactElement {
  const { steps, go } = useNight();
  const now = steps.works;

  return (
    <section id="isler" data-scene="works" data-steps={roomProjects.length} aria-labelledby="isler-baslik" className="scene" style={{ "--steps": roomProjects.length } as React.CSSProperties}>
      <div data-panel className="scene-panel">
        <h2 id="isler-baslik" className="sr-only">
          İşlerimiz
        </h2>
        <ul className="absolute inset-x-6 bottom-[9.25rem] grid items-end sm:inset-x-10 land:inset-x-auto land:left-10 land:top-[15%] land:bottom-auto land:w-[33vw] land:items-start lg:land:left-16 lg:land:w-[30vw] snug:w-[27vw]!">
          {roomProjects.map((p, i) => (
            <li key={p.id} data-on={i === now || undefined} className="step">
              <h3 className="text-balance font-heading text-[clamp(2.1rem,9vw,3rem)] font-bold leading-[1] tracking-[-0.025em] land:text-[clamp(1.9rem,min(4.5vw,8.6svh),6rem)]">
                {p.name}
              </h3>
              <p className="mt-2 text-[1.0625rem] text-cream/80 land:mt-[1.6svh] land:text-[clamp(1rem,1.15vw,1.5rem)]">{p.kind}</p>
              <p className="mt-3 max-w-[30em] text-pretty text-[1.0625rem] leading-[1.45] land:mt-[2.2svh] land:text-[clamp(1rem,1.3vw,1.7rem)]">
                {p.description}
              </p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="line-link land:mt-[0.8svh]">
                {p.domain}
              </a>
            </li>
          ))}
        </ul>
        <div className="absolute inset-x-6 bottom-[5.5rem] flex items-center gap-6 sm:inset-x-10 land:hidden">
          <Steps scene="works" names={roomProjects.map((p) => p.name)} label="İşler" className="flex-1" />
          <Link href="/web-projelerimiz" className="line-link shrink-0 text-[1rem]">
            Bütün işler
          </Link>
        </div>
        <div className="absolute inset-x-10 bottom-[5rem] hidden items-center gap-x-[1.7vw] land:flex lg:inset-x-16">
          {roomProjects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-current={i === now || undefined}
              onClick={() => go("works", i)}
              className="scene-name"
            >
              {p.short ?? p.name}
            </button>
          ))}
          <Link href="/web-projelerimiz" className="line-link ml-[1.2vw] text-[clamp(0.95rem,1.05vw,1.3rem)] short:hidden">
            Bütün işlerimiz
          </Link>
        </div>
      </div>
    </section>
  );
}
