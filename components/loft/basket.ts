// The basket on its rope: a pendulum that the scroll, the wind and a passing
// hand can push. It draws itself with transforms only.

const RATIO = 1438 / 1008; // height / width of the basket picture
const HANDLE = 0.075; // the drawn rope ends this far below the top of the picture

export interface BasketParts {
  rope: SVGPathElement | null;
  basket: HTMLElement | null;
  mirror: HTMLElement | null;
}

export interface BasketPlace {
  x: number; // pulley, in pixels of the scene
  y: number;
  water: number; // height of the water under it
  width: number;
}

export class Basket {
  private angle: number;
  private speed = 0;
  /** 0 = pulled up to the beam, 1 = down at the water */
  length: number;

  constructor(
    private readonly parts: BasketParts,
    private readonly still: boolean,
  ) {
    this.angle = still ? 0 : 0.3;
    this.length = still ? 1 : 0.12;
  }

  push(amount: number): void {
    if (this.still) return;
    this.speed += Math.max(-0.9, Math.min(0.9, amount));
  }

  step(dt: number, now: number): void {
    const wind = Math.sin(now * 0.0007) * 0.05 + Math.sin(now * 0.0019) * 0.03;
    this.speed += (-5.2 * Math.sin(this.angle) - 0.55 * this.speed + wind) * dt;
    this.angle = Math.max(-0.7, Math.min(0.7, this.angle + this.speed * dt));
  }

  /** A pointer passing close to the basket pushes it along. */
  touch(e: PointerEvent, dx: number): void {
    const r = this.parts.basket?.getBoundingClientRect();
    if (!r?.width) return;
    const away = Math.hypot(
      e.clientX - (r.left + r.width / 2),
      e.clientY - (r.top + r.height / 2),
    );
    if (away < r.width * 1.1) {
      this.push(Math.max(-0.12, Math.min(0.12, dx * 0.006)));
    }
  }

  draw(place: BasketPlace | null): void {
    const { rope, basket, mirror } = this.parts;
    const shown = place ? "1" : "0";
    if (rope) rope.style.opacity = shown;
    if (basket) {
      basket.style.opacity = shown;
      basket.style.visibility = place ? "visible" : "hidden";
    }
    if (mirror) mirror.style.opacity = place ? "0.34" : "0";
    if (!place) return;

    const { x, y, water, width } = place;
    const full = Math.max(40, water - y - width * RATIO * 1.04);
    const long = full * this.length;
    const bx = x + Math.sin(this.angle) * long;
    const by = y + Math.cos(this.angle) * long;
    const turn = -this.angle * 0.8;
    rope?.setAttribute(
      "d",
      `M${x} ${y}Q${x + Math.sin(this.angle) * long * 0.5 - this.speed * long * 0.05} ${y + long * 0.5} ${bx} ${by + width * HANDLE}`,
    );
    if (basket) {
      basket.style.width = `${width}px`;
      basket.style.transform = `translate(${bx - width / 2}px, ${by}px) rotate(${turn}rad)`;
    }
    if (mirror) {
      const gap = Math.max(0, water - by - width * RATIO);
      mirror.style.width = `${width}px`;
      mirror.style.transform = `translate(${bx - width / 2}px, ${water + gap}px) scaleY(-1) rotate(${turn}rad)`;
    }
  }
}
