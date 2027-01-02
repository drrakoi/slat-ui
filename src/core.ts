"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ")
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
export const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

/** Works controlled (`value`) or uncontrolled (`defaultValue`), like native inputs. */
export function useControlled<T>(value: T | undefined, initial: T, onChange?: (v: T) => void) {
  const [inner, setInner] = useState(initial)
  const now = value === undefined ? inner : value
  const cb = useRef(onChange)
  useIsoLayoutEffect(() => {
    cb.current = onChange
  })
  const set = useCallback((v: T) => {
    setInner(v)
    cb.current?.(v)
  }, [])
  return [now, set] as const
}

/* ------------------------------------------------------------------ engine
   Every moving thing is a spring in one shared pool, stepped once per frame.
   Springs write to the DOM directly, so motion never re-renders React.
   The loop stops when nothing moves. */
const N = 8192
type Step = (from: number, to: number, dt: number, sub: number) => number
type Pool = [Float32Array, Float32Array, Float32Array, Float32Array, Float32Array]
let X: Float32Array, V: Float32Array, T: Float32Array, K: Float32Array, C: Float32Array

function reserve() {
  if (!X) [X, V, T, K, C] = Array.from({ length: 5 }, () => new Float32Array(N)) as Pool
  return free.pop() ?? slots.length
}

const jsStep: Step = (from, to, dt, sub) => {
  const h = dt / sub
  let awake = 0
  for (let s = 0; s < sub; s++)
    for (let i = from; i < to; i++) {
      V[i]! += ((T[i]! - X[i]!) * K[i]! - V[i]! * C[i]!) * h
      X[i]! += V[i]! * h
    }
  for (let i = from; i < to; i++) {
    if (Math.abs(T[i]! - X[i]!) < 0.002 && Math.abs(V[i]!) < 0.02) {
      X[i] = T[i]!
      V[i] = 0
    } else awake++
  }
  return awake
}
let step: Step = jsStep
let rust = false
export const engineName = () => (rust ? "rust" : "js")

/** Shape maths, set by loadRustEngine. See shape.ts for the JavaScript version of the same thing. */
export let rustField: {
  boxes: Float32Array
  hulls: Float32Array
  cells: Float32Array
  soften(v: number): void
  run(n: number, hulls: number, w: number, h: number, gap: number, ox: number, oy: number): void
} | null = null

/** Optional. Swaps the spring and shape maths for the Rust build; running springs carry on.
 *  Draws the same shapes, faster. Resolves false if WebAssembly is unavailable. */
export async function loadRustEngine(source: BufferSource | Promise<Response>) {
  try {
    const bytes = source instanceof Promise ? await (await source).arrayBuffer() : source
    const { instance } = await WebAssembly.instantiate(bytes)
    const e = instance.exports as unknown as Record<"x" | "v" | "t" | "k" | "c", () => number> & {
      memory: WebAssembly.Memory
      step: Step
      boxes(): number
      hulls(): number
      cells(): number
      soften(v: number): void
      field(n: number, hulls: number, w: number, h: number, gap: number, ox: number, oy: number): void
    }
    const next = [e.x, e.v, e.t, e.k, e.c].map((f) => new Float32Array(e.memory.buffer, f(), N))
    if (X) [X, V, T, K, C].forEach((a, i) => next[i]!.set(a))
    ;[X, V, T, K, C] = next as Pool
    step = e.step
    rustField = {
      boxes: new Float32Array(e.memory.buffer, e.boxes(), 256 * 6),
      hulls: new Float32Array(e.memory.buffer, e.hulls(), 6144),
      cells: new Float32Array(e.memory.buffer, e.cells(), 65536),
      soften: e.soften,
      run: e.field,
    }
    return (rust = true)
  } catch {
    return false
  }
}

type Slot = { paint: (x: number, v: number) => void; rest?: () => void }
const slots: (Slot | undefined)[] = []
const free: number[] = []
const awake = new Set<number>()
let raf = 0,
  last = 0
export const reducedMotion = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches

