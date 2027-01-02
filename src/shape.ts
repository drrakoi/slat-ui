import { rustField } from "./core"

/** x, y, w, h in pixels. `r` is the corner, `k` how far a shape reaches out to join its neighbours. */
export type Blob = { x: number; y: number; w: number; h: number; r: number; k: number }
let own: Float32Array, B: Float32Array, H: Float32Array

let SOFT = 0.42 // the corner, from 0 (a circle) to 1 (a fourth-power curve)
/** Match drawn outlines to the corners CSS draws. Components read `--sl-soft` and call this for you. */
export function setSoftness(v: number) {
  if (v === SOFT || !(v >= 0 && v <= 1)) return
  SOFT = v
  ARC = arc()
}
export const syncSoftness = (el: Element) =>
  setSoftness(parseFloat(getComputedStyle(el).getPropertyValue("--sl-soft") || "0.42"))

/** Distance from a point to one box with soft, continuous corners. */
function edge(x: number, y: number, a: Float32Array, p: number) {
  const r = a[p + 4]!,
    qx = Math.abs(x - a[p]!) - a[p + 2]! + r,
    qy = Math.abs(y - a[p + 1]!) - a[p + 3]! + r
  if (qx <= 0 || qy <= 0) return Math.max(qx, qy) - r
  const x2 = qx * qx,
    y2 = qy * qy
  return Math.sqrt(Math.sqrt(x2 * x2 + y2 * y2)) * SOFT + Math.sqrt(x2 + y2) * (1 - SOFT) - r
}
/** Same maths as `field` in rust/engine.rs. */
function jsField(n: number, hulls: number, w: number, h: number, g: number, ox: number, oy: number) {
  own ??= new Float32Array(65536)
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const x = ox + i * g,
        y = oy + j * g
      let d = 1e6,
        room = 1e6
      for (let p = 0; p < n * 6; p += 6) {
        const e = edge(x, y, B, p),
          k = B[p + 5]!,
          m = Math.max(k - Math.abs(d - e), 0)
        d = Math.min(d, e) - (m * m) / k / 4
      }
      // a joint never swells past the outline its two shapes share, so straight sides stay straight
      for (let p = 0; p < hulls * 6; p += 6) room = Math.min(room, edge(x, y, H, p))
      own[j * w + i] = Math.max(d, room)
    }
  return own
}
/** Neighbours that line up exactly are already one shape, so treat them as one box: first along rows, then down columns. */
function settle(blobs: Blob[], rows: boolean): Blob[] {
  const near = (a: number, b: number) => Math.abs(a - b) < 0.6
  const pass = (list: Blob[], p: "x" | "y", s: "w" | "h", q: "x" | "y", t: "w" | "h") => {
    const out: Blob[] = []
    for (const b of [...list].sort((m, n) => (near(m[q], n[q]) ? m[p] - n[p] : m[q] - n[q]))) {
      const a = out.find(
        (o) =>
          near(o[q], b[q]) &&
          near(o[t], b[t]) &&
          b[p] - o[p] - o[s] < Math.min(o.k, b.k) / 3.2 &&
          b[p] >= o[p],
      )
      if (a) a[s] = Math.max(b[p] + b[s], a[p] + a[s]) - a[p]
      else out.push({ ...b })
    }
    return out
  }
  const flat = pass(blobs, "x", "w", "y", "h")
  return rows ? flat : pass(flat, "y", "h", "x", "w")
}
// Where the outline enters and leaves a cell, by which corners are inside (1 top left, 2 top right, 4 bottom right, 8 bottom left).
// Sides: 0 top, 1 right, 2 bottom, 3 left. The inside is always on the same hand, so segments link up into closed loops.
const PASS: number[][] = [
  [],
  [3, 0],
  [0, 1],
  [3, 1],
  [1, 2],
  [3, 0, 1, 2],
  [0, 2],
  [3, 2],
  [2, 3],
  [2, 0],
  [0, 1, 2, 3],
  [2, 1],
  [1, 3],
  [1, 0],
  [0, 3],
  [],
]

