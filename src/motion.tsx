"use client"

import { useRef, type ReactNode, type RefObject } from "react"
import { makeSpring, reducedMotion, useIsoLayoutEffect } from "./core"
import { outline, syncSoftness, type Blob } from "./shape"

/** The same curves as --sl-smooth, --sl-snappy and --sl-bouncy, for animations started from code. */
export const SNAPPY =
  "linear(0, 0.022, 0.078, 0.155, 0.244, 0.338, 0.431, 0.52, 0.602, 0.676, 0.741, 0.798, 0.846, 0.886, 0.918, 0.945, 0.965, 0.981, 0.993, 1.002, 1.008, 1.012, 1.014, 1.015, 1.015, 1.015, 1.014, 1.012, 1.011, 1.009, 1.008, 1.007, 1.006, 1.004, 1.004, 1.003, 1)"

/** Glides the element from its old width to its new one whenever `key` changes, even part way through. */
export function useMorph<E extends HTMLElement>(key: unknown): RefObject<E | null> {
  const ref = useRef<E>(null),
    width = useRef(0),
    anim = useRef<Animation>(undefined),
    was = useRef(key)
  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const live = anim.current?.playState === "running"
    const from = live ? el.getBoundingClientRect().width : width.current
    if (was.current === key) {
      if (!live) width.current = el.offsetWidth
      return
    }
    was.current = key
    anim.current?.cancel()
    const to = (width.current = el.offsetWidth)
    if (from && Math.abs(from - to) > 1 && !reducedMotion())
      anim.current = el.animate([{ width: `${from}px` }, { width: `${to}px` }], {
        duration: 480,
        easing: SNAPPY,
      })
  })
  return ref
}

