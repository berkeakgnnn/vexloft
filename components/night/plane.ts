// Where a flat wall of the building lies in a picture, and the way back:
// from a point of the picture to a point on that wall (0..1 across, 0..1 up).

export type Corner = readonly [number, number];
/** column-major 3x3, ready for uniformMatrix3fv */
export type Matrix = readonly number[];

/** Corners in the order bottom left, bottom right, top right, top left. */
export function toWall(corners: readonly Corner[]): Matrix {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const h = (dx1 * sy - sx * dy1) / det;
  // wall -> picture, rows
  const [a, b, c] = [x1 - x0 + g * x1, x3 - x0 + h * x3, x0];
  const [d, e, f] = [y1 - y0 + g * y1, y3 - y0 + h * y3, y0];
  // its adjugate is the inverse up to a factor, which a projection ignores
  const rows = [
    [e - f * h, c * h - b, b * f - c * e],
    [f * g - d, a - c * g, c * d - a * f],
    [d * h - e * g, b * g - a * h, a * e - b * d],
  ];
  return [0, 1, 2].flatMap((col) => rows.map((row) => row[col]));
}
