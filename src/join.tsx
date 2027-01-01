"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react"
import { clamp, cx, makeSpring } from "./core"
import { outline, syncSoftness, type Blob } from "./shape"

type Spring = ReturnType<typeof makeSpring>
export type JoinedProps = {
  open: boolean
  onClose: () => void
  /** What was pressed. The panel grows out of it and stays attached. */
  anchor: RefObject<HTMLElement | null>
  /** A copy of what the anchor shows, drawn on the shared shape. Leave out when the anchor is a field people keep typing in. */
  copy?: ReactNode
  children: ReactNode
  label?: string
  role?: string
  id?: string
  align?: "start" | "end" | "center"
  /** Same width as the anchor, for fields */ flush?: boolean
  className?: string
  /** Move focus into the panel when it opens */ focus?: boolean
  reserveBelow?: boolean
  tone?: "plain" | "ink"
}
/** A panel and the thing that opened it, drawn as one shape. It sits in the browser's top layer, so nothing clips it,
 *  follows the anchor when the page scrolls, and opens upwards when there is no room below. */
export function Joined({
  open,
  onClose,
  anchor,
  copy,
  children,
  label,
  role,
  id,
  align = "start",
  flush,
  className,
  focus,
  tone = "plain",
  reserveBelow,
}: JoinedProps) {
  const [shown, setShown] = useState(open)
  if (open && !shown) setShown(true)
  const box = useRef<HTMLDivElement>(null),
    panel = useRef<HTMLDivElement>(null),
    face = useRef<HTMLDivElement>(null),
    clip = useRef<HTMLDivElement>(null),
    path = useRef<SVGPathElement>(null)
  const grow = useRef<Spring>(null),
    geo = useRef<{ a: Blob; p: Blob } | null>(null),
    close = useRef(onClose),
    back = useRef<HTMLElement | null>(null)
  useLayoutEffect(() => {
    close.current = onClose
  })

  const draw = () => {
    const g = geo.current,
      t = clamp(grow.current?.get() ?? 0, 0, 1)
    if (!g || !path.current || !clip.current) return
    const { a, p } = g,
      m = (x: number, y: number) => x + (y - x) * t
    const now: Blob = {
      x: m(a.x, p.x),
      y: m(a.y, p.y),
      w: Math.max(m(a.w, p.w), 1),
      h: Math.max(m(a.h, p.h), 1),
      r: m(a.r, p.r),
      k: p.k,
    }
    // The field remains editable. Only flatten its shared edge as the panel grows.
    if (flush && anchor.current)
      anchor.current.style.setProperty("--sl-seam", Math.max(0, a.r - t * p.h) + "px")
    const d = flush
      ? outline([
          {
            x: a.x,
            y: Math.min(a.y, now.y),
            w: a.w,
            h: Math.max(a.y + a.h, now.y + now.h) - Math.min(a.y, now.y),
            r: a.r,
            k: 0,
          },
        ])
      : copy === null
        ? outline([now])
        : outline([a, now])
    path.current.setAttribute("d", d)
    clip.current.style.clipPath = `path("${d}")`
    if (panel.current) panel.current.style.opacity = String(clamp((t - 0.25) / 0.5, 0, 1))
  }
  const place = (r: DOMRect) => {
    const at = anchor.current,
      b = box.current,
      el = panel.current
    if (!at || !b || !el) return
    const gap = flush ? 0 : copy === null ? 4 : 2,
      W = document.documentElement.clientWidth,
      viewport = window.visualViewport,
      top = viewport?.offsetTop ?? 0,
      H = top + (viewport?.height ?? innerHeight),
      pad = 10
    if (r.bottom < top || r.top > H || r.right < 0 || r.left > W) {
      if (b.dataset.open === "true") close.current()
      return
    }
    el.style.removeProperty("--sl-room")
    el.style.width = flush ? `${r.width}px` : ""
    const below = H - r.bottom - gap - pad,
      above = r.top - top - gap - pad,
      want = el.scrollHeight,
      up = below < Math.min(want, 440) && above > below
    el.style.setProperty("--sl-room", clamp(up ? above : below, 0, 440) + "px")
    b.dataset.side = up ? "above" : "below"
    if (flush) at.dataset.join = b.dataset.side
    const { width: w, height: h } = el.getBoundingClientRect()
    if (reserveBelow && b.dataset.open === "true")
      at.parentElement?.style.setProperty("--sl-spread", up ? "0px" : h + gap + 4 + "px")
    const rightAligned = (align === "end") !== (getComputedStyle(at).direction === "rtl")
    const x = flush
        ? r.left
        : clamp(
            align === "center" ? r.left + r.width / 2 - w / 2 : rightAligned ? r.right - w : r.left,
            pad,
            Math.max(pad, W - w - pad),
          ),
      y = up ? r.top - gap - h : r.bottom + gap
    const ox = Math.min(r.left, x) - 24,
      oy = Math.min(r.top, y) - 24
    b.style.left = `${ox}px`
    b.style.top = `${oy}px`
    b.style.width = `${Math.max(r.right, x + w) - ox + 24}px`
    b.style.height = `${Math.max(r.bottom, y + h) - oy + 24}px`
    el.style.left = `${x - ox}px`
    el.style.top = `${y - oy}px`
    if (face.current)
      Object.assign(face.current.style, {
        left: `${r.left - ox}px`,
        top: `${r.top - oy}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        fontSize: getComputedStyle(at).fontSize,
        fontWeight: getComputedStyle(at).fontWeight,
        letterSpacing: getComputedStyle(at).letterSpacing,
      })
    syncSoftness(at)
    const style = getComputedStyle(at)
    const radius = Math.min(
      parseFloat(up ? style.borderBottomLeftRadius : style.borderTopLeftRadius) || 18,
      r.height / 2,
    )
    const panelRadius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 22
    geo.current = {
      a: { x: r.left - ox, y: r.top - oy, w: r.width, h: r.height, r: radius, k: 34 },
      p: { x: x - ox, y: y - oy, w, h, r: panelRadius, k: 30 },
    }
    draw()
  }
  useLayoutEffect(() => {
    if (!shown || !anchor.current) return
    const el = box.current!,
      trigger = anchor.current!
    el.showPopover?.()
    grow.current = makeSpring(0, draw, 600, 47, () => {
      if (grow.current?.get() === 0) setShown(false)
    })
    // A trigger can move without resizing during a fold, drag or sentence reflow.
    let rect = trigger.getBoundingClientRect()
    place(rect)
    let frame = 0,
      dirty = false
    const invalidate = () => {
      dirty = true
    }
    const follow = () => {
      const next = trigger.getBoundingClientRect()
      if (
        dirty ||
        rect.x !== next.x ||
        rect.y !== next.y ||
        rect.width !== next.width ||
        rect.height !== next.height
      ) {
        rect = next
        dirty = false
        place(rect)
      }
      frame = requestAnimationFrame(follow)
    }
    frame = requestAnimationFrame(follow)
    const ro = new ResizeObserver(invalidate)
    ro.observe(panel.current!)
    window.visualViewport?.addEventListener("resize", invalidate)
    window.visualViewport?.addEventListener("scroll", invalidate)
    window.addEventListener("resize", invalidate)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.visualViewport?.removeEventListener("resize", invalidate)
      window.visualViewport?.removeEventListener("scroll", invalidate)
      window.removeEventListener("resize", invalidate)
      if (reserveBelow) trigger.parentElement?.style.removeProperty("--sl-spread")
      if (flush) {
        delete trigger.dataset.join
        trigger.style.removeProperty("--sl-seam")
      }
      grow.current?.end()
      grow.current = null
      if (el.isConnected) el.hidePopover?.()
    }
  }, [shown])
  useLayoutEffect(() => {
    if (reserveBelow) {
      const slot = anchor.current?.parentElement
      if (!open) slot?.style.removeProperty("--sl-spread")
      else if (geo.current && box.current?.dataset.side === "below")
        slot?.style.setProperty("--sl-spread", geo.current.p.h + 6 + "px")
    }
    grow.current?.tune(open ? 600 : 760, open ? 47 : 52)
    grow.current?.to(open ? 1 : 0)
    const el = panel.current,
      find = (q: string) => el?.querySelector<HTMLElement>(q)
    if (open && focus && el && !el.contains(document.activeElement)) {
      back.current = anchor.current?.matches("button,a,input")
        ? anchor.current
        : (document.activeElement as HTMLElement)
      ;(
        find("[data-autofocus], [data-d][tabindex='0'], [aria-selected=true]:is(button, a):not(:disabled)") ??
        find("button:not(:disabled), a[href], input:not(:disabled), [tabindex='0']")
      )?.focus({ preventScroll: true })
      const current = document.activeElement
      if (current instanceof HTMLElement && el.contains(current) && el.scrollHeight > el.clientHeight) {
        el.scrollTop = current.offsetTop - (el.clientHeight - current.offsetHeight) / 2
      }
    }
    // focus never falls off the page when the panel goes away
    if (!open && back.current) {
      if (box.current?.contains(document.activeElement) || document.activeElement === document.body)
        back.current.focus({ preventScroll: true })
      back.current = null
    }
  }, [open, shown, focus])
  useEffect(() => {
    if (!open) return
    const out = (e: PointerEvent | FocusEvent) => {
      const t = e.target as Node
      if (!anchor.current?.contains(t) && !box.current?.contains(t)) close.current()
    }
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest("[data-escape-local]")) return
      if (e.key !== "Escape" || e.defaultPrevented || box.current?.querySelector(".sl-join[data-open=true]"))
        return
      e.preventDefault()
      e.stopPropagation()
      close.current()
      ;(
        back.current ??
        (anchor.current?.matches("button, a, input")
          ? anchor.current
          : (anchor.current?.querySelector<HTMLElement>("input:not([type=hidden])") ??
            anchor.current?.querySelector<HTMLElement>("button")))
      )?.focus({ preventScroll: true })
    }
    addEventListener("focusin", out, true)
    addEventListener("pointerdown", out, true)
    addEventListener("keydown", key, true)
    return () => {
      removeEventListener("focusin", out, true)
      removeEventListener("pointerdown", out, true)
      removeEventListener("keydown", key, true)
    }
  }, [open, anchor])
  if (!shown) return null
  return (
    <div
      ref={box}
      popover="manual"
      className="sl-join"
      data-open={open}
      data-flush={flush || undefined}
      data-tone={tone}
    >
      <svg aria-hidden="true">
        <path ref={path} />
      </svg>
      <div ref={clip} className="sl-join-clip">
        {copy !== undefined && (
          <div
            ref={face}
            className="sl-join-face"
            aria-hidden="true"
            onPointerDown={(e) => e.preventDefault()}
            onClick={onClose}
          >
            {copy}
          </div>
        )}
        <div
          ref={panel}
          id={id}
          role={role}
          aria-label={label}
          className={cx("sl-join-panel", className)}
          inert={!open}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

/** Up, down, Home and End move between the items of a menu or list. */
export const rove = (e: KeyboardEvent<HTMLElement>, pick = "button:not(:disabled), a[href]") => {
  const all = [...e.currentTarget.querySelectorAll<HTMLElement>(pick)],
    at = all.indexOf(document.activeElement as HTMLElement)
  const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: all.length - 1 }[e.key]
  if (to === undefined || !all.length) return
  e.preventDefault()
  all[(to + all.length) % all.length]!.focus()
}
