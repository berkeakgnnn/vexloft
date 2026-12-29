import type { Focus } from "@/components/loft/crop";
import enter from "@/components/loft/flight-path.json";
import night from "./night-path.json";
import { toWall, type Corner, type Matrix } from "./plane";

// One place, one night. scripts/cephe/gece.py draws the pictures, paketle.py
// writes the files, flight-path.json (into the studio) and night-path.json.

export type Shape = "wide" | "tall";
/** Where the page rests. Between two of them the camera flies. */
export type Place = "dusk" | "room" | "night" | "dawn" | "morning";
export type SceneName = "works" | "films" | "services" | "letter";
export type Flight = "enter" | "leave" | "dawn" | "morning";

type Pulley = number[] | null;

export const FILE: Record<Shape, "genis" | "dik"> = { wide: "genis", tall: "dik" };
export const RATIO: Record<Shape, number> = { wide: 2880 / 1620, tall: 1290 / 2796 };

/** Which part of the picture stays visible when the window has another shape. */
export const FOCUS: Record<Shape, Record<Place, Focus>> = {
  wide: { dusk: [0.88, 0.5], room: [1, 0.5], night: [0.88, 0.5], dawn: [0.6, 0.5], morning: [0.88, 0.5] },
  tall: { dusk: [0.5, 0.44], room: [0.5, 0.36], night: [0.5, 0.44], dawn: [0.55, 0.3], morning: [0.5, 0.44] },
};

export const HORIZON: Record<Shape, { sea: number; side: number }> = {
  wide: { sea: 0.5545, side: night.wide.horizon },
  tall: { sea: 0.4625, side: night.tall.horizon },
};

export const WALLS: Record<Shape, { front: Matrix; frontMirror: Matrix; side: Matrix; sideMirror: Matrix }> = {
  wide: walls(night.wide),
  tall: walls(night.tall),
};

/** The four words on the side wall, each as four corners in the picture. */
export const LINES: Record<Shape, Corner[][]> = {
  wide: night.wide.lines as unknown as Corner[][],
  tall: night.tall.lines as unknown as Corner[][],
};
/** Height of each word on that wall (0..1), for the edge of the sunlight. */
export const LINE_HEIGHTS = [5.18, 4.04, 2.9, 1.76].map((y) => y / 6.32);

const PULLEYS: Record<Shape, Record<"enter" | "dawn" | "morning", Pulley[]>> = {
  wide: { enter: enter.wide as Pulley[], dawn: night.wide.dawn as Pulley[], morning: night.wide.morning as Pulley[] },
  tall: { enter: enter.tall as Pulley[], dawn: night.tall.dawn as Pulley[], morning: night.tall.morning as Pulley[] },
};

export function frameCount(shape: Shape, flight: "enter" | "dawn" | "morning"): number {
  return PULLEYS[shape][flight].length;
}

/** Pulley, water point and width of one metre, between two frames. */
export function pulleyAt(shape: Shape, flight: "enter" | "dawn" | "morning", frame: number): readonly number[] | null {
  const list = PULLEYS[shape][flight];
  const i = Math.max(0, Math.min(list.length - 1, Math.floor(frame)));
  const a = list[i];
  const b = list[Math.min(list.length - 1, i + 1)];
  if (!a || !b) return null;
  return a.map((v, k) => v + (b[k] - v) * (frame - i));
}

function walls(q: { front: number[][]; frontMirror: number[][]; side: number[][]; sideMirror: number[][] }) {
  const of = (c: number[][]): Matrix => toWall(c as unknown as Corner[]);
  return { front: of(q.front), frontMirror: of(q.frontMirror), side: of(q.side), sideMirror: of(q.sideMirror) };
}
