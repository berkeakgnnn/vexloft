"use client";

import { useState } from "react";

const WIDE = [1920, 2880];
const TALL = [750, 1080];
const set = (id: string, shape: "genis" | "dik", type: string): string =>
  (shape === "genis" ? WIDE : TALL).map((w) => `/giris/oda-${id}-${shape}-${w}.${type} ${w}w`).join(", ");

interface RoomsProps {
  ids: readonly string[];
  active: number;
  near: boolean;
}

// The studio, dressed for one job at a time. The light goes out in one room and
// comes on in the next. Only the rooms around the current one are fetched.
export function Rooms({ ids, active, near }: RoomsProps): React.ReactElement | null {
  const [seen, setSeen] = useState<readonly number[]>([]);
  const more = near ? [active, active + 1, active - 1].filter((i) => ids[i] && !seen.includes(i)) : [];
  if (more.length) setSeen([...seen, ...more]); // a room that was opened once stays

  if (!near) return null;
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-walnut">
      {ids.map((id, i) =>
        seen.includes(i) ? (
          <picture key={id}>
            <source media="(min-aspect-ratio: 11/10)" type="image/avif" srcSet={set(id, "genis", "avif")} sizes="100vw" />
            <source media="(min-aspect-ratio: 11/10)" type="image/webp" srcSet={set(id, "genis", "webp")} sizes="100vw" />
            <source type="image/avif" srcSet={set(id, "dik", "avif")} sizes="100vw" />
            <img
              src={`/giris/oda-${id}-dik-1080.webp`}
              srcSet={set(id, "dik", "webp")}
              sizes="100vw"
              alt=""
              decoding="async"
              data-on={i === active || undefined}
              className="room-light absolute inset-0 h-full w-full object-cover object-[50%_45%] land:object-[72%_50%] snug:object-[56%_50%]!"
            />
          </picture>
        ) : null,
      )}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(16_9_6)_4rem,rgb(16_9_6/0.8)_16rem,rgb(16_9_6/0.62)_21rem,transparent_28rem)] land:bg-[linear-gradient(90deg,rgb(16_9_6/0.86)_0%,rgb(16_9_6/0.74)_26%,transparent_46%),linear-gradient(0deg,rgb(16_9_6/0.92)_3%,rgb(16_9_6/0.6)_14%,transparent_30%)]" />
    </div>
  );
}
