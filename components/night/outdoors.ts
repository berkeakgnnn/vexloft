import type { Crop } from "@/components/loft/crop";
import type { Matrix } from "./plane";

// The view from the sea at four hours. Each hour is one or two pictures of the
// same place: `off` and `on` (light in the studio, sun on the wall, projector).
// The shader moves the water and decides, pixel by pixel, how much is lit.

const VERTEX = `attribute vec2 p; varying vec2 v; void main() { v = p * .5 + .5; v.y = 1. - v.y; gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `precision highp float;
varying vec2 v; uniform sampler2D off, on, mask, film; uniform vec4 crop; uniform float t, horizon, ratio, amount, edge; uniform int light; uniform mat3 wall, mirror;
float h(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + vec2(1., 1.)), f.x), f.y); }
void main() {
  vec2 u = crop.xy + v * crop.zw, q = u; float d = u.y - horizon, shine = 1.; bool wet = false;
  if (d > .002 && texture2D(mask, u).r > .5) {
    float k = d / (1. - horizon), z = 1. / (k + .06); vec2 p = vec2((u.x - .5) * ratio * z * 2.2, z * 2.6);
    float a = n(p * vec2(1.6, 3.) + vec2(t * .22, t * .55)) - .5, b = n(p * vec2(3.7, 7.) - vec2(t * .31, t * .8)) - .5;
    vec2 w = u + vec2((a * .0075 + b * .0035) * (.25 + k), (a * .010 + b * .005) * k);
    if (texture2D(mask, w).r > .5 && w.y > horizon) { q = w; wet = true; }
    shine = 1. + (a + b) * .10 * smoothstep(0., .25, k);
  }
  vec3 c = texture2D(off, q).rgb;
  if (light > 0) {
    vec3 lit = texture2D(on, q).rgb, how = vec3(amount);
    if (light > 1) {
      vec3 w = (wet ? mirror : wall) * vec3(q, 1.); vec2 at = w.xy / w.z;
      if (light == 2) how = amount * 1.12 * texture2D(film, vec2(clamp(at.x, 0., 1.), 1. - clamp(at.y, 0., 1.))).rgb;
      else if (at.x > -.02 && at.x < 1.02 && at.y > -.05 && at.y < 1.08) how = vec3(mix(.27, 1., smoothstep(edge - .012, edge + .012, at.y + (at.x - .5) * .035)));
    }
    c += (lit - c) * how;
  }
  gl_FragColor = vec4(c * shine, 1.);
}`;

/** A decoded picture; an image element only where createImageBitmap is missing. */
export type Still = ImageBitmap | HTMLImageElement;
export type Picture = HTMLImageElement | HTMLVideoElement;

export interface Hour {
  off: Still;
  on?: Still;
  mask: Still;
  /** width / height of these pictures */
  ratio: number;
  horizon: number;
  /** lamp: everything together, film: projector on the front, sun: an edge that sinks along the wall */
  light: "none" | "lamp" | "film" | "sun";
  wall?: Matrix;
  mirror?: Matrix;
}

const LIGHTS = { none: 0, lamp: 1, film: 2, sun: 3 } as const;

export class Outdoors {
  private readonly gl: WebGLRenderingContext;
  private readonly program: WebGLProgram;
  private readonly textures = new Map<Still, WebGLTexture>();
  private readonly places = new Map<string, WebGLUniformLocation | null>();
  private readonly film: WebGLTexture;
  private hour: Hour | null = null;

  /** Null when WebGL is missing. */
  static open(canvas: HTMLCanvasElement): Outdoors | null {
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    return new Outdoors(gl, program);
  }

  private constructor(gl: WebGLRenderingContext, program: WebGLProgram) {
    this.gl = gl;
    this.program = program;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    ["off", "on", "mask", "film"].forEach((name, unit) => gl.uniform1i(this.at(name), unit));
    this.film = this.make(3);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0]));
  }

  private at(name: string): WebGLUniformLocation | null {
    if (!this.places.has(name)) this.places.set(name, this.gl.getUniformLocation(this.program, name));
    return this.places.get(name) ?? null;
  }

  private make(unit: number): WebGLTexture {
    const { gl } = this;
    const made = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, made);
    for (const [name, value] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ]) {
      gl.texParameteri(gl.TEXTURE_2D, name, value);
    }
    return made;
  }

  /** Hands a picture to the graphics card ahead of time. After this it may be closed. */
  warm(img: Still): void {
    if (!this.textures.has(img)) this.bind(4, img);
  }

  private bind(unit: number, img: Still): void {
    const { gl } = this;
    const old = this.textures.get(img);
    if (old) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, old);
      return;
    }
    this.textures.set(img, this.make(unit));
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); // RGBA is copied as it is, RGB would be converted
  }

  /** What the projector throws on the building right now. */
  project(picture: Picture): void {
    const { gl } = this;
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, this.film);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
  }

  draw(hour: Hour, crop: Crop, seconds: number, amount: number, edge = 0): void {
    const { gl } = this;
    if (hour !== this.hour) {
      this.hour = hour;
      this.bind(0, hour.off);
      this.bind(1, hour.on ?? hour.off);
      this.bind(2, hour.mask);
      gl.uniform1i(this.at("light"), LIGHTS[hour.light]);
      gl.uniform1f(this.at("horizon"), hour.horizon);
      gl.uniform1f(this.at("ratio"), hour.ratio);
      if (hour.wall) gl.uniformMatrix3fv(this.at("wall"), false, hour.wall);
      if (hour.mirror) gl.uniformMatrix3fv(this.at("mirror"), false, hour.mirror);
    }
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.uniform1f(this.at("t"), seconds);
    gl.uniform1f(this.at("amount"), amount);
    gl.uniform1f(this.at("edge"), edge);
    gl.uniform4f(this.at("crop"), crop.x, crop.y, crop.w, crop.h);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  close(): void {
    // The same canvas may start again (window turned), so the context stays.
    for (const x of this.textures.values()) this.gl.deleteTexture(x);
    this.gl.deleteTexture(this.film);
    this.gl.deleteProgram(this.program);
  }
}
