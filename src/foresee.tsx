"use client"

import {
  createContext,
  use,
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react"
import { Button } from "./action"
import { clamp, useControlled, useIsoLayoutEffect } from "./core"
import { HistoryIcon } from "./icons"
import { rebalance } from "./review"

/* ------------------------------------------------------------------ foresight */
type Known = { label: string; value: number; say: (n: number) => string }
const Ahead = createContext<{
  changes: Record<string, number> | null
  look: (changes: Record<string, number> | null) => void
  know: (id: string, k: Known | null) => void
} | null>(null)
const inside = (part: string) => {
  const c = use(Ahead)
  if (!c) throw new Error(`Slat: put <${part}> inside a <Foresight>.`)
  return c
}
/** See what an action will do before doing it. Point at or focus a `Preview`, and every `Outcome` it touches
 *  shows the number it would become. Nothing changes until the action runs. */
export function Foresight({ children }: { children: ReactNode }) {
  const known = useRef(new Map<string, Known>())
  const [changes, look] = useState<Record<string, number> | null>(null)
  const know = useCallback((id: string, k: Known | null) => {
    if (k) known.current.set(id, k)
    else known.current.delete(id)
  }, [])
  const ctx = useMemo(() => ({ changes, look, know }), [changes, know])
  const said = Object.entries(changes ?? {}).flatMap(([id, by]) => {
    const k = known.current.get(id)
    return k && by ? [`${k.label}: ${k.say(k.value)} becomes ${k.say(k.value + by)}`] : []
  })
  return (
    <Ahead value={ctx}>
      {children}
      <span className="sl-vh" role="status">
        {said.join(". ")}
      </span>
    </Ahead>
  )
}
/** A number that can show its future. */
export function Outcome({
  id,
  label,
  value,
  format = (n) => n.toLocaleString(),
  good,
}: {
  /** The name `Preview` uses for it */
  id: string
  label: string
  value: number
  format?: (n: number) => string
  /** Which direction is welcome. Leave out when neither is. */
  good?: "up" | "down"
}) {
  const { changes, know } = inside("Outcome")
  const say = useRef(format)
  useIsoLayoutEffect(() => {
    say.current = format
  })
  useIsoLayoutEffect(() => {
    know(id, { label, value, say: (n) => say.current(n) })
    return () => know(id, null)
  }, [id, label, value, know])
  const by = changes?.[id] ?? 0
  return (
    <div
      className="sl-outcome"
      data-ahead={!!by}
      data-tone={by && good ? ((by > 0 ? "up" : "down") === good ? "good" : "bad") : undefined}
    >
      <span>{label}</span>
      <strong>
        <span>{format(value)}</span>
        {by !== 0 && (
          <b key={by} aria-hidden>
            {format(value + by)}
          </b>
        )}
      </strong>
    </div>
  )
}
/** Wrap one action. `changes` is how much each `Outcome` would move. */
export function Preview({ changes, children }: { changes: Record<string, number>; children: ReactNode }) {
  const { look } = inside("Preview")
  const on = useRef(false)
  const show = (v: boolean) => {
    on.current = v
    look(v ? changes : null)
  }
  // the numbers can change while you are looking, usually because you just pressed it
  const stamp = JSON.stringify(changes)
  useIsoLayoutEffect(() => {
    if (on.current) look(changes)
  }, [stamp])
  useIsoLayoutEffect(() => () => void (on.current && look(null)), [look])
  return (
    <span
      className="sl-preview"
      onPointerEnter={(e) => e.pointerType === "mouse" && show(true)}
      onPointerLeave={() => show(false)}
      onPointerDown={(e) => e.pointerType !== "mouse" && show(true)}
      onPointerCancel={() => show(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && show(true)}
      onBlur={() => show(false)}
      onClick={() => show(false)}
    >
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ estimate */
export type Guess = { low: number; likely: number; high: number }
/** Move one part of a guess. Moving `likely` carries the spread with it; `low` and `high` stop at `likely`. */
export function adjustGuess(g: Guess, part: keyof Guess, to: number, min: number, max: number): Guess {
  const v = clamp(to, min, max)
  if (part === "low") return { ...g, low: Math.min(v, g.likely) }
  if (part === "high") return { ...g, high: Math.max(v, g.likely) }
  const by = v - g.likely
  return { low: clamp(g.low + by, min, v), likely: v, high: clamp(g.high + by, v, max) }
}
/** A number, and how sure you are of it. Drag the middle to move the guess, or an edge to widen it. */
export function Estimate({
  label,
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  format = (n) => n.toLocaleString(),
  disabled,
}: {
  label: string
  value?: Guess
  defaultValue?: Guess
  onValueChange?: (g: Guess) => void
  min?: number
  max?: number
  step?: number
  /** Include the unit, as in `(n) => n + " days"` */
  format?: (n: number) => string
  disabled?: boolean
}) {
  const mid = min + Math.round((max - min) / 2 / step) * step
  const [g, set] = useControlled(value, defaultValue ?? { low: mid, likely: mid, high: mid }, onValueChange)
  const track = useRef<HTMLDivElement>(null),
    grip = useRef<{ part: keyof Guess; off: number } | null>(null)
  const pc = (n: number) => ((n - min) / (max - min || 1)) * 100
  const snap = (n: number) => Number((min + Math.round((n - min) / step) * step).toFixed(6))
  const at = (e: PointerEvent) => {
    const r = track.current!.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width
    return min + (getComputedStyle(track.current!).direction === "rtl" ? 1 - x : x) * (max - min)
  }
  const move = (part: keyof Guess, to: number) => {
    const next = adjustGuess(g, part, snap(to), min, max)
    if (next.low !== g.low || next.likely !== g.likely || next.high !== g.high) set(next)
  }
  const parts = [
    ["low", "at least", min, g.likely],
    ["likely", "most likely", min, max],
    ["high", "at most", g.likely, max],
  ] as const
  const a = pc(g.low),
    b = pc(g.likely),
    c = pc(g.high)
  const spread = (g.high - g.low) / (max - min || 1)
  return (
    <div className="sl-estimate" role="group" aria-label={label} data-disabled={disabled || undefined}>
      <header>
        <span>{label}</span>
        <strong>{format(g.likely)}</strong>
      </header>
      <div
        ref={track}
        className="sl-estimate-track"
        onPointerDown={(e) => {
          if (disabled || e.button) return
          const v = at(e),
            hit = (e.target as Element).closest<HTMLElement>("[data-part]")?.dataset.part as
              keyof Guess | undefined
          // between the edges you hold the guess; outside them you pull the nearer edge to you
          const part = hit ?? (v < g.low ? "low" : v > g.high ? "high" : "likely")
          grip.current = { part, off: hit || part === "likely" ? v - g[part] : 0 }
          e.currentTarget.setPointerCapture(e.pointerId)
          e.preventDefault()
          e.currentTarget.querySelector<HTMLElement>(`[data-part="${part}"]`)?.focus({ preventScroll: true })
          if (!hit && part !== "likely") move(part, v)
        }}
        onPointerMove={(e) => !disabled && grip.current && move(grip.current.part, at(e) - grip.current.off)}
        onPointerUp={() => (grip.current = null)}
        onPointerCancel={() => (grip.current = null)}
      >
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden>
          <path
            d={`M${a} 40 C${a + (b - a) * 0.55} 40 ${b - (b - a) * 0.35} 3 ${b} 3 C${b + (c - b) * 0.35} 3 ${c - (c - b) * 0.55} 40 ${c} 40Z`}
          />
        </svg>
        <i />
        <i style={{ insetInlineStart: a + "%", width: c - a + "%" }} />
        {parts.map(([part, words, from, to]) => (
          <div
            key={part}
            role="slider"
            data-part={part}
            tabIndex={disabled ? -1 : 0}
            aria-label={`${label}, ${words}`}
            aria-valuemin={from}
            aria-valuemax={to}
            aria-valuenow={g[part]}
            aria-valuetext={format(g[part])}
            aria-disabled={disabled || undefined}
            style={{ insetInlineStart: pc(g[part]) + "%" }}
            onKeyDown={(e) => {
              if (disabled) return
              const rtl = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
              const by = {
                ArrowRight: step * rtl,
                ArrowLeft: -step * rtl,
                ArrowUp: step,
                ArrowDown: -step,
                PageUp: step * 10,
                PageDown: -step * 10,
                Home: -Infinity,
                End: Infinity,
              }[e.key]
              if (by === undefined) return
              e.preventDefault()
              move(part, clamp(g[part] + by, min, max))
            }}
          />
        ))}
      </div>
      <footer>
        <span>{g.low === g.high ? "Exactly that" : `${format(g.low)} to ${format(g.high)}`}</span>
        <span>{spread < 0.12 ? "Confident" : spread < 0.38 ? "Fairly sure" : "Rough guess"}</span>
      </footer>
    </div>
  )
}

/* ------------------------------------------------------------------ tradeoff */
export type Triple = readonly [number, number, number]
/** Whole percentages for a point in the triangle, always adding up to 100. */
export function triple(a: number, b: number, c: number): Triple {
  const w = [a, b, c].map((n) => Math.max(n, 0)),
    sum = w[0]! + w[1]! + w[2]!
  if (!sum) return [34, 33, 33]
  const exact = w.map((n) => (n / sum) * 100),
    out = exact.map(Math.floor)
  const order = [0, 1, 2].sort((i, j) => exact[j]! - out[j]! - (exact[i]! - out[i]!))
  for (let k = 0, left = 100 - out[0]! - out[1]! - out[2]!; k < left; k++) out[order[k]!]!++
  return [out[0]!, out[1]!, out[2]!]
}
const H = 86.6
/** Three things that compete. Pull the point towards what matters; the other two give way. Always 100. */
export function Tradeoff({
  label,
  names,
  value,
  defaultValue = [34, 33, 33],
  onValueChange,
  disabled,
}: {
  label: string
  /** Top, bottom start, bottom end */
  names: readonly [string, string, string]
  value?: Triple
  defaultValue?: Triple
  onValueChange?: (v: Triple) => void
  disabled?: boolean
}) {
  const [v, set] = useControlled<Triple>(value, defaultValue, onValueChange)
  const svg = useRef<SVGSVGElement>(null)
  const [a, b, c] = v.map((n) => n / 100) as [number, number, number]
  const x = a * 50 + c * 100,
    y = (b + c) * H
  const aim = (e: PointerEvent) => {
    const r = svg.current!.getBoundingClientRect()
    let px = ((e.clientX - r.left) / r.width) * 116 - 8
    const py = ((e.clientY - r.top) / r.height) * (H + 16) - 8
    // outside the triangle, the closest point on its edge
    const P = [
      [50, 0],
      [0, H],
      [100, H],
    ] as const
    const A = 1 - py / H,
      C = (px - A * 50) / 100
    let w = [A, 1 - A - C, C]
    if (w.some((n) => n < 0)) {
      let best = Infinity
      for (const [i, j] of [
        [0, 1],
        [1, 2],
        [2, 0],
      ] as const) {
        const [p, q] = [P[i], P[j]],
          dx = q[0] - p[0],
          dy = q[1] - p[1],
          t = clamp(((px - p[0]) * dx + (py - p[1]) * dy) / (dx * dx + dy * dy), 0, 1),
          far = Math.hypot(p[0] + dx * t - px, p[1] + dy * t - py)
        if (far < best) {
          best = far
          w = [0, 0, 0]
          w[i] = 1 - t
          w[j] = t
        }
      }
    }
    const next = triple(w[0]!, w[1]!, w[2]!)
    if (next.some((n, i) => n !== v[i])) set(next)
  }
  const nudge = (i: number, to: number) => {
    const next = rebalance(
      v.map((amount, k) => ({ id: String(k), label: names[k]!, amount })),
      String(i),
      to,
    )
    set([next[0]!.amount, next[1]!.amount, next[2]!.amount])
  }
  return (
    <fieldset className="sl-tradeoff" disabled={disabled}>
      <legend>{label}</legend>
      <svg
        ref={svg}
        viewBox={`-8 -8 116 ${H + 16}`}
        aria-hidden
        onPointerDown={(e) => {
          if (disabled || e.button) return
          e.currentTarget.setPointerCapture(e.pointerId)
          aim(e)
        }}
        onPointerMove={(e) => !disabled && e.currentTarget.hasPointerCapture(e.pointerId) && aim(e)}
      >
        <path className="sl-tradeoff-pad" d={`M50 0 0 ${H}H100Z`} />
        <path className="sl-tradeoff-grid" d={`M50 0 50 ${H}M0 ${H} 75 ${H / 2}M100 ${H} 25 ${H / 2}`} />
        {[
          [50, 0],
          [0, H],
          [100, H],
        ].map(([px, py], i) => (
          <path
            key={i}
            className="sl-tradeoff-pull"
            d={`M${px} ${py} ${x} ${y}`}
            style={{ opacity: 0.16 + v[i]! / 120 }}
          />
        ))}
        <circle cx={x} cy={y} r="4.6" />
      </svg>
      <div>
        {names.map((n, i) => (
          <label key={n} style={{ "--v": v[i]! + "%" } as CSSProperties}>
            <span>{n}</span>
            <span aria-hidden>{v[i]}%</span>
            <input
              type="range"
              min={0}
              max={100}
              value={v[i]}
              aria-label={n}
              aria-valuetext={v[i] + " percent"}
              onChange={(e) => nudge(i, e.target.valueAsNumber)}
            />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/* ------------------------------------------------------------------ gist */
export type Depth = { label: string; text: string }
/** One text at several lengths. Read the line, then go deeper only if it matters. */
export function Gist({
  label,
  depths,
  value,
  defaultValue = 0,
  onValueChange,
}: {
  label: string
  /** Shortest first. A blank line starts a paragraph. */
  depths: Depth[]
  value?: number
  defaultValue?: number
  onValueChange?: (i: number) => void
}) {
  const [raw, set] = useControlled(value, defaultValue, onValueChange)
  const at = clamp(raw, 0, Math.max(depths.length - 1, 0)),
    name = useId(),
    body = useRef<HTMLDivElement>(null),
    tall = useRef(0)
  const text = depths[at]?.text ?? ""
  useIsoLayoutEffect(() => {
    const el = body.current!,
      to = el.offsetHeight,
      from = tall.current
    tall.current = to
    if (!from || from === to || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const a = el.animate([{ height: from + "px" }, { height: to + "px" }], {
      duration: 240,
      easing: "cubic-bezier(.3,.7,.2,1)",
    })
    return () => a.cancel()
  }, [at])
  const time = (t: string) => {
    const s = Math.round((t.trim().split(/\s+/).length / 230) * 60)
    return s < 60 ? `${Math.max(5, Math.ceil(s / 5) * 5)} sec` : `${Math.round(s / 60)} min`
  }
  return (
    <section className="sl-gist" aria-label={label}>
      <div role="radiogroup" aria-label={`${label}, length`}>
        {depths.map((d, i) => (
          <label key={d.label} data-past={i <= at}>
            <input type="radio" name={name} checked={i === at} onChange={() => set(i)} />
            <i aria-hidden />
            <span>{d.label}</span>
            <small>{time(d.text)}</small>
          </label>
        ))}
      </div>
      <div ref={body} className="sl-gist-body" aria-live="polite">
        <div key={at} className="sl-swap">
          {text.split(/\n\s*\n/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ rewind */
export type Moment<T> = {
  id: string
  value: T
  /** When, in words */
  when: string
  who?: string
  /** What changed */
  note?: string
}
/** Scrub back through what something used to be. Looking changes nothing; Restore does. */
export function Rewind<T>({
  label,
  moments,
  children,
  onRestore,
}: {
  label: string
  /** Oldest first. The last one is now. */
  moments: Moment<T>[]
  children: (value: T, moment: Moment<T>) => ReactNode
  /** Add the restored value to `moments` as the newest, so nothing is lost */
  onRestore: (moment: Moment<T>) => void
}) {
  const last = moments.length - 1
  const [look, set] = useState<string | null>(null)
  const range = useRef<HTMLInputElement>(null)
  const found = look === null ? last : moments.findIndex((m) => m.id === look)
  const at = found < 0 ? last : found
  const m = moments[at]
  if (!m) return null
  const live = at === last
  const go = (i: number) => set(i >= last ? null : moments[i]!.id)
  const step = (e: KeyboardEvent) => {
    if (e.key === "Escape" && !live) {
      e.preventDefault()
      e.stopPropagation()
      set(null)
    }
  }
  return (
    <section className="sl-rewind" aria-label={label} data-live={live} onKeyDown={step}>
      <div className="sl-rewind-view">{children(m.value, m)}</div>
      <div className="sl-rewind-bar" style={{ "--at": last ? at / last : 1 } as CSSProperties}>
        <div aria-hidden>
          {moments.map((x, i) => (
            <i key={x.id} data-past={i <= at} style={{ "--i": last ? i / last : 1 } as CSSProperties} />
          ))}
          <b />
        </div>
        <input
          ref={range}
          type="range"
          min={0}
          max={last}
          value={at}
          disabled={!last}
          aria-label={`${label}, history`}
          aria-valuetext={[live ? "Now" : m.when, m.who, m.note].filter(Boolean).join(", ")}
          onChange={(e) => go(e.target.valueAsNumber)}
        />
      </div>
      <footer>
        <HistoryIcon size={16} />
        <p>
          <strong>{live ? "Now" : m.when}</strong>
          <span>{[m.who, m.note].filter(Boolean).join(" · ")}</span>
        </p>
        {!live && (
          <>
            <Button
              tone="quiet"
              onClick={() => {
                set(null)
                range.current?.focus()
              }}
            >
              Back to now
            </Button>
            <Button
              tone="act"
              onClick={() => {
                onRestore(m)
                set(null)
                range.current?.focus()
              }}
            >
              Restore
            </Button>
          </>
        )}
      </footer>
    </section>
  )
}