type Box = { x: number; y: number; w: number; h: number }
type Spring = ReturnType<typeof makeSpring>
const boxIn = (el: HTMLElement, root: HTMLElement): Box => {
  let x = 0,
    y = 0
  for (let e: HTMLElement | null = el; e && e !== root; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft
    y += e.offsetTop
    if (!root.contains(e.offsetParent)) break
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

/** The body: one continuous shape drawn behind every child marked data-fuse="true".
 *  Neighbours grow a neck and join; a child that lets go is pinched off.
 *  With `one`, a single body travels between children instead.
 *  A lighter ghost runs ahead of it to whatever the pointer is over (`trace="hover"`) or the keyboard is in
 *  (`trace="focus"`).
 *  `children` is a second copy of the content in the body's own colours. It is cut to the body's outline,
 *  so words change colour exactly where the edge passes over them.
 *  Put it first inside a positioned parent, and change `at` whenever the marks change. */
export function Fuse({
  at,
  one,
  rows,
  runs,
  radius = 999,
  reach = 42,
  trace = "hover",
  className = "",
  children,
}: {
  at: unknown
  one?: boolean
  /** Join only along a row, never up and down */ rows?: boolean
  /** Marked children in a row are one band that slides out to its new length, for ranges */ runs?: boolean
  radius?: number
  /** How far apart children can be and still join */ reach?: number
  trace?: "hover" | "focus" | "none"
  className?: string
  children?: ReactNode
}) {
  const path = useRef<SVGPathElement>(null),
    ghost = useRef<SVGPathElement>(null),
    ink = useRef<HTMLDivElement>(null)
  const me = useRef<{
    bodies: Map<HTMLElement, { box: Box; size: Spring }>
    bands: Map<number, { x: Spring; w: Spring; y: number; h: number; going: boolean }>
    trip: Spring[] | null
    hint: Spring[] | null
    over: HTMLElement | null
    due: boolean
    dead: boolean
    stamp: number
    r: number
  }>(null)
  const m = (me.current ??= {
    bodies: new Map(),
    bands: new Map(),
    trip: null,
    hint: null,
    over: null,
    due: false,
    dead: false,
    stamp: -1e9,
    r: radius,
  })
  const blob = (b: Box, s: number, k: number): Blob => {
    const w = b.w * s,
      h = b.h * s
    return { x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w, h, r: m.r * s, k }
  }
  const draw = () => {
    m.due = false
    if (m.dead || !path.current) return
    const list: Blob[] = []
    if (m.trip) {
      const [x, y, w, h, tx, ty] = m.trip.map((s) => s.get()) as [
        number,
        number,
        number,
        number,
        number,
        number,
      ]
      const far = Math.hypot(tx - x, ty - y),
        lean = Math.min(far / (h * 2.4), 1)
      list.push(blob({ x, y, w, h }, 1 - lean * 0.07, reach + 14))
      if (far > 1) list.push(blob({ x: tx, y: ty, w, h }, 1 - lean * 0.42, reach + 14))
    } else if (runs) {
      for (const b of m.bands.values())
        if (b.w.get() > 3) list.push({ x: b.x.get(), y: b.y, w: b.w.get(), h: b.h, r: m.r, k: reach })
    } else
      for (const b of m.bodies.values()) {
        const s = b.size.get()
        if (s > 0.04) list.push(blob(b.box, s, reach))
      }
    const d = outline(list, rows)
    path.current.setAttribute("d", d)
    if (ink.current) ink.current.style.clipPath = d ? `path("${d}")` : "inset(100%)"
    if (ghost.current && m.hint) {
      const [x, y, w, h, on] = m.hint.map((s) => s.get()) as [number, number, number, number, number],
        n = trace === "focus" ? 5 : 0
      ghost.current.setAttribute(
        "d",
        on < 0.02 ? "" : outline([blob({ x: x + n, y: y + n, w: w - n * 2, h: h - n * 2 }, 1, 0)]),
      )
      ghost.current.style.opacity = String(Math.min(Math.max(on, 0), 1))
    }
  }
  const ask = () => {
    if (!m.due) {
      m.due = true
      queueMicrotask(draw)
    }
  }
  const root = () => path.current?.ownerSVGElement?.parentElement ?? null
  const place = (glide: boolean) => {
    const r = root()
    if (!r) return
    // A theme can set its own corner. It wins over the prop, so one stylesheet keeps every shape in step.
    syncSoftness(r)
    const corner = parseFloat(getComputedStyle(r).getPropertyValue("--sl-fuse-r"))
    m.r = Number.isFinite(corner) ? Math.max(0, corner) : radius
    const on = [...r.querySelectorAll<HTMLElement>('[data-fuse="true"]')].filter(
      (e) => e.closest("[data-fuse-root]") === r,
    )
    if (one) {
      const el = on[0]
      if (!el) {
        m.trip?.forEach((s) => s.end())
        m.trip = null
        ask()
        return
      }
      const b = boxIn(el, r)
      const to = [b.x, b.y, b.w, b.h, b.x, b.y]
      if (!m.trip) m.trip = to.map((v, i) => makeSpring(v, ask, i > 3 ? 260 : 480, i > 3 ? 32 : 42))
      // along a row or a column it flows; to anywhere else it settles in place, because a diagonal slide only looks lost
      const straight = Math.abs(m.trip[0]!.get() - b.x) < 6 || Math.abs(m.trip[1]!.get() - b.y) < 6
      if (glide && !straight) {
        m.trip.forEach((s, i) =>
          s.jump(
            [b.x + b.w * 0.08, b.y + b.h * 0.08, b.w * 0.84, b.h * 0.84, b.x + b.w * 0.08, b.y + b.h * 0.08][
              i
            ]!,
          ),
        )
      }
      m.trip.forEach((s, i) => (glide ? s.to(to[i]!) : s.jump(to[i]!)))
    } else if (runs) {
      const want = new Map<number, Box>()
      for (const el of on) {
        const b = boxIn(el, r),
          o = want.get(b.y)
        if (!o) want.set(b.y, b)
        else {
          const end = Math.max(o.x + o.w, b.x + b.w)
          o.x = Math.min(o.x, b.x)
          o.w = end - o.x
        }
      }
      const live = [...m.bands.values()].filter((b) => !b.going).map((b) => b.y),
        first = Math.min(...live),
        had = live.length > 0
      for (const [y, b] of want) {
        const old = m.bands.get(y)
        if (old) {
          old.going = false
          old.h = b.h
          if (glide) {
            old.x.to(b.x)
            old.w.to(b.w)
          } else {
            old.x.jump(b.x)
            old.w.jump(b.w)
          }
          continue
        }
        // a new week fills from the side the range is growing from
        const up = had && y < first,
          band = {
            x: makeSpring(glide && up ? b.x + b.w : b.x, ask, 520, 46),
            w: makeSpring(glide && had ? 0 : b.w, ask, 520, 46, () => {
              if (band.going && band.w.get() < 1) {
                band.x.end()
                band.w.end()
                m.bands.delete(y)
                ask()
              }
            }),
            y,
            h: b.h,
            going: false,
          }
        m.bands.set(y, band)
        band.x.to(b.x)
        band.w.to(b.w)
      }
      const top = Math.min(...want.keys())
      for (const [y, b] of m.bands)
        if (!want.has(y) && !b.going) {
          if (!glide || !want.size) {
            b.x.end()
            b.w.end()
            m.bands.delete(y)
            continue
          }
          b.going = true
          if (y < top) b.x.to(b.x.get() + b.w.get())
          b.w.to(0)
        }
    } else {
      for (const el of on) {
        const old = m.bodies.get(el),
          box = boxIn(el, r)
        if (old) {
          old.box = box
          old.size.to(1)
        } else {
          const size = makeSpring(glide ? 0.8 : 1, ask, 420, 36, () => {
            if (size.get() === 0) {
              size.end()
              m.bodies.delete(el)
              ask()
            }
          })
          m.bodies.set(el, { box, size })
          size.to(1)
        }
      }
      for (const [el, b] of m.bodies)
        if (!on.includes(el)) {
          if (glide && el.isConnected) {
            b.box = boxIn(el, r)
            b.size.to(0)
          } else {
            b.size.end()
            m.bodies.delete(el)
          }
        }
    }
    ask()
  }
  const point = (el: HTMLElement | null) => {
    const r = root()
    if (!r || m.over === el) return
    m.over = el
    const show = el && (trace === "focus" || el.dataset.fuse !== "true")
    if (show) {
      const b = boxIn(el, r),
        to = [b.x, b.y, b.w, b.h]
      if (!m.hint)
        m.hint = [...to, 0].map((v, i) => makeSpring(v, ask, i === 4 ? 300 : 520, i === 4 ? 30 : 40))
      const fresh =
        m.hint[4]!.get() < 0.05 ||
        (Math.abs(m.hint[1]!.get() - b.y) > 6 && Math.abs(m.hint[0]!.get() - b.x) > 6)
      to.forEach((v, i) => (fresh ? m.hint![i]!.jump(v) : m.hint![i]!.to(v)))
    }
    m.hint?.[4]!.to(show ? 1 : 0)
  }
  const born = useRef(false)
  useIsoLayoutEffect(() => {
    m.stamp = performance.now()
    const o = m.over
    if (o && trace === "hover" && o.dataset.fuse === "true") m.hint?.[4]!.to(0)
    place(born.current && !reducedMotion())
    born.current = true
  }, [at])
  useIsoLayoutEffect(() => {
    m.dead = false
    const r = root()!
    r.setAttribute("data-fuse-root", "")
    const ro = new ResizeObserver(() => {
      place(!one || performance.now() - m.stamp < 700)
      if (m.over && trace === "focus") {
        const o = m.over
        m.over = null
        point(o)
      }
    })
    ro.observe(r)
    const seen = new Set<Element>(),
      look = () => {
        for (const e of r.querySelectorAll("[data-fuse]"))
          if (!seen.has(e)) {
            seen.add(e)
            ro.observe(e)
          }
      }
    look()
    const mo = new MutationObserver((records) => {
      if (records.some((record) => record.type === "attributes")) place(false)
      if (records.some((record) => record.type === "childList")) look()
    })
    mo.observe(r.ownerDocument.documentElement, {
      attributes: true,
      attributeFilter: ["data-corners", "data-style", "data-density"],
    })
    mo.observe(r, { childList: true, subtree: true })
    const mine = (t: EventTarget | null) => {
      const el = (t as Element | null)?.closest?.<HTMLElement>("[data-fuse]") ?? null
      return el && el.closest("[data-fuse-root]") === r && !el.querySelector(":scope > :disabled") ? el : null
    }
    const over = (e: PointerEvent) => {
        if (e.pointerType === "mouse") point(mine(e.target))
      },
      leave = () => point(null),
      focus = (e: FocusEvent) => {
        let el = mine(e.target)
        for (let p = e.target as Element | null; !el && p && p !== r; p = p.parentElement) {
          const c = p.closest("[data-fuse]") as HTMLElement | null
          if (c?.closest("[data-fuse-root]") === r) el = c
          else p = c?.closest("[data-fuse-root]") ?? p
        }
        point(el)
      },
      blur = (e: FocusEvent) => {
        if (!r.contains(e.relatedTarget as Node | null)) point(null)
      }
    if (trace === "hover") {
      r.addEventListener("pointerover", over)
      r.addEventListener("pointerleave", leave)
    }
    if (trace === "focus") {
      r.addEventListener("focusin", focus)
      r.addEventListener("focusout", blur)
    }
    return () => {
      m.dead = true
      ro.disconnect()
      mo.disconnect()
      r.removeEventListener("pointerover", over)
      r.removeEventListener("pointerleave", leave)
      r.removeEventListener("focusin", focus)
      r.removeEventListener("focusout", blur)
      m.trip?.forEach((s) => s.end())
      m.trip = null
      m.hint?.forEach((s) => s.end())
      m.hint = null
      m.over = null
      m.bodies.forEach((b) => b.size.end())
      m.bodies.clear()
      m.bands.forEach((b) => {
        b.x.end()
        b.w.end()
      })
      m.bands.clear()
      born.current = false
    }
  }, [])
  return (
    <>
      <svg className={`sl-fuse ${className}`} data-ink={!!children || undefined} aria-hidden="true">
        {trace !== "focus" && <path ref={ghost} className="sl-ghost" />}
        <path ref={path} className="sl-body" />
        {trace === "focus" && <path ref={ghost} className="sl-ghost" data-trace="focus" />}
      </svg>
      {children && (
        <div ref={ink} className="sl-ink" aria-hidden="true" style={{ clipPath: "inset(100%)" }}>
          {children}
        </div>
      )}
    </>
  )
}

/** Children that move because others came or went glide to their new place. Give each a data-key. */
export function useGlide<E extends HTMLElement>(at: unknown): RefObject<E | null> {
  const ref = useRef<E>(null),
    was = useRef(new Map<string, [number, number]>())
  useIsoLayoutEffect(() => {
    const now = new Map<string, [number, number]>()
    for (const el of ref.current?.querySelectorAll<HTMLElement>(":scope > [data-key]") ?? []) {
      const k = el.dataset.key!,
        x = el.offsetLeft,
        y = el.offsetTop,
        old = was.current.get(k)
      now.set(k, [x, y])
      if (reducedMotion() || !was.current.size) continue
      if (!old)
        el.animate(
          [
            { opacity: 0, transform: "scale(.85)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 260, easing: SNAPPY },
        )
      else if (old[0] !== x || old[1] !== y)
        el.animate([{ transform: `translate(${old[0] - x}px, ${old[1] - y}px)` }, { transform: "none" }], {
          duration: 380,
          easing: SNAPPY,
        })
    }
    was.current = now
  }, [at])
  return ref
}
