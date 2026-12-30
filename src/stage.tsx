"use client"
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react"
import { createPortal } from "react-dom"
import { BackIcon, CloseIcon, SidebarIcon } from "./icons"
import { Fuse } from "./motion"
import { clamp, cx, useControlled, useIsoLayoutEffect, useSpring } from "./core"

type Kind = "dialog" | "sheet" | "drawer"
type Entry = { id: string; kind: Kind; title: string; close: () => void }
const Ctx = createContext<{
  slot: HTMLElement | null
  main: RefObject<HTMLDivElement | null>
  stack: Entry[]
  put: (e: Entry) => void
  drop: (id: string) => void
} | null>(null)

/** Wrap your main area in one Stage. A dialog slides in and the page steps back into a slim named card beside it.
 *  Sheets and drawers share the room, so both sides stay usable. Every panel can be dragged away by its header. */
export function Stage({
  title,
  children,
  className,
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  const [stack, setStack] = useState<Entry[]>([])
  const main = useRef<HTMLDivElement>(null)
  const put = useCallback(
    (e: Entry) =>
      setStack((s) => (s.some((x) => x.id === e.id) ? s.map((x) => (x.id === e.id ? e : x)) : [...s, e])),
    [],
  )
  const drop = useCallback((id: string) => setStack((s) => s.filter((x) => x.id !== id)), [])
  const dialogs = stack.filter((e) => e.kind === "dialog")
  const beside = dialogs.length ? undefined : stack.at(-1)
  const ctx = useMemo(() => ({ slot, main, stack, put, drop }), [slot, stack, put, drop])
  return (
    <Ctx value={ctx}>
      <div
        className={cx("sl-stage", className)}
        data-beside={beside?.kind === "sheet" ? "end" : beside?.kind === "drawer" ? "bottom" : undefined}
      >
        <div ref={main} className="sl-stage-main" inert={dialogs.length > 0}>
          {children}
        </div>
        <div ref={setSlot} style={{ display: "contents" }} />
        {dialogs.map((d, i) => {
          const name = i ? dialogs[i - 1]!.title : title
          return (
            <button
              type="button"
              key={d.id}
              className="sl-spine"
              data-at={i}
              style={{ "--at": i, zIndex: 20 + i * 2 + 1 } as React.CSSProperties}
              onClick={() => {
                for (const e of [...dialogs].reverse().slice(0, dialogs.length - i)) e.close()
              }}
              aria-label={`Back to ${name}`}
            >
              <BackIcon size={16} />
              <span>{name}</span>
            </button>
          )
        })}
      </div>
    </Ctx>
  )
}

export type PanelProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  children: ReactNode
  actions?: ReactNode
}
function Panel({ kind, open, onOpenChange, title, children, actions }: PanelProps & { kind: Kind }) {
  const ctx = use(Ctx)
  if (!ctx) throw new Error(`Slat: put <${kind[0]!.toUpperCase() + kind.slice(1)}> inside a <Stage>.`)
  const { slot, main, stack, put, drop } = ctx
  const id = useId()
  const [shown, setShown] = useState(open)
  const change = useRef(onOpenChange)
  useIsoLayoutEffect(() => {
    change.current = onOpenChange
  })
  useIsoLayoutEffect(() => {
    if (open) {
      setShown(true)
      put({ id, kind, title, close: () => change.current(false) })
    } else drop(id)
  }, [open, id, kind, title, put, drop])
  useIsoLayoutEffect(() => () => drop(id), [id, drop])
  if (!shown || !slot) return null
  const dialogs = stack.filter((e) => e.kind === "dialog"),
    depth = dialogs.findIndex((e) => e.id === id)
  const covered = open && dialogs.length > 0 && dialogs.at(-1)!.id !== id
  return createPortal(
    <Body
      {...{ id, kind, open, title, actions, covered, depth, main }}
      close={() => change.current(false)}
      gone={() => setShown(false)}
    >
      {children}
    </Body>,
    slot,
  )
}
function Body({
  id,
  kind,
  open,
  title,
  actions,
  covered,
  depth,
  main,
  close,
  gone,
  children,
}: {
  id: string
  kind: Kind
  open: boolean
  title: string
  actions?: ReactNode
  covered: boolean
  depth: number
  main: RefObject<HTMLDivElement | null>
  close: () => void
  gone: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null),
    back = useRef<Element | null>(null),
    at = useRef(Math.max(depth, 0)),
    below = useRef<HTMLElement | null>(null)
  if (depth >= 0) at.current = depth
  const wasOpen = useRef<boolean | null>(null)
  const drag = useRef<{ from: number; t: number; last: number; v: number; on: boolean } | null>(null)
  // 0 is open, 1 is away. The surface underneath follows the same number, so dragging moves both together.
  const paint = (x: number) => {
    const el = ref.current
    if (!el) return
    const spine =
      kind === "dialog" &&
      el.closest(".sl-stage")?.querySelector<HTMLElement>(`:scope > .sl-spine[data-at="${at.current}"]`)
    if (spine) spine.style.opacity = String(clamp((0.35 - x) / 0.35, 0, 1))
    const sign = getComputedStyle(el).direction === "rtl" ? -1 : 1,
      away = `calc(${x * 100}% + ${x * 56}px)`,
      back = `calc(${x * -100}% - ${x * 56}px)`
    el.style.transform =
      Math.abs(x) < 0.0005
        ? "none"
        : kind === "drawer"
          ? `translateY(${away})`
          : `translateX(${sign > 0 ? away : back})`
    const u = below.current
    if (u) {
      const p = clamp(1 - x, 0, 1)
      u.style.opacity = p > 0.999 ? "0" : String(1 - p * p)
      u.style.transform = p < 0.001 ? "" : `translateX(${-28 * p * sign}px) scale(${1 - 0.05 * p})`
    }
  }
  const s = useSpring(1, paint, 300, 31, () => {
    if (s.get() === 1 && wasOpen.current === false) gone()
  })
  useIsoLayoutEffect(() => {
    if (open) {
      if (kind === "dialog")
        below.current =
          ref.current!.parentElement!.querySelector<HTMLElement>(
            `:scope > [data-depth="${at.current - 1}"]`,
          ) ?? main.current
      if (!ref.current!.contains(document.activeElement)) back.current = document.activeElement
      wasOpen.current = true
      s.to(0)
      const el = ref.current!
      ;(el.querySelector<HTMLElement>("[data-autofocus]") ?? el).focus({ preventScroll: true })
    } else {
      wasOpen.current = false
      s.to(1)
      drag.current = null
      const panel = ref.current
      const target = back.current
      // Wait for Stage to clear inert, including when motion is disabled.
      queueMicrotask(() => {
        if (wasOpen.current || !(target instanceof HTMLElement) || !target.isConnected) return
        const current = document.activeElement
        if (current === document.body || panel?.contains(current) || current?.closest(".sl-spine"))
          target.focus({ preventScroll: true })
      })
    }
  }, [open, s])
  useIsoLayoutEffect(() => paint(s.get()), [depth]) // its spine has just been added or removed
  useIsoLayoutEffect(
    () => () => {
      const u = below.current
      if (u) {
        u.style.opacity = ""
        u.style.transform = ""
      }
    },
    [],
  )
  const key = (e: KeyboardEvent) => {
    if (e.key === "Escape" && !e.defaultPrevented) {
      e.stopPropagation()
      close()
    }
  }
  const pos = (e: PointerEvent) =>
    kind === "drawer" ? e.clientY : e.clientX * (getComputedStyle(ref.current!).direction === "rtl" ? -1 : 1)
  const size = () => (kind === "drawer" ? ref.current!.offsetHeight : ref.current!.offsetWidth)
  const end = (e: PointerEvent) => {
    const d = drag.current
    drag.current = null
    if (!d?.on) return
    const v = e.timeStamp - d.t > 80 ? 0 : d.v,
      x = s.get()
    s.kick(v / size())
    if (x > 0.35 || v > 650) close()
    else s.to(0)
  }
  return (
    <section
      ref={ref}
      role="dialog"
      aria-labelledby={id}
      tabIndex={-1}
      inert={covered || !open}
      className="sl-panel"
      data-kind={kind}
      data-depth={kind === "dialog" ? at.current : undefined}
      onKeyDown={key}
      style={
        {
          "--at": kind === "dialog" ? at.current + 1 : 0,
          zIndex: kind === "dialog" ? 20 + at.current * 2 : 10,
          outline: 0,
        } as React.CSSProperties
      }
    >
      <header
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary || (e.target as HTMLElement).closest("button, a, input")) return
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = { from: pos(e), t: e.timeStamp, last: pos(e), v: 0, on: false }
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d) return
          const p = pos(e),
            dt = Math.max(e.timeStamp - d.t, 1)
          d.v = d.v * 0.5 + ((p - d.last) / dt) * 1000 * 0.5
          d.last = p
          d.t = e.timeStamp
          if (!d.on && Math.abs(p - d.from) < 5) return
          d.on = true
          const m = (p - d.from) / size()
          s.jump(m < 0 ? m * 0.12 : m)
        }}
        onPointerUp={end}
        onPointerCancel={() => {
          drag.current = null
          s.to(0)
        }}
      >
        <i className="sl-grab" aria-hidden />
        <button
          type="button"
          className="sl-btn sl-icon sl-back"
          data-tone="quiet"
          aria-label="Back"
          onClick={close}
        >
          <BackIcon />
        </button>
        <h2 id={id}>{title}</h2>
        {actions}
        <button type="button" className="sl-btn sl-icon sl-close" aria-label="Close" onClick={close}>
          <CloseIcon size={16} />
        </button>
      </header>
      <div className="sl-panel-body">{children}</div>
    </section>
  )
}
export const Dialog = (p: PanelProps) => <Panel {...p} kind="dialog" />
export const Sheet = (p: PanelProps) => <Panel {...p} kind="sheet" />
export const Drawer = (p: PanelProps) => <Panel {...p} kind="drawer" />

