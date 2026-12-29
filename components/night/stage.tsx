"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Basket, type BasketPlace } from "@/components/loft/basket";
import { cover, type Crop } from "@/components/loft/crop";
import { FrameStore } from "@/components/loft/frames";
import {
  FILE,
  FOCUS,
  frameCount,
  HORIZON,
  LINE_HEIGHTS,
  LINES,
  pulleyAt,
  RATIO,
  WALLS,
  type Flight,
  type Place,
  type SceneName,
  type Shape,
} from "./hours";
import { Outdoors, type Hour, type Still } from "./outdoors";
import { Reel } from "./reel";
import { Rooms } from "./rooms";

// The whole home page is one night at one place. This component owns the
// picture behind everything: scrolling moves the clock and the camera, the
// scenes (works, films, services, letter) only bring their text.

// Must match the `room` and `land` variants in app/globals.css.
const ROOM = "(min-aspect-ratio: 29/20) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const LAND = "(min-aspect-ratio: 11/10)";
const STILL = "(prefers-reduced-motion: reduce)";

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface Night {
  /** which work, film or service is on */
  steps: Record<SceneName, number>;
  go: (scene: SceneName, step: number) => void;
  /** where the words on the wall are on screen at dawn */
  words: Box[];
}

const START: Record<SceneName, number> = { works: 0, films: 0, services: 0, letter: 0 };
const NightContext = createContext<Night>({ steps: START, go: () => undefined, words: [] });
export const useNight = (): Night => useContext(NightContext);

const clamp = (v: number, a = 0, b = 1): number => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, v: number): number => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Where the page is: resting at a place, or p of the way between two. */
interface Moment {
  from: Place;
  to: Place;
  flight: Flight | null;
  p: number;
  scene: SceneName | null;
}

interface Stop {
  name: SceneName;
  el: HTMLElement;
  steps: number;
  top: number;
  end: number; // last scroll position at which the scene is pinned
}

const PLACE_OF: Record<SceneName, Place> = { works: "room", films: "night", services: "dawn", letter: "morning" };
const FLIGHT_TO: Record<SceneName, Flight> = { works: "enter", films: "leave", services: "dawn", letter: "morning" };
// the flights that may be needed next; the frames of the others are let go
const NEAR: Record<SceneName | Place, readonly string[]> = {
  dusk: ["enter"],
  works: ["enter"],
  room: ["enter"],
  films: ["enter", "dawn"],
  night: ["enter", "dawn"],
  services: ["dawn", "morning"],
  dawn: ["enter", "dawn", "morning"],
  letter: ["morning"],
  morning: ["dawn", "morning"],
};
// how bright the rope and the basket are
const DAYLIGHT: Record<Place, number> = { dusk: 0.93, room: 0.93, night: 0.34, dawn: 0.55, morning: 1 };

interface NightStageProps {
  picture: React.ReactElement; // the first picture, rendered on the server
  rooms: readonly string[];
  films: readonly string[];
  children: React.ReactNode;
}