/** One box, drawn exactly. */
const arc = () =>
  Array.from({ length: 9 }, (_, i) => {
    const a = (i / 8) * (Math.PI / 2),
      c = Math.cos(a),
      s = Math.sin(a),
      p = 1 / ((c ** 4 + s ** 4) ** 0.25 * SOFT + 1 - SOFT)
    return [c * p, s * p] as const
  })
let ARC = arc()
function solo(b: Blob): string {
  const r = Math.min(b.r, b.w / 2, b.h / 2),
    f = (v: number) => v.toFixed(2),
    right = b.x + b.w,
    bottom = b.y + b.h
  if (SOFT === 0) {
    const a = `A${f(r)} ${f(r)} 0 0 1 `
    return (
      `M${f(b.x + r)} ${f(b.y)}H${f(right - r)}${a}${f(right)} ${f(b.y + r)}V${f(bottom - r)}${a}${f(right - r)} ${f(bottom)}` +
      `H${f(b.x + r)}${a}${f(b.x)} ${f(bottom - r)}V${f(b.y + r)}${a}${f(b.x + r)} ${f(b.y)}Z`
    )
  }
  const pts: [number, number][] = []
  const corner = (cx: number, cy: number, turn: (c: number, s: number) => [number, number]) => {
    for (const [c, s] of ARC) {
      const [x, y] = turn(c, s)
      pts.push([cx + x * r, cy + y * r])
    }
  }
  corner(b.x + b.w - r, b.y + b.h - r, (c, s) => [c, s])
  corner(b.x + r, b.y + b.h - r, (c, s) => [-s, c])
  corner(b.x + r, b.y + r, (c, s) => [-c, -s])
  corner(b.x + b.w - r, b.y + r, (c, s) => [s, -c])
  // a smooth curve through the points of each corner, straight lines between corners
  let d = `M${f(pts[0]![0])} ${f(pts[0]![1])}`
  for (let k = 0; k < 4; k++) {
    if (k) d += `L${f(pts[k * 9]![0])} ${f(pts[k * 9]![1])}`
    for (let i = 0; i < 8; i++) {
      const o = k * 9 + i,
        a = pts[i ? o - 1 : o]!,
        p = pts[o]!,
        q = pts[o + 1]!,
        z = pts[i < 7 ? o + 2 : o + 1]!
      d += `C${f(p[0] + (q[0] - a[0]) / 6)} ${f(p[1] + (q[1] - a[1]) / 6)} ${f(q[0] - (z[0] - p[0]) / 6)} ${f(q[1] - (z[1] - p[1]) / 6)} ${f(q[0])} ${f(q[1])}`
    }
  }
  return d + "Z"
}
/** One SVG path around all the blobs, joined where they are close enough. With `rows`, only neighbours in the same row join. */
export function outline(all: Blob[], rows = false): string {
  if (all.length === 1) return solo(all[0]!)
  const blobs = settle(all, rows)
  const n = Math.min(blobs.length, 256)
  if (!n) return ""
  const meet = (a: Blob, b: Blob) =>
    (!rows || Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0) &&
    Math.max(a.x - b.x - b.w, b.x - a.x - a.w, a.y - b.y - b.h, b.y - a.y - a.h) < Math.min(a.k, b.k) / 2
  if (!blobs.some((a, i) => blobs.some((b, j) => j < i && meet(a, b))))
    return blobs.slice(0, n).map(solo).join("")
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity
  for (let i = 0; i < n; i++) {
    const b = blobs[i]!
    x0 = Math.min(x0, b.x)
    y0 = Math.min(y0, b.y)
    x1 = Math.max(x1, b.x + b.w)
    y1 = Math.max(y1, b.y + b.h)
  }
  const pad = 14,
    W0 = x1 - x0 + pad * 2,
    H0 = y1 - y0 + pad * 2
  const g = Math.max(1.5, Math.sqrt((W0 * H0) / 30000)),
    w = Math.ceil(W0 / g) + 1,
    h = Math.ceil(H0 / g) + 1,
    ox = x0 - pad,
    oy = y0 - pad
  if (w * h > 65536) return ""
  const box = rustField?.boxes ?? (B ??= new Float32Array(256 * 6))
  for (let i = 0; i < n; i++) {
    const b = blobs[i]!,
      p = i * 6,
      hw = b.w / 2,
      hh = b.h / 2
    box[p] = b.x + hw
    box[p + 1] = b.y + hh
    box[p + 2] = hw
    box[p + 3] = hh
    box[p + 4] = Math.min(b.r, hw, hh)
    box[p + 5] = Math.max(b.k, 0.01)
  }
  const hull = rustField?.hulls ?? (H ??= new Float32Array(6144))
  let m = 0
  const room = (a: Blob, b: Blob) => {
    if (m >= 1024) return
    const l = Math.min(a.x, b.x),
      t = Math.min(a.y, b.y),
      hw = (Math.max(a.x + a.w, b.x + b.w) - l) / 2,
      hh = (Math.max(a.y + a.h, b.y + b.h) - t) / 2
    hull.set(
      [
        l + hw,
        t + hh,
        hw,
        hh,
        Math.min(Math.max(a.r, b.r), Math.max(Math.min(a.w, a.h), Math.min(b.w, b.h)) / 2),
        0,
      ],
      m++ * 6,
    )
  }
  for (let i = 0; i < n; i++) {
    const a = blobs[i]!
    room(a, a)
    for (let j = 0; j < i; j++) {
      const b = blobs[j]!
      if (meet(a, b)) room(a, b)
    }
  }
  let F: Float32Array
  if (rustField) {
    rustField.soften(SOFT)
    rustField.run(n, m, w, h, g, ox, oy)
    F = rustField.cells
  } else F = jsField(n, m, w, h, g, ox, oy)
  // an edge is named by its left or top sample: even = runs across, odd = runs down
  const next = new Map<number, number>()
  for (let j = 0; j < h - 1; j++)
    for (let i = 0; i < w - 1; i++) {
      const a = j * w + i,
        c =
          (F[a]! < 0 ? 1 : 0) |
          (F[a + 1]! < 0 ? 2 : 0) |
          (F[a + w + 1]! < 0 ? 4 : 0) |
          (F[a + w]! < 0 ? 8 : 0)
      if (c === 0 || c === 15) continue
      const side = [a * 2, (a + 1) * 2 + 1, (a + w) * 2, a * 2 + 1],
        s = PASS[c]!
      for (let q = 0; q < s.length; q += 2) next.set(side[s[q]!]!, side[s[q + 1]!]!)
    }
  const at = (e: number): [number, number] => {
    const a = e >> 1,
      i = a % w,
      j = (a - i) / w,
      v = F[a]!,
      u = F[e & 1 ? a + w : a + 1]!,
      t = v / (v - u)
    return e & 1 ? [ox + i * g, oy + (j + t) * g] : [ox + (i + t) * g, oy + j * g]
  }
  let out = ""
  for (const first of next.keys()) {
    if (!next.has(first)) continue
    const raw: [number, number][] = []
    for (let e: number | undefined = first; e !== undefined && next.has(e);) {
      raw.push(at(e))
      const to: number = next.get(e)!
      next.delete(e)
      e = to
    }
    // drop points on straight runs, then round through the midpoints
    const pts = raw.filter((p, i) => {
      const a = raw[(i || raw.length) - 1]!,
        b = raw[(i + 1) % raw.length]!
      return Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) > 0.02
    })
    if (pts.length < 3) continue
    const f = (v: number) => v.toFixed(1),
      mid = (i: number) => {
        const a = pts[i]!,
          b = pts[(i + 1) % pts.length]!
        return `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`
      }
    out += `M${mid(pts.length - 1)}` + pts.map((p, i) => `Q${f(p[0])} ${f(p[1])} ${mid(i)}`).join("") + "Z"
  }
  return out
}
