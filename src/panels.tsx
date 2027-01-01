"use client"

import { useId, useRef, useState, type ReactNode } from "react"
import { reducedMotion, useControlled, useIsoLayoutEffect, useSpring, type SpringApi } from "./core"
import { BackIcon, ChevronIcon, DownIcon, FirstIcon, LastIcon } from "./icons"
import { Joined, rove } from "./join"
import { Fuse } from "./motion"
import { outline, syncSoftness } from "./shape"

const corner = (el: Element | null, fallback: number) =>
  (el && parseFloat(getComputedStyle(el).borderTopLeftRadius)) || fallback

export type Tab = { value: string; label: string; content: ReactNode }
/** The open tab and its panel are one shape, so it is always clear which tab you are in.
 *  A panel is first rendered when it is first opened. Arrow keys move between tabs. */
export function Tabs({
  tabs,
  value,
  defaultValue,
  onValueChange,
  label,
}: {
  tabs: Tab[]
  label?: string
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
}) {
  const [selected, set] = useControlled(value, defaultValue ?? tabs[0]?.value ?? "", onValueChange),
    id = useId()
  const v = tabs.some((t) => t.value === selected) ? selected : (tabs[0]?.value ?? "")
  const seen = useRef(new Set<string>())
  seen.current.add(v)
  const root = useRef<HTMLDivElement>(null),
    list = useRef<HTMLDivElement>(null),
    panel = useRef<HTMLDivElement>(null),
    path = useRef<SVGPathElement>(null),
    born = useRef(false)
  const paint = () => {
    const l = list.current,
      p = panel.current
    if (!l || !p || !path.current) return
    const h = l.offsetHeight,
      left = Math.max(x.get() - l.scrollLeft, 0),
      right = Math.min(x.get() + w.get() - l.scrollLeft, p.offsetWidth),
      tab = l.querySelector("[aria-selected=true]")
    syncSoftness(p)
    path.current.setAttribute(
      "d",
      outline([
        { x: 0, y: h, w: p.offsetWidth, h: p.offsetHeight, r: corner(p, 24), k: 30 },
        ...(right - left > 20
          ? [{ x: left, y: 0, w: right - left, h: h + 30, r: corner(tab, 18), k: 30 }]
          : []),
      ]),
    )
  }
  const x: SpringApi = useSpring(0, () => born.current && paint(), 460, 40),
    w: SpringApi = useSpring(0, () => born.current && paint(), 460, 40)
  const place = (glide: boolean) => {
    const b = list.current?.querySelector<HTMLElement>("[aria-selected=true]")
    if (!b) {
      path.current?.removeAttribute("d")
      return
    }
    born.current = true
    if (glide) {
      x.to(b.offsetLeft)
      w.to(b.offsetWidth)
    } else {
      x.jump(b.offsetLeft)
      w.jump(b.offsetWidth)
    }
    paint()
  }
  const once = useRef(false)
  useIsoLayoutEffect(() => {
    place(once.current)
    once.current = true
  }, [v, tabs])
  useIsoLayoutEffect(() => {
    const ro = new ResizeObserver(() => place(false))
    ro.observe(list.current!)
    for (const tab of list.current!.children) ro.observe(tab)
    const resize = new ResizeObserver(paint)
    resize.observe(panel.current!)
    return () => {
      ro.disconnect()
      resize.disconnect()
    }
  }, [tabs.length])
  return (
    <div ref={root} className="sl-tabs">
      <svg aria-hidden="true">
        <path ref={path} />
      </svg>
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        onScroll={paint}
        onKeyDown={(e) => {
          if (!tabs.length) return
          const dir = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
          const at = tabs.findIndex((t) => t.value === v),
            to = { ArrowRight: at + dir, ArrowLeft: at - dir, Home: 0, End: tabs.length - 1 }[e.key]
          if (to === undefined) return
          e.preventDefault()
          const n = (to + tabs.length) % tabs.length
          set(tabs[n]!.value)
          ;(list.current!.children[n] as HTMLElement).focus()
        }}
      >
        {tabs.map((t) => (
          <button
            type="button"
            role="tab"
            key={t.value}
            id={id + t.value}
            aria-selected={t.value === v}
            aria-controls={id}
            tabIndex={t.value === v ? 0 : -1}
            onClick={() => set(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div ref={panel} role="tabpanel" id={id} aria-labelledby={id + v} tabIndex={0}>
        {tabs.map((t) => (
          <div key={t.value} hidden={t.value !== v} className={t.value === v ? "sl-swap" : undefined}>
            {seen.current.has(t.value) && t.content}
          </div>
        ))}
      </div>
    </div>
  )
}
export function Carousel({
  label,
  children,
  itemWidth = 320,
}: {
  label: string
  children: ReactNode[]
  itemWidth?: number
}) {
  const rail = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLElement>(null)
  const [ends, setEnds] = useState({ start: true, end: false })
  useIsoLayoutEffect(() => {
    const el = rail.current!
    const update = () => {
      const width = el.scrollWidth,
        offset = Math.abs(el.scrollLeft)
      const max = width - el.clientWidth
      const start = offset < 1,
        end = offset >= max - 1
      setEnds((prev) => (prev.start === start && prev.end === end ? prev : { start, end }))
      if (marker.current && width) {
        marker.current.style.width = (el.clientWidth / width) * 100 + "%"
        marker.current.style.marginInlineStart = (Math.min(max, offset) / width) * 100 + "%"
      }
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    el.addEventListener("scroll", update)
    return () => {
      ro.disconnect()
      el.removeEventListener("scroll", update)
    }
  }, [children.length, itemWidth])
  const go = (d: number) => {
    const el = rail.current!,
      first = el.firstElementChild as HTMLElement | null
    if (!first) return
    const w = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap)
    el.scrollBy({
      left: d * w * (getComputedStyle(el).direction === "rtl" ? -1 : 1),
      behavior: reducedMotion() ? "instant" : "smooth",
    })
  }
  return (
    <section aria-label={label} style={{ minWidth: 0 }}>
      <div
        ref={rail}
        className="sl-rail"
        tabIndex={0}
        role="group"
        aria-label={`${label}, scrollable`}
        style={{ "--w": `${itemWidth}px` } as React.CSSProperties}
      >
        {children.map((c, i) => (
          <div key={i}>{c}</div>
        ))}
      </div>
      <div className="sl-group sl-rail-nav">
        <button
          type="button"
          className="sl-btn sl-icon"
          aria-label="Previous"
          disabled={ends.start}
          onClick={() => go(-1)}
        >
          <BackIcon />
        </button>
        <span aria-hidden="true">
          <i ref={marker} />
        </span>
        <button
          type="button"
          className="sl-btn sl-icon"
          aria-label="Next"
          disabled={ends.end}
          onClick={() => go(1)}
        >
          <ChevronIcon />
        </button>
      </div>
    </section>
  )
}
export type NavItem = {
  label: string
  href?: string
  current?: boolean
  links?: { label: string; href: string; hint?: string; current?: boolean }[]
}
export function NavigationMenu({ label, items }: { label: string; items: NavItem[] }) {
  const [on, set] = useState<string | null>(null)
  return (
    <nav aria-label={label}>
      <div className="sl-nav">
        <Fuse one at={on ?? "here"} />
        {items.map((i) =>
          i.links ? (
            <NavGroup
              key={i.label}
              item={i}
              open={on === i.label}
              onOpen={(o) => set((c) => (o ? i.label : c === i.label ? null : c))}
            />
          ) : (
            <a
              key={i.label}
              data-fuse={on === null && !!i.current}
              href={i.href}
              aria-current={i.current ? "page" : undefined}
            >
              {i.label}
            </a>
          ),
        )}
      </div>
    </nav>
  )
}
function NavGroup({ item, open, onOpen }: { item: NavItem; open: boolean; onOpen: (o: boolean) => void }) {
  const ref = useRef<HTMLButtonElement>(null),
    id = useId(),
    face = (
      <>
        {item.label}
        <DownIcon size={15} className="sl-flip" />
      </>
    )
  return (
    <>
      <button
        ref={ref}
        type="button"
        data-fuse={item.links!.some((l) => l.current)}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => onOpen(!open)}
      >
        {face}
      </button>
      <Joined
        open={open}
        onClose={() => onOpen(false)}
        anchor={ref}
        copy={<span className="sl-nav-face">{face}</span>}
        id={id}
        role="group"
        label={item.label}
        focus
      >
        <div className="sl-links" onKeyDown={rove}>
          {item.links!.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={l.current ? "page" : undefined}
              onClick={() => onOpen(false)}
            >
              {l.label}
              {l.hint && <small>{l.hint}</small>}
            </a>
          ))}
        </div>
      </Joined>
    </>
  )
}
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="sl-crumbs">
        {items.map((c, i) => (
          <li key={i}>
            {i < items.length - 1 ? (
              <>
                <a href={c.href}>{c.label}</a>
                <ChevronIcon size={14} />
              </>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
export function Pagination({
  pages,
  page,
  defaultPage = 1,
  onPageChange,
}: {
  pages: number
  page?: number
  defaultPage?: number
  onPageChange?: (p: number) => void
}) {
  const [current, set] = useControlled(page, defaultPage, onPageChange)
  if (pages < 1) return null
  const p = Math.min(pages, Math.max(1, current))

  return (
    <nav aria-label="Pages">
      <div className="sl-pages">
        <button
          type="button"
          className="sl-page"
          aria-label="Page 1"
          title="First page"
          disabled={p === 1}
          onClick={() => set(1)}
        >
          <FirstIcon />
        </button>

        <button
          type="button"
          className="sl-page"
          aria-label="Back a page"
          disabled={p <= 1}
          onClick={() => set(p - 1)}
        >
          <BackIcon />
        </button>

        <label className="sl-jump" title="Drag to jump to a page">
          <i style={{ width: (p / pages) * 100 + "%" }} />
          <span aria-current="page">{p}</span>
          <small>of {pages}</small>
          <input
            type="range"
            aria-label="Page"
            aria-valuetext={p + " of " + pages}
            min={1}
            max={pages}
            value={p}
            onChange={(e) => set(e.target.valueAsNumber)}
          />
        </label>

        <button
          type="button"
          className="sl-page"
          aria-label="Next page"
          disabled={p >= pages}
          onClick={() => set(p + 1)}
        >
          <ChevronIcon />
        </button>
        <button
          type="button"
          className="sl-page"
          aria-label={"Page " + pages}
          title="Last page"
          disabled={p === pages}
          onClick={() => set(pages)}
        >
          <LastIcon />
        </button>
      </div>
    </nav>
  )
}