export function NightStage({ picture, rooms, films, children }: NightStageProps): React.ReactElement {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const seaCanvas = useRef<HTMLCanvasElement>(null);
  const flightCanvas = useRef<HTMLCanvasElement>(null);
  const roomLayer = useRef<HTMLDivElement>(null);
  const ground = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const rope = useRef<SVGPathElement>(null);
  const basketLink = useRef<HTMLAnchorElement>(null);
  const mirror = useRef<HTMLImageElement>(null);
  const stops = useRef<Stop[]>([]);
  const [steps, setSteps] = useState(START);
  const [near, setNear] = useState(false); // time to fetch the rooms
  const [words, setWords] = useState<Box[]>([]);
  const [turn, setTurn] = useState(0); // +1 when the window changes between landscape and portrait

  const go = useCallback((scene: SceneName, step: number) => {
    const s = stops.current.find((q) => q.name === scene);
    if (!s) return;
    const y = s.top + ((step + 0.5) / s.steps) * (s.end - s.top);
    window.scrollTo({ top: y, behavior: window.matchMedia(STILL).matches ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    const box = stage.current;
    const page = root.current;
    const sc = seaCanvas.current;
    const fc = flightCanvas.current;
    const first = box?.querySelector<HTMLImageElement>("picture img");
    const pen = fc?.getContext("2d", { alpha: false });
    if (!box || !page || !sc || !fc || !pen || !first) return;

    const still = window.matchMedia(STILL).matches;
    const land = window.matchMedia(LAND);
    const roomy = window.matchMedia(ROOM);
    const shape: Shape = land.matches ? "wide" : "tall";
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData ?? false;
    const basket = new Basket({ rope: rope.current, basket: basketLink.current, mirror: mirror.current }, still);
    const stores: Partial<Record<"enter" | "dawn" | "morning", FrameStore>> = {};
    const hours: Partial<Record<Place, Hour | "loading">> = {};
    let sea: Outdoors | null = null;
    let flat: CanvasRenderingContext2D | null = null; // no WebGL: the pictures without waves and film
    let raf = 0;
    let dead = false;
    let last = performance.now();
    const start = last;
    let y = window.scrollY; // the scroll position on screen, follows the real one softly
    let lastY = y;
    let px = 0;
    let daylight = -1;
    let sent = false;
    let lamp = 0;
    let chain = false;
    const now: Record<SceneName, number> = { ...START };

    const reel = new Reel(films, !still && !saver, () => wake());
    // A landscape tablet keeps still pictures; everybody else flies.
    const flies = (): boolean => !still && !saver && (roomy.matches || !land.matches);

    function moment(at: number): Moment {
      let before: Place = "dusk";
      let from = 0;
      for (const s of stops.current) {
        const place = PLACE_OF[s.name];
        if (at < s.top) return { from: before, to: place, flight: FLIGHT_TO[s.name], p: clamp((at - from) / Math.max(1, s.top - from)), scene: null };
        if (at <= s.end || s.name === "letter") return { from: place, to: place, flight: null, p: 0, scene: s.name };
        before = place;
        from = s.end;
      }
      return { from: before, to: before, flight: null, p: 0, scene: null };
    }

    // ---- pictures -------------------------------------------------------

    /** Decoded away from the page's own thread, so that scrolling goes on meanwhile. */
    async function load(src: string): Promise<Still> {
      if (typeof createImageBitmap === "function") {
        const res = await fetch(src);
        if (!res.ok) throw new Error(src);
        return createImageBitmap(await res.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
      }
      const img = new Image();
      img.src = src;
      await img.decode();
      return img;
    }

    function fetchPicture(name: string): Promise<Still> {
      const need = shape === "wide" ? sc!.width : (sc!.height * RATIO.tall);
      const size = shape === "wide" ? (need > 2050 ? 2880 : 1920) : need > 800 ? 1080 : 750;
      return load(name.startsWith("maske") ? `/giris/${name}-${FILE[shape]}.png` : `/giris/${name}-${FILE[shape]}-${size}.webp`);
    }

    /** Fetches what a place needs; draws nothing until all of it is there. */
    function prepare(place: Place): void {
      if (place === "room" || hours[place] || !(sea || flat)) return;
      hours[place] = "loading";
      const w = WALLS[shape];
      const { sea: water, side } = HORIZON[shape];
      const ratio = RATIO[shape];
      const make = async (): Promise<Hour> => {
        switch (place) {
          case "night": {
            const [off, on, mask] = await Promise.all([fetchPicture("film"), fetchPicture("film-perde"), fetchPicture("maske")]);
            return { off, on, mask, ratio, horizon: water, light: "film", wall: w.front, mirror: w.frontMirror };
          }
          case "dawn": {
            const [off, on, mask] = await Promise.all([fetchPicture("safak-golge"), fetchPicture("safak"), fetchPicture("maske-safak")]);
            return { off, on, mask, ratio, horizon: side, light: "sun", wall: w.side, mirror: w.sideMirror };
          }
          case "morning": {
            const [off, on, mask] = await Promise.all([fetchPicture("sabah-kapali"), fetchPicture("sabah"), fetchPicture("maske")]);
            return { off, on, mask, ratio, horizon: water, light: "lamp" };
          }
          default: {
            const [off, mask] = await Promise.all([load(first!.currentSrc || first!.src), fetchPicture("maske")]);
            return { off, mask, ratio, horizon: water, light: "none" };
          }
        }
      };
      /** One picture per frame goes to the graphics card; the copy in memory is not needed after that. */
      const hand = async (made: Hour): Promise<Hour> => {
        for (const p of [made.off, made.on, made.mask]) {
          if (!p || !sea) continue;
          await new Promise((next) => requestAnimationFrame(next));
          if (dead || !sea) break;
          sea.warm(p);
          if ("close" in p) p.close();
        }
        return made;
      };
      make().then(hand).then(
        (made) => {
          if (dead) return;
          hours[place] = made;
          if (place === "dusk") sc!.style.opacity = "1";
          wake();
        },
        () => {
          delete hours[place]; // offline for a moment: the next visit tries again
        },
      );
    }

    function frames(flight: "enter" | "dawn" | "morning"): Promise<void> {
      if (!flies() || stores[flight] || dead) return Promise.resolve();
      const folder = { enter: "ucus", dawn: "fecir", morning: "kusluk" }[flight];
      const store = new FrameStore(
        frameCount(shape, flight),
        (i) => `/giris/${folder}-${FILE[shape]}/${String(i).padStart(3, "0")}.webp`,
        wake,
      );
      stores[flight] = store;
      return store.load();
    }

    /** Once the visitor moves, the rest of the night is fetched in its order. */
    async function restOfNight(): Promise<void> {
      if (chain) return;
      chain = true;
      setNear(true);
      if (saver) return;
      prepare("night");
      await frames("dawn");
      prepare("dawn");
      await frames("morning");
      prepare("morning");
    }

    // ---- drawing --------------------------------------------------------

    function cropAt(m: Moment, w: number, h: number): Crop {
      const aim = smooth(0.1, 0.9, m.p);
      const f = FOCUS[shape];
      const c = cover(RATIO[shape], w, h, [mix(f[m.from][0], f[m.to][0], aim), mix(f[m.from][1], f[m.to][1], aim)]);
      // a small push towards the building while the films run
      const push = 0.07 * (m.from === "night" ? 1 - smooth(0, 0.3, m.p) : m.to === "night" ? smooth(0.8, 1, m.p) : 0);
      if (push === 0 || shape === "tall") return c;
      return { x: c.x + c.w * push * 0.86, y: c.y + c.h * push * 0.42, w: c.w * (1 - push), h: c.h * (1 - push) };
    }

    function drawBasket(m: Moment, crop: Crop, w: number, h: number): void {
      let point: readonly number[] | null = null;
      if (m.flight === "enter") point = pulleyAt(shape, "enter", m.p * (frameCount(shape, "enter") - 1));
      else if (m.flight === "leave") point = pulleyAt(shape, "enter", (1 - m.p) * (frameCount(shape, "enter") - 1));
      else if (m.flight === "dawn") point = m.p < 0.3 ? pulleyAt(shape, "dawn", m.p * (frameCount(shape, "dawn") - 1)) : null;
      else if (m.flight === "morning") point = m.p > 0.7 ? pulleyAt(shape, "morning", m.p * (frameCount(shape, "morning") - 1)) : null;
      else if (m.from !== "room" && m.from !== "dawn") point = pulleyAt(shape, "enter", 0);
      if (m.flight && !flying(m)) {
        const at = m.p < 0.5 ? m.from : m.to;
        point = at === "room" || at === "dawn" ? null : pulleyAt(shape, "enter", 0);
      }
      let place: BasketPlace | null = null;
      if (point) {
        const x = ((point[0] - crop.x) / crop.w) * w;
        const width = Math.max(66, (point[3] / crop.w) * w * 1.12);
        if (x < w + width * 2) {
          place = { x, y: ((point[1] - crop.y) / crop.h) * h, water: ((point[2] - crop.y) / crop.h) * h, width };
        }
      }
      basket.draw(place);
      const bright = mix(DAYLIGHT[m.from], DAYLIGHT[m.to], m.p);
      if (Math.abs(bright - daylight) > 0.01) {
        daylight = bright;
        basketLink.current?.style.setProperty("filter", `brightness(${bright.toFixed(2)}) saturate(${(0.7 + bright * 0.2).toFixed(2)})`);
        mirror.current?.style.setProperty("filter", `brightness(${(bright * 0.8).toFixed(2)}) blur(1.5px)`);
        rope.current?.setAttribute("stroke-opacity", (0.25 + bright * 0.75).toFixed(2));
      }
    }

    function bitmapFor(m: Moment): ImageBitmap | null {
      if (!m.flight || !flies()) return null;
      const name = m.flight === "leave" ? "enter" : m.flight;
      const p = m.flight === "leave" ? 1 - m.p : m.p;
      // The way out ends in the dark: the frames of the way in are tinted below.
      return stores[name]?.nearest(Math.round(p * (frameCount(shape, name) - 1))) ?? null;
    }
    const flying = (m: Moment): boolean => bitmapFor(m) !== null;

    function render(t: number): void {
      const { clientWidth: w, clientHeight: h } = box!;
      let m = moment(y);
      // Arrived before the picture of this hour: wait on the last frame of the way here.
      const late = !m.flight && m.scene && m.from !== "room" && typeof hours[m.from] !== "object";
      if (late) {
        prepare(m.from);
        m = { ...m, flight: FLIGHT_TO[m.scene!], from: m.from === "night" ? "room" : m.from === "dawn" ? "night" : "dawn", p: 1 };
      }
      const crop = cropAt(m, w, h);
      const bitmap = m.p > 0 ? bitmapFor(m) : null;
      const cut = m.flight !== null && m.p > 0 && !bitmap; // no frames: the picture changes behind a dark moment

      // 1. the frames of the flight
      let covers = 0;
      if (bitmap) {
        const { p } = m;
        covers =
          m.flight === "enter" ? smooth(0, 0.012, p)
          : typeof hours[m.to] !== "object" ? smooth(0, 0.04, p)
          : m.flight === "leave" ? 1 - smooth(0.86, 1, p)
          : smooth(0, 0.04, p) * (1 - smooth(0.96, 1, p));
        pen!.globalCompositeOperation = "source-over";
        pen!.drawImage(bitmap, crop.x * bitmap.width, crop.y * bitmap.height, crop.w * bitmap.width, crop.h * bitmap.height, 0, 0, fc!.width, fc!.height);
        if (m.flight === "leave") {
          // the same way back, but the sun is gone and the lamps go out
          const k = 0.35 + 0.65 * smooth(0, 0.6, p);
          pen!.globalCompositeOperation = "multiply";
          pen!.fillStyle = `rgb(${mix(255, 46, k)} ${mix(255, 62, k)} ${mix(255, 104, k)})`;
          pen!.fillRect(0, 0, fc!.width, fc!.height);
        }
      }
      fc!.style.opacity = String(covers);

      // 2. the view from the sea
      const at = m.p < 0.5 ? m.from : m.to;
      if (covers < 1 && at !== "room") {
        prepare(at);
        const hour = hours[at];
        if (flat && hour && hour !== "loading") {
          const img = at === "dawn" || (at === "morning" && lamp > 0.5) ? (hour.on ?? hour.off) : hour.off;
          const [iw, ih] = [img.width, img.height];
          flat.drawImage(img, crop.x * iw, crop.y * ih, crop.w * iw, crop.h * ih, 0, 0, sc!.width, sc!.height);
        }
        if (sea && hour && hour !== "loading") {
          let amount = 0;
          let edge = 1.2;
          if (at === "night") amount = reel.light * (m.flight === "leave" ? smooth(0.88, 1, m.p) : m.flight === "dawn" ? 1 - smooth(0, 0.05, m.p) : 1);
          if (at === "morning") amount = lamp;
          if (at === "dawn") edge = m.flight === "dawn" ? 1.2 : m.flight === "morning" ? -0.2 : sunEdge(y);
          sea.draw(hour, crop, still ? 0 : (t - start) / 1000, amount, edge);
        }
      }
      if (veil.current) {
        veil.current.style.opacity = String(late && !bitmap ? 1 : cut ? 1 - smooth(0.12, 0.6, Math.abs(2 * m.p - 1)) : 0);
      }

      // 3. the studio
      const inside =
        m.from === "room" && !m.flight ? 1
        : m.flight === "enter" ? (cut ? Number(m.p > 0.5) : smooth(0.982, 1, m.p))
        : m.flight === "leave" ? (cut ? Number(m.p < 0.5) : 1 - smooth(0, 0.05, m.p))
        : 0;
      if (roomLayer.current) {
        // On the way in it is already there, too faint to see: the browser gets the big picture ready before it shows.
        const soon = !inside && (m.flight === "enter" || (m.flight === "leave" && m.p < 0.6));
        roomLayer.current.style.opacity = String(inside || (soon ? 0.002 : 0));
        roomLayer.current.style.visibility = inside || soon ? "visible" : "hidden";
        document.documentElement.style.setProperty("--inside", inside.toFixed(2)); // the menu takes the colour of the desk
      }

      drawBasket(m, crop, w, h);
      const top = m.flight === "enter" ? m.p : m.from === "dusk" ? 0 : 1;
      if (ground.current) ground.current.style.opacity = String(1 - smooth(0.02, 0.3, top));
      page!.style.setProperty("--copy", String(1 - smooth(0.1, 0.27, top)));
    }

    /** The light sinks along the wall, one word after the other. */
    function sunEdge(at: number): number {
      const s = stops.current.find((q) => q.name === "services");
      if (!s) return 1.2;
      const p = clamp((at - s.top) / Math.max(1, s.end - s.top));
      const n = LINE_HEIGHTS.length;
      const gap = LINE_HEIGHTS[0] - LINE_HEIGHTS[1];
      // Rests right below the word the text is about. The light moves on first, the text follows it.
      const i = Math.min(n - 1, Math.floor(p * n));
      const rest = (k: number): number => LINE_HEIGHTS[0] - gap * (Math.min(k, n - 1) + 0.52);
      const along = mix(rest(i), rest(i + 1), smooth(0.7, 1, p * n - i));
      return mix(mix(1.12, along, smooth(0, 0.06, p)), -0.12, smooth(0.9, 1, p));
    }

    // ---- where everything is ----------------------------------------------

    function measure(): void {
      const h = box!.clientHeight;
      stops.current = [...page!.querySelectorAll<HTMLElement>("[data-scene]")].map((el) => {
        const r = el.getBoundingClientRect();
        const top = Math.round(r.top + window.scrollY);
        return { name: el.dataset.scene as SceneName, el, steps: Number(el.dataset.steps ?? 1), top, end: Math.max(top, top + r.height - h) };
      });
    }

    function resize(): void {
      const { clientWidth: w, clientHeight: h } = box!;
      const d = window.devicePixelRatio || 1;
      sc!.width = Math.round(w * Math.min(d, 1.75));
      sc!.height = Math.round(h * Math.min(d, 1.75));
      const s = Math.min(d, 1600 / w, 1600 / h);
      fc!.width = Math.round(w * s);
      fc!.height = Math.round(h * s);
      measure();
      const c = cropAt({ from: "dawn", to: "dawn", flight: null, p: 0, scene: null }, w, h);
      setWords(
        LINES[shape].map((corners) => {
          const xs = corners.map((q) => ((q[0] - c.x) / c.w) * w);
          const ys = corners.map((q) => ((q[1] - c.y) / c.h) * h);
          const left = Math.min(...xs);
          const top = Math.min(...ys);
          return { left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
        }),
      );
      y = window.scrollY;
      follow();
      render(performance.now());
    }

    /** Tells the scenes which of their steps is on, and fades texts that are not pinned. */
    function follow(): void {
      const real = window.scrollY;
      const h = box!.clientHeight;
      let changed = false;
      for (const s of stops.current) {
        const step = clamp(Math.floor(((real - s.top) / Math.max(1, s.end - s.top)) * s.steps), 0, s.steps - 1);
        if (now[s.name] !== step) {
          now[s.name] = step;
          changed = true;
        }
        const panel = s.el.querySelector<HTMLElement>("[data-panel]");
        if (!panel) continue;
        const away = real < s.top ? (s.top - real) / h : s.name === "letter" ? 0 : Math.max(0, real - s.end) / h;
        const seen = 1 - smooth(0.12, 0.5, away);
        panel.style.opacity = String(seen);
        panel.style.visibility = seen ? "visible" : "hidden";
      }
      if (changed) setSteps({ ...now });
      if (real > h * 0.06) void restOfNight();
      const m = moment(real);
      prepare(m.to);
      if (m.from === "night" || (m.to === "night" && m.p > 0.3)) {
        reel.prepare(now.films);
        reel.show(now.films);
      }
    }

    function tick(t: number): void {
      raf = 0;
      if (dead) return;
      const past = (t - last) / 1000;
      const dt = Math.min(0.033, past);
      last = t;
      const real = window.scrollY;
      const moved = real - lastY;
      lastY = real;
      const before = y;
      y = still || Math.abs(real - y) < 0.5 ? real : mix(y, real, 1 - Math.exp(-Math.min(0.15, past) * 9));
      if (moved) follow();
      const m = moment(y);
      if (m.flight && flies()) {
        const name = m.flight === "leave" ? "enter" : m.flight;
        const p = m.flight === "leave" ? 1 - m.p : m.p;
        const forward = y >= before === (m.flight !== "leave");
        stores[name]?.want(Math.round(p * (frameCount(shape, name) - 1)), forward ? 1 : -1);
      }
      for (const name of ["enter", "dawn", "morning"] as const) if (!NEAR[m.scene ?? m.to].includes(name)) stores[name]?.rest();
      if (moved) basket.push(moved * 0.0016);
      if (!still) basket.step(dt, t);
      const down = clamp(((t - start) / 1000 - 0.35) / 2.6);
      const rest = still ? 1 : 0.12 + 0.88 * (1 - (1 - down) ** 3);
      if (sent) basket.length = Math.max(0.1, basket.length - dt * 0.42);
      else if (basket.length < rest - 0.02 && down >= 1) basket.length += dt * 0.42;
      else basket.length = rest;
      lamp = clamp(lamp + (sent && basket.length < 0.13 ? dt : -dt * 2));
      if (still) lamp = Number(sent);
      if (sea && (m.from === "night" || m.to === "night")) reel.step(still ? 1 : dt, sea);
      else reel.stop();
      render(t);
      if (!still) raf = requestAnimationFrame(tick);
    }

    function wake(): void {
      if (raf || dead) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }

    const pointer = (e: PointerEvent): void => {
      basket.touch(e, e.clientX - px);
      px = e.clientX;
    };
    const tug = (): void => basket.push(0.9);
    const onSent = (e: Event): void => {
      sent = (e as CustomEvent<boolean>).detail;
      wake();
    };
    // The other shape is another set of pictures: start again as soon as the first one is there.
    const turned = (): void => {
      sc.style.opacity = "0";
      fc.style.opacity = "0";
      first.addEventListener("load", () => setTurn((n) => n + 1), { once: true });
    };
    const roomier = (): void => {
      resize();
      void frames("enter");
      wake();
    };
    const sized = new ResizeObserver(resize);
    let idle = 0;
    const ready = (): void => {
      sea = Outdoors.open(sc);
      if (!sea) flat = sc.getContext("2d");
      resize();
      prepare("dusk");
      wake();
      idle = window.setTimeout(() => void frames("enter"), 300);
    };

    // The graphics card may drop the canvas; the first picture stays below it until it is back.
    const lost = (e: Event): void => {
      e.preventDefault();
      sea = null;
      sc.style.opacity = "0";
    };
    const back = (): void => {
      sea = Outdoors.open(sc);
      for (const place of Object.keys(hours) as Place[]) delete hours[place]; // their pictures went with the old canvas
      prepare("dusk");
      wake();
    };
    sc.addEventListener("webglcontextlost", lost);
    sc.addEventListener("webglcontextrestored", back);
    sized.observe(box);
    sized.observe(page);
    land.addEventListener("change", turned);
    roomy.addEventListener("change", roomier);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", pointer, { passive: true });
    window.addEventListener("vexloft:tug", tug);
    window.addEventListener("vexloft:sent", onSent);
    if (first.complete && first.naturalWidth) ready();
    else first.addEventListener("load", ready, { once: true });

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      sized.disconnect();
      land.removeEventListener("change", turned);
      roomy.removeEventListener("change", roomier);
      sc.removeEventListener("webglcontextlost", lost);
      sc.removeEventListener("webglcontextrestored", back);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", pointer);
      window.removeEventListener("vexloft:tug", tug);
      window.removeEventListener("vexloft:sent", onSent);
      first.removeEventListener("load", ready);
      reel.close();
      sea?.close();
      for (const s of Object.values(stores)) s?.close();
    };
  }, [turn, films]);

  const night = useMemo(() => ({ steps, go, words }), [steps, go, words]);

  return (
    <NightContext.Provider value={night}>
      <div ref={root} className="loft-flight relative bg-night">
        <div ref={stage} className="sticky top-0 h-(--stage) overflow-hidden">
          {picture}
          <canvas ref={seaCanvas} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" />
          <div ref={veil} aria-hidden="true" className="absolute inset-0 bg-deep opacity-0" />
          {/* eslint-disable-next-line @next/next/no-img-element -- the basket's own reflection */}
          <img
            ref={mirror}
            src="/giris/sepet.webp"
            alt=""
            width={336}
            height={479}
            className="pointer-events-none absolute left-0 top-0 h-auto opacity-0"
          />
          <canvas ref={flightCanvas} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0" />
          {/* The first text stands on the near water: this deepens it so that every line reads */}
          <div ref={ground} aria-hidden="true">
            <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-night/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[23rem] upright:[@media(max-height:700px)]:h-[29rem] bg-linear-to-t from-night from-45% via-night/70 via-72% to-transparent land:h-[62%] land:w-[70%] land:from-night/85 land:from-0% land:via-night/45 land:via-50% land:[mask-image:linear-gradient(to_right,black_45%,transparent)]" />
          </div>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
            <path ref={rope} fill="none" stroke="#efe2c6" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <a
            ref={basketLink}
            id="sepet"
            href="#iletisim"
            aria-label="Bize yazın"
            className="absolute left-0 top-0 z-20 block origin-top rounded-b-[40%] opacity-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- one small fixed picture, moved every frame */}
            <img src="/giris/sepet.webp" alt="" width={336} height={479} className="block h-auto w-full" />
          </a>
          <div ref={roomLayer} className="invisible absolute inset-0 z-30 opacity-0">
            <Rooms ids={rooms} active={steps.works} near={near} />
          </div>
        </div>
        <div className="pointer-events-none relative z-40 -mt-(--stage) [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_form]:pointer-events-auto">
          {children}
        </div>
      </div>
    </NightContext.Provider>
  );
}
