/** The part of a picture that object-fit: cover shows, as fractions of it. */
export interface Crop {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type Focus = readonly [number, number];

export function cover(
  ratio: number, // width / height of the picture
  w: number,
  h: number,
  focus: Focus,
): Crop {
  const box = w / h;
  const cw = box > ratio ? 1 : box / ratio;
  const ch = box > ratio ? ratio / box : 1;
  return { x: (1 - cw) * focus[0], y: (1 - ch) * focus[1], w: cw, h: ch };
}
