// The camera flight is a set of still pictures. All files stay in memory as
// they were downloaded (about 2 MB); only the few around the current frame are
// kept decoded, so a phone never holds the whole film as raw pixels.

const KEEP = 14;
const AHEAD = [0, 1, 2, -1, 3, 4, -2, 5];

export class FrameStore {
  private readonly files: (Blob | null)[];
  private readonly decoded = new Map<number, ImageBitmap>();
  private readonly busy = new Set<number>();
  private closed = false;

  constructor(
    readonly count: number,
    private readonly url: (index: number) => string,
    private readonly onReady: () => void,
  ) {
    this.files = Array.from({ length: count }, () => null);
  }

  /** Coarse first: with every 16th frame in place the flight already works. */
  async load(): Promise<void> {
    const order: number[] = [this.count - 1];
    for (const step of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < this.count; i += step) {
        if (!order.includes(i)) order.push(i);
      }
    }
    const next = async (): Promise<void> => {
      for (;;) {
        const i = order.shift();
        if (i === undefined || this.closed) return;
        try {
          const res = await fetch(this.url(i));
          if (res.ok) this.files[i] = await res.blob();
        } catch {
          // A missing frame only means its neighbour is shown instead.
        }
        this.onReady();
      }
    };
    await Promise.all(Array.from({ length: 5 }, next));
  }

  /** Decodes the frames around `index`, looking in the scroll direction. */
  want(index: number, direction: 1 | -1): void {
    for (const offset of AHEAD) {
      const i = index + offset * direction;
      const file = this.files[i];
      if (!file || this.decoded.has(i) || this.busy.has(i)) continue;
      this.busy.add(i);
      createImageBitmap(file)
        .then((bitmap) => {
          if (this.closed) return bitmap.close();
          this.decoded.set(i, bitmap);
          this.trim(index);
          this.onReady();
        })
        .catch(() => undefined)
        .finally(() => this.busy.delete(i));
    }
  }

  nearest(index: number): ImageBitmap | null {
    let best: ImageBitmap | null = null;
    let gap = Infinity;
    for (const [i, bitmap] of this.decoded) {
      const d = Math.abs(i - index);
      if (d < gap) [best, gap] = [bitmap, d];
    }
    return best;
  }

  private trim(around: number): void {
    while (this.decoded.size > KEEP) {
      let far = -1;
      for (const i of this.decoded.keys()) {
        if (far < 0 || Math.abs(i - around) > Math.abs(far - around)) far = i;
      }
      this.decoded.get(far)?.close();
      this.decoded.delete(far);
    }
  }

  /** Far from this flight: only the downloaded files stay. */
  rest(): void {
    for (const bitmap of this.decoded.values()) bitmap.close();
    this.decoded.clear();
  }

  close(): void {
    this.closed = true;
    this.rest();
  }
}