const settle = (i: number) => {
  X[i] = T[i]!
  V[i] = 0
  awake.delete(i)
  slots[i]?.paint(X[i]!, 0)
  slots[i]?.rest?.()
}
const tick = (now: number) => {
  const dt = Math.min((now - last) / 1000 || 1 / 60, 1 / 30)
  last = now
  const active = [...awake]
  // Keep the bulk step for dense animations. Skip idle slots in sparse scenes.
  if (active.length * 4 < slots.length) {
    for (const i of active) step(i, i + 1, dt, 8)
  } else step(0, slots.length, dt, 8)
  for (const i of active) {
    if (V[i] === 0 && X[i] === T[i]) settle(i)
    else slots[i]?.paint(X[i]!, V[i]!)
  }
  raf = awake.size ? requestAnimationFrame(tick) : 0
}
const wake = (i: number) => {
  if (reducedMotion()) return settle(i)
  awake.add(i)
  if (!raf) {
    last = performance.now() - 16
    raf = requestAnimationFrame(tick)
  }
}

export type SpringApi = {
  to(v: number): void
  jump(v: number): void
  kick(v: number): void
  tune(k: number, c: number): void
  get(): number
}

/** A spring outside React. Call `end()` when you are done with it. */
export function makeSpring(x: number, paint: () => void, k = 420, c = 34, onRest?: () => void) {
  const i = reserve()
  if (i >= N) {
    let at = x
    return {
      to(v: number) {
        at = v
        paint()
        onRest?.()
      },
      jump(v: number) {
        at = v
        paint()
      },
      tune() {},
      get: () => at,
      end() {},
    }
  }
  slots[i] = { paint, rest: onRest }
  X[i] = T[i] = x
  V[i] = 0
  K[i] = k
  C[i] = c
  return {
    to(v: number) {
      if (T[i] === v && X[i] === v) return
      T[i] = v
      wake(i)
    },
    jump(v: number) {
      X[i] = T[i] = v
      V[i] = 0
      awake.delete(i)
      paint()
    },
    tune(a: number, b: number) {
      K[i] = a
      C[i] = b
    },
    get: () => X[i]!,
    end() {
      awake.delete(i)
      slots[i] = undefined
      X[i] = T[i] = V[i] = 0
      free.push(i)
    },
  }
}

/** One spring that calls `paint(position, velocity)` each frame while it moves. */
export function useSpring(
  initial: number,
  paint: (x: number, v: number) => void,
  k = 420,
  c = 34,
  onRest?: () => void,
): SpringApi {
  const id = useRef(-1)
  const p = useRef(paint),
    r = useRef(onRest)
  const start = useRef({ x: initial, k, c })
  const api = useRef<SpringApi>(null)
  useIsoLayoutEffect(() => {
    p.current = paint
    r.current = onRest
  })
  useIsoLayoutEffect(() => {
    const i = reserve()
    if (i >= N) {
      p.current(start.current.x, 0)
      return
    } // pool full: still works, just without motion
    slots[i] = { paint: (x, v) => p.current(x, v), rest: () => r.current?.() }
    X[i] = T[i] = start.current.x
    V[i] = 0
    K[i] = start.current.k
    C[i] = start.current.c
    id.current = i
    p.current(X[i]!, 0)
    return () => {
      start.current.x = T[i]!
      awake.delete(i)
      slots[i] = undefined
      X[i] = T[i] = V[i] = 0
      free.push(i)
      id.current = -1
    }
  }, [])
  return (api.current ??= {
    to(v) {
      const i = id.current
      if (i < 0) {
        start.current.x = v
        p.current(v, 0)
        r.current?.()
        return
      }
      T[i] = v
      wake(i)
    },
    jump(v) {
      const i = id.current
      start.current.x = v
      if (i < 0) {
        p.current(v, 0)
        return
      }
      T[i] = v
      settle(i)
    },
    kick(v) {
      const i = id.current
      if (i < 0 || reducedMotion()) return
      V[i]! += v
      wake(i)
    },
    tune(k, c) {
      const i = id.current
      if (i >= 0) {
        K[i] = k
        C[i] = c
      }
    },
    get() {
      return id.current < 0 ? start.current.x : X[id.current]!
    },
  })
}