export type SideLink = {
  label: string
  href: string
  icon?: ReactNode
  badge?: ReactNode
  current?: boolean
  onClick?: ComponentProps<"a">["onClick"]
}
export function Sidebar({
  label,
  groups,
  folded,
  defaultFolded = false,
  onFoldedChange,
}: {
  label: string
  groups: { label?: string; items: SideLink[] }[]
  folded?: boolean
  defaultFolded?: boolean
  onFoldedChange?: (f: boolean) => void
}) {
  const [f, set] = useControlled(folded, defaultFolded, onFoldedChange)
  const here = groups.flatMap((g) => g.items).find((l) => l.current)?.href
  return (
    <nav className="sl-side" aria-label={label} data-folded={f}>
      <Fuse one at={here} />
      <button
        type="button"
        className="sl-side-fold"
        aria-expanded={!f}
        aria-label={f ? "Widen sidebar" : "Fold sidebar"}
        onClick={() => set(!f)}
      >
        <i aria-hidden>
          <SidebarIcon size={20} />
        </i>
      </button>
      {groups.map((g, i) => (
        <div key={i}>
          {g.label && <h3>{g.label}</h3>}
          {g.items.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-fuse={!!l.current}
              title={f ? l.label : undefined}
              aria-current={l.current ? "page" : undefined}
              aria-label={f ? l.label : undefined}
              onClick={l.onClick}
            >
              <i aria-hidden>{l.icon ?? l.label.slice(0, 1)}</i>
              <span>{l.label}</span>
              {l.badge && <small>{l.badge}</small>}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}
/** Two panes with a bar you can drag, or move with the arrow keys. `value` is the first pane's share, in percent. */
export function Resizable({
  label,
  start,
  end,
  value,
  defaultValue = 50,
  min = 15,
  max = 85,
  onValueChange,
}: {
  label: string
  start: ReactNode
  end: ReactNode
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  onValueChange?: (v: number) => void
}) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  const root = useRef<HTMLDivElement>(null)
  return (
    <div ref={root} className="sl-split" style={{ "--at": `${v}%` } as React.CSSProperties}>
      <div>{start}</div>
      <div
        role="separator"
        tabIndex={0}
        aria-label={label}
        aria-orientation="vertical"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={Math.round(v)}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const r = root.current!.getBoundingClientRect()
          let p = ((e.clientX - r.left) / r.width) * 100
          if (getComputedStyle(root.current!).direction === "rtl") p = 100 - p
          set(clamp(p, min, max))
        }}
        onKeyDown={(e) => {
          const step = getComputedStyle(e.currentTarget).direction === "rtl" ? -2 : 2
          const d = { ArrowLeft: -step, ArrowRight: step, Home: -100, End: 100 }[e.key]
          if (d) {
            e.preventDefault()
            set(clamp(v + d, min, max))
          }
        }}
      />
      <div>{end}</div>
    </div>
  )
}
/** Calls `run` on Ctrl or Cmd plus a key. */
export function useHotkey(key: string, run: () => void) {
  const r = useRef(run)
  useIsoLayoutEffect(() => {
    r.current = run
  })
  useEffect(() => {
    const f = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === key) {
        e.preventDefault()
        r.current()
      }
    }
    addEventListener("keydown", f)
    return () => removeEventListener("keydown", f)
  }, [key])
}
