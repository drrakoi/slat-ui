"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { clamp, useControlled, useIsoLayoutEffect, useSpring, type SpringApi } from "./core"
import { outline } from "./shape"

/** A dial you flick, for long ranges on touch screens. It glides and lands on a step. */
export function Tape({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
}: {
  label: string
  min?: number
  max?: number
  step?: number
  value?: number
  defaultValue?: number
  onValueChange?: (v: number) => void
  name?: string
  disabled?: boolean
}) {
  if (!(step > 0)) step = 1
  max = Math.max(min, max)
  const [raw, set] = useControlled(value, defaultValue ?? min, onValueChange)
  const v = clamp(raw, min, max)
  const [text, setText] = useState<string | null>(null)
  const GAP = 10,
    last = (max - min) / step
  const dec = Math.max(...[min, max, step].map((n) => String(n).split(".")[1]?.length ?? 0))
  const at = (n: number) => +(min + clamp(Math.round(n), 0, last) * step).toFixed(dec)
  const off = ((Math.round(-min / step) % 10) + 10) % 10 // label round values, whatever min is
  const box = useRef<HTMLDivElement>(null),
    inner = useRef<HTMLDivElement>(null),
    labels = useRef<(HTMLElement | null)[]>([])
  const grab = useRef<{ x: number; from: number; px: number; t: number; v: number; moved: boolean } | null>(
    null,
  )
  const paint = (x: number, vel: number) => {
    if (!box.current || !inner.current) return
    const mid = box.current.clientWidth / 2,
      base = Math.floor(x / 10) - 6
    inner.current.style.setProperty("--o", `${(((mid - x * GAP - 0.75) % 10) + 10) % 10}px`)
    inner.current.style.transform = `scaleX(${1 + Math.min(Math.abs(vel) * 0.0012, 0.12)})`
    labels.current.forEach((el, i) => {
      if (!el) return
      const n = (base + i) * 10 + off,
        ok = n >= 0 && n <= last
      el.style.visibility = ok ? "" : "hidden"
      if (ok) {
        const s = String(at(n))
        if (el.textContent !== s) el.textContent = s
        el.style.transform = `translateX(${mid + (n - x) * GAP}px)`
      }
    })
  }
  const s = useSpring((v - min) / step, paint, 230, 27)
  useIsoLayoutEffect(() => {
    if (!grab.current) s.to((v - min) / step)
  }, [v, min, step, s])
  useEffect(() => {
    const ro = new ResizeObserver(() => paint(s.get(), 0))
    ro.observe(box.current!)
    return () => ro.disconnect()
  })
  const commit = (n: number) => {
    const next = at(n)
    s.to((next - min) / step)
    if (next !== v) set(next)
  }
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    grab.current = { x: e.clientX, from: s.get(), px: e.clientX, t: e.timeStamp, v: 0, moved: false }
    s.tune(1500, 76)
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const g = grab.current
    if (!g) return
    const dt = Math.max(e.timeStamp - g.t, 1)
    g.v = g.v * 0.6 + (((0.4 * (g.px - e.clientX)) / dt) * 1000) / GAP
    g.px = e.clientX
    g.t = e.timeStamp
    if (Math.abs(e.clientX - g.x) > 3) g.moved = true
    let n = g.from + (g.x - e.clientX) / GAP
    if (n < 0) n *= 0.3
    if (n > last) n = last + (n - last) * 0.3
    s.to(n)
    const next = at(n)
    if (next !== v) set(next)
  }
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const g = grab.current
    if (!g) return
    grab.current = null
    s.tune(230, 27)
    const r = e.currentTarget.getBoundingClientRect()
    if (!g.moved) commit(g.from + (e.clientX - r.left - r.width / 2) / GAP)
    else commit(g.from + (g.x - g.px) / GAP + (e.timeStamp - g.t > 80 ? 0 : g.v * 0.25))
  }
  const key = (e: KeyboardEvent) => {
    const n = Math.round((v - min) / step)
    const to = {
      ArrowRight: n + 1,
      ArrowUp: n + 1,
      ArrowLeft: n - 1,
      ArrowDown: n - 1,
      PageUp: n + 10,
      PageDown: n - 10,
      Home: 0,
      End: last,
    }[e.key]
    if (to !== undefined && !disabled) {
      e.preventDefault()
      commit(to)
    }
  }
  return (
    <div
      className="sl-num"
      style={{ "--ch": Math.max(String(at(0)).length, String(at(last)).length) } as React.CSSProperties}
    >
      <input
        type="number"
        aria-label={`${label}, typed`}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        name={name}
        value={text ?? v}
        onChange={(e) => {
          setText(e.target.value)
          const n = +e.target.value
          if (e.target.value !== "" && n >= min && n <= max) commit((n - min) / step)
        }}
        onBlur={() => setText(null)}
      />
      <div
        ref={box}
        className="sl-tape"
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={v}
        aria-disabled={disabled}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => {
          grab.current = null
          s.tune(230, 27)
          s.to((v - min) / step)
        }}
        onKeyDown={key}
      >
        <div ref={inner} aria-hidden>
          {Array.from({ length: 16 }, (_, i) => (
            <b
              key={i}
              ref={(el) => {
                labels.current[i] = el
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
/** The chosen part takes colour. While you drag, the value rises out of the thumb and stays joined to it. */
export function Slider({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
  unit = "",
  typed = true,
}: {
  label: string
  min?: number
  max?: number
  step?: number
  value?: number
  defaultValue?: number
  onValueChange?: (v: number) => void
  name?: string
  disabled?: boolean
  unit?: string
  /** Show a number field beside it */ typed?: boolean
}) {
  if (!(step > 0)) step = 1
  max = Math.max(min, max)
  const [raw, set] = useControlled(value, defaultValue ?? min, onValueChange)
  const v = clamp(raw, min, max),
    [text, setText] = useState<string | null>(null),
    [hold, setHold] = useState(false)
  const track = useRef<HTMLDivElement>(null),
    fill = useRef<HTMLElement>(null),
    knob = useRef<SVGGElement>(null),
    path = useRef<SVGPathElement>(null),
    say = useRef<SVGTextElement>(null)
  const dec = Math.max(...[min, max, step].map((n) => String(n).split(".")[1]?.length ?? 0)),
    fix = (n: number) => clamp(+(min + Math.round((n - min) / step) * step).toFixed(dec), min, max)
  const paint = () => {
    const w = track.current?.clientWidth ?? 0,
      x = 12 + pos.get() * (w - 24),
      t = rise.get()
    if (fill.current) fill.current.style.width = `${x}px`
    knob.current?.setAttribute("transform", `translate(${x} 0)`)
    path.current?.setAttribute(
      "d",
      outline([
        { x: -12, y: 10, w: 24, h: 24, r: 12, k: 26 },
        ...(t > 0.03
          ? [{ x: -12 - 12 * t, y: 10 - 34 * t, w: 24 + 24 * t, h: 24 + 4 * t, r: 12, k: 26 }]
          : []),
      ]),
    )
    if (say.current) {
      say.current.style.opacity = String(clamp(t * 2 - 1, 0, 1))
      say.current.setAttribute("y", String(29 - 34 * t))
    }
  }
  const pos: SpringApi = useSpring(
      max > min ? clamp((v - min) / (max - min), 0, 1) : 0,
      () => ready.current && paint(),
      700,
      52,
    ),
    rise: SpringApi = useSpring(0, () => ready.current && paint(), 420, 30),
    ready = useRef(false)
  useIsoLayoutEffect(() => {
    ready.current = true
    const ro = new ResizeObserver(paint)
    ro.observe(track.current!)
    paint()
    return () => ro.disconnect()
  }, [])
  useIsoLayoutEffect(() => pos.to(max > min ? clamp((v - min) / (max - min), 0, 1) : 0), [v, min, max, pos])
  useIsoLayoutEffect(() => rise.to(hold ? 1 : 0), [hold, rise])
  const at = (e: PointerEvent<HTMLElement>) => {
    const r = track.current!.getBoundingClientRect(),
      n = fix(min + ((e.clientX - r.left - 12) / (r.width - 24)) * (max - min))
    if (n !== v) set(n)
  }
  const key = (e: KeyboardEvent) => {
    const big = Math.max(step, (max - min) / 10),
      to = {
        ArrowRight: v + step,
        ArrowUp: v + step,
        ArrowLeft: v - step,
        ArrowDown: v - step,
        PageUp: v + big,
        PageDown: v - big,
        Home: min,
        End: max,
      }[e.key]
    if (to !== undefined && !disabled) {
      e.preventDefault()
      set(fix(to))
      setHold(true)
    }
  }
  return (
    <div className="sl-slide" data-typed={typed || undefined} data-disabled={disabled || undefined}>
      <div
        ref={track}
        className="sl-track"
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={v}
        aria-valuetext={unit ? `${v} ${unit}` : undefined}
        aria-disabled={disabled}
        onPointerDown={(e) => {
          if (disabled || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          setHold(true)
          at(e)
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) at(e)
        }}
        onPointerUp={() => setHold(false)}
        onPointerCancel={() => setHold(false)}
        onKeyUp={() => setHold(false)}
        onKeyDown={key}
        onBlur={() => setHold(false)}
      >
        <i ref={fill} />
        <svg aria-hidden="true">
          <g ref={knob}>
            <path ref={path} />
            <text ref={say} textAnchor="middle">
              {v}
            </text>
          </g>
        </svg>
      </div>
      {typed && (
        <span className="sl-box sl-slide-n">
          <input
            type="number"
            aria-label={`${label}, typed`}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            name={name}
            value={text ?? v}
            onChange={(e) => {
              setText(e.target.value)
              const n = +e.target.value
              if (e.target.value !== "" && n >= min && n <= max) set(fix(n))
            }}
            onBlur={() => setText(null)}
          />
          {unit && <small>{unit}</small>}
        </span>
      )}
    </div>
  )
}
/** Leave out `value` when you do not know how long it will take. */
export function Progress({ label, value, max = 100 }: { label: string; value?: number; max?: number }) {
  const id = useId()
  max = max > 0 ? max : 100
  if (value !== undefined) value = clamp(value, 0, max)
  return (
    <div className="sl-bar">
      <span className="sl-count" style={{ padding: 0 }}>
        <span id={id}>{label}</span>
        {value !== undefined && <span>{Math.round((value / max) * 100)}%</span>}
      </span>
      <div
        role="progressbar"
        aria-labelledby={id}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
      >
        <i
          data-loop={value === undefined}
          style={value === undefined ? undefined : { transform: `scaleX(${value / max})` }}
        />
      </div>
    </div>
  )
}
