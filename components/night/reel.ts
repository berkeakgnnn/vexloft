import type { Outdoors } from "./outdoors";

// The projector: one silent clip at a time, its first picture until it runs.
// public/films/v-<id>.mp4|jpg are cut to the shape of the building's front.

interface Clip {
  still: HTMLImageElement;
  video: HTMLVideoElement | null;
}

export class Reel {
  private readonly clips = new Map<string, Clip>();
  private now: string | null = null;
  private next: string | null = null;
  /** 0 = lamp of the projector is off, 1 = full light */
  light = 0;
  private fresh = false;

  constructor(
    private readonly ids: readonly string[],
    private readonly plays: boolean,
    private readonly onReady: () => void,
  ) {}

  private clip(id: string): Clip {
    const old = this.clips.get(id);
    if (old) return old;
    const still = new Image();
    still.src = `/films/v-${id}.jpg`;
    still.decode().then(this.onReady, () => undefined);
    let video: HTMLVideoElement | null = null;
    if (this.plays) {
      video = document.createElement("video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      video.src = `/films/v-${id}.mp4`;
    }
    const made = { still, video };
    this.clips.set(id, made);
    return made;
  }

  /** Fetches the clip and its neighbour before they are needed. */
  prepare(index: number): void {
    for (const i of [index, index + 1]) if (this.ids[i]) this.clip(this.ids[i]);
  }

  show(index: number): void {
    const id = this.ids[index];
    if (id === (this.next ?? this.now)) return;
    this.next = id;
    this.clip(id);
  }

  stop(): void {
    for (const c of this.clips.values()) c.video?.pause();
  }

  /** Moves the light on and hands the current picture to the wall. */
  step(dt: number, wall: Outdoors): void {
    if (this.next) {
      this.light = Math.max(0, this.light - dt * 5);
      if (this.light === 0 || !this.now) {
        if (this.now) this.clip(this.now).video?.pause();
        [this.now, this.next, this.fresh] = [this.next, null, true];
        const v = this.clip(this.now).video;
        if (v) {
          v.currentTime = 0;
          void v.play().catch(() => undefined);
        }
      }
    }
    if (!this.now) return;
    const { still, video } = this.clip(this.now);
    if (video?.paused && !document.hidden) void video.play().catch(() => undefined);
    if (video && video.readyState >= 2 && !video.paused) wall.project(video);
    else if (this.fresh && still.complete && still.naturalWidth) {
      wall.project(still);
      this.fresh = false;
    } else if (!still.complete) return;
    if (!this.next) this.light = Math.min(1, this.light + dt * 2.6);
  }

  close(): void {
    for (const c of this.clips.values()) {
      c.video?.pause();
      c.video?.removeAttribute("src");
      c.video?.load();
    }
    this.clips.clear();
  }
}
