"use client"

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react"
import { cx, reducedMotion, useControlled, useIsoLayoutEffect } from "./core"
import { ChevronIcon, GripIcon } from "./icons"
import { SNAPPY } from "./motion"
import { Badge, type TagColor } from "./show"

/** Take `id` out of wherever it is and put it into `lists[list]` at `index`, counted without `id` itself. */
export function carry(lists: readonly string[][], id: string, list: number, index: number): string[][] {
  return lists.map((l, i) => {
    const rest = l.filter((x) => x !== id)
    if (i === list) rest.splice(Math.max(0, Math.min(index, rest.length)), 0, id)
    return rest
  })
}
const find = (lists: readonly string[][], id: string) => {
  const list = lists.findIndex((l) => l.includes(id))
  return { list, index: list < 0 ? -1 : lists[list]!.indexOf(id) }
}

/** Pick things up and put them down, in one list or between several, with a pointer or the keyboard.
 *  What you hold floats in the top layer, so nothing clips it. The rest make room and glide.
 *  `onMove` runs once, when the thing is put down somewhere new. */
export function useCarry<E extends HTMLElement>({
  lists,
  onMove,
  name,
  place = (_, index, count) => `position ${index + 1} of ${count}`,
}: {
  lists: readonly string[][]
  onMove: (lists: string[][], id: string) => void
  /** What to call an item when reading out a move */
  name: (id: string) => string
  /** How to say where it is */
  place?: (list: number, index: number, count: number) => string
}) {
  const root = useRef<E>(null)
  const [held, setHeld] = useState<{ id: string; lists: string[][]; by: "pointer" | "keys" } | null>(null)
  const [said, say] = useState("")
  const now = held?.lists ?? lists
  const latest = useRef({ held, lists, onMove })
  const stop = useRef<(() => void) | null>(null)
  const before = useRef<Map<string, DOMRect>>(new Map())
  const refocus = useRef<string | null>(null)
  const order = now.map((l) => l.join("\u0000")).join("\u0001")

  const items = () => [...(root.current?.querySelectorAll<HTMLElement>("[data-carry]") ?? [])]
  const note = () => {
    before.current = new Map(items().map((el) => [el.dataset.carry!, el.getBoundingClientRect()]))
  }
  const change = (next: typeof held) => {
    note()
    latest.current.held = next
    setHeld(next)
  }
  useIsoLayoutEffect(() => {
    latest.current = { held, lists, onMove }
  })
  // everything that had to move glides from where it was
  useIsoLayoutEffect(() => {
    const was = before.current
    if (was.size && !reducedMotion())
      for (const el of items()) {
        const a = was.get(el.dataset.carry!)
        if (!a || el.dataset.held === "pointer") continue
        for (const old of el.getAnimations()) if (old.id === "carry") old.cancel()
        const b = el.getBoundingClientRect()
        if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) < 1) continue
        el.animate([{ transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)` }, { transform: "none" }], {
          id: "carry",
          duration: 260,
          easing: SNAPPY,
        })
      }
    before.current = new Map()
    // a move to another list mounts a new element, so hand the focus back
    if (refocus.current) {
      const id = refocus.current
      refocus.current = null
      root.current
        ?.querySelector<HTMLElement>(`[data-carry-handle="${CSS.escape(id)}"]`)
        ?.focus({ preventScroll: false })
    }
  }, [order, held?.id])
  useEffect(() => () => stop.current?.(), [])

  const settle = (keep: boolean) => {
    const h = latest.current.held
    if (!h) return
    const { lists: was, onMove: done } = latest.current
    const moved = keep && h.lists.some((l, i) => l.join("\u0000") !== was[i]?.join("\u0000"))
    const at = find(keep ? h.lists : was, h.id)
    say(
      `${name(h.id)} ${keep ? "put down" : "put back"}, ${place(at.list, at.index, (keep ? h.lists : was)[at.list]?.length ?? 0)}.`,
    )
    change(null)
    if (moved) done(h.lists, h.id)
  }

  const grab = (id: string, e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0 || !e.isPrimary || latest.current.held) return
    const el = (e.target as Element).closest<HTMLElement>("[data-carry]")
    if (!el) return
    const sx = e.clientX,
      sy = e.clientY,
      pointer = e.pointerId
    let ghost: HTMLElement | null = null
    let from = el.getBoundingClientRect(),
      x = sx,
      y = sy,
      frame = 0
    const lift = () => {
      from = el.getBoundingClientRect()
      ghost = el.cloneNode(true) as HTMLElement
      ghost.removeAttribute("data-carry")
      ghost.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"))
      ghost.setAttribute("aria-hidden", "true")
      ghost.setAttribute("popover", "manual")
      ghost.inert = true
      ghost.classList.add("sl-carried")
      Object.assign(ghost.style, { width: from.width + "px", height: from.height + "px" })
      root.current!.append(ghost)
      ghost.showPopover?.()
      change({ id, lists: latest.current.lists.map((l) => [...l]), by: "pointer" })
    }
    const track = () => {
      frame = 0
      const h = latest.current.held
      if (!h || !ghost) return
      const gx = from.x + x - sx,
        gy = from.y + y - sy
      ghost.style.transform = `translate(${gx}px, ${gy}px) rotate(${Math.max(-2, Math.min(2, (x - sx) / 60))}deg)`
      // Measure as if the held item were not there. The answer then depends on the pointer alone, so it never flickers.
      const homes = [...root.current!.querySelectorAll<HTMLElement>("[data-carry-list]")]
      let best = -1,
        near = Infinity
      homes.forEach((home, i) => {
        const r = home.getBoundingClientRect(),
          far = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom) / 4)
        if (far < near) {
          near = far
          best = i
        }
      })
      const home = homes[best]
      if (!home) return
      const list = Number(home.dataset.carryList),
        top = home.getBoundingClientRect().top - home.scrollTop,
        gap = parseFloat(getComputedStyle(home).rowGap) || 0
      let skip = 0,
        index = 0
      for (const other of home.querySelectorAll<HTMLElement>(":scope > [data-carry]")) {
        if (other.dataset.carry === id) {
          skip = other.offsetHeight + gap
          continue
        }
        if (gy > top + other.offsetTop - skip + other.offsetHeight / 2) index++
      }
      const at = find(h.lists, id)
      if (at.list !== list || at.index !== index) change({ ...h, lists: carry(h.lists, id, list, index) })
      // near an edge, the list scrolls
      const r = home.getBoundingClientRect()
      const pull = y < r.top + 28 ? -8 : y > r.bottom - 28 ? 8 : 0
      if (pull && home.scrollHeight > home.clientHeight) {
        const was = home.scrollTop
        home.scrollTop += pull
        if (home.scrollTop !== was) ask()
      }
    }
    const ask = () => {
      frame ||= requestAnimationFrame(track)
    }
    const move = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointer) return
      x = ev.clientX
      y = ev.clientY
      if (!ghost) {
        if (Math.hypot(x - sx, y - sy) < 4) return
        lift()
      }
      ask()
    }
    const end = (keep: boolean) => {
      stop.current = null
      cancelAnimationFrame(frame)
      removeEventListener("pointermove", move)
      removeEventListener("pointerup", up)
      removeEventListener("pointercancel", cancel)
      removeEventListener("keydown", key, true)
      if (!ghost) return
      const g = ghost
      settle(keep)
      // fly to the place it was given, then let the real one show
      requestAnimationFrame(() => {
        const to = root.current?.querySelector(`[data-carry="${CSS.escape(id)}"]`)?.getBoundingClientRect()
        if (!to || reducedMotion()) return g.remove()
        const a = g.animate([{}, { transform: `translate(${to.x}px, ${to.y}px)`, boxShadow: "none" }], {
          duration: 160,
          easing: "ease-out",
        })
        a.onfinish = a.oncancel = () => g.remove()
      })
    }
    const up = (ev: globalThis.PointerEvent) => ev.pointerId === pointer && end(true)
    const cancel = (ev: globalThis.PointerEvent) => ev.pointerId === pointer && end(false)
    const key = (ev: globalThis.KeyboardEvent) => {
      if (ev.key !== "Escape") return
      ev.preventDefault()
      ev.stopPropagation()
      end(false)
    }
    addEventListener("pointermove", move)
    addEventListener("pointerup", up)
    addEventListener("pointercancel", cancel)
    addEventListener("keydown", key, true)
    stop.current = () => {
      end(false)
      ghost?.remove()
    }
  }

  const keys = (id: string, e: KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return
    const h = latest.current.held
    if (!h) {
      if (e.key !== " " && e.key !== "Enter") return
      e.preventDefault()
      const at = find(latest.current.lists, id)
      change({ id, lists: latest.current.lists.map((l) => [...l]), by: "keys" })
      say(
        `${name(id)} picked up, ${place(at.list, at.index, lists[at.list]?.length ?? 0)}. Arrow keys move it, Space puts it down, Escape puts it back.`,
      )
      return
    }
    if (h.by !== "keys") return
    if (e.key === "Tab") return settle(true)
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
    const step = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-rtl, 0], ArrowRight: [rtl, 0] }[e.key]
    if (step) {
      e.preventDefault()
      const at = find(h.lists, id),
        list = Math.max(0, Math.min(h.lists.length - 1, at.list + step[0]!))
      const next = carry(h.lists, id, list, Math.max(0, at.index + step[1]!)),
        to = find(next, id)
      if (to.list === at.list && to.index === at.index) return
      refocus.current = id
      change({ ...h, lists: next })
      say(`${name(id)}, ${place(to.list, to.index, next[to.list]!.length)}.`)
    } else if (e.key === " " || e.key === "Enter" || e.key === "Escape") {
      e.preventDefault()
      e.stopPropagation()
      refocus.current = id
      settle(e.key !== "Escape")
    }
  }
  return {
    /** Put this on the element around every list */
    root,
    /** The order to draw right now, including the move in progress */
    lists: now,
    held: held?.id,
    /** Spread on each list. Its items must be direct children. */
    list: (i: number) => ({ "data-carry-list": i }),
    /** Spread on each item */
    item: (id: string) => ({ "data-carry": id, "data-held": held?.id === id ? held.by : undefined }),
    /** Spread on the button, or the item itself, that picks it up */
    handle: (id: string) => ({
      "data-carry-handle": id,
      "aria-pressed": held?.id === id,
      onPointerDown: (e: PointerEvent<HTMLElement>) => grab(id, e),
      onKeyDown: (e: KeyboardEvent<HTMLElement>) => keys(id, e),
    }),
    /** Render this once inside the root, so moves are read out */
    status: (
      <div className="sl-vh" role="status">
        {said}
      </div>
    ),
  }
}

export type ArrangeItem = { id: string; label: string; content?: ReactNode; end?: ReactNode }
/** A list people put in their own order. Drag the grip, or press Space on it and use the arrow keys. */
export function Arrange({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  numbered,
}: {
  label: string
  items: ArrangeItem[]
  /** Ids, in order */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (ids: string[]) => void
  /** Show each place, for a ranking */
  numbered?: boolean
}) {
  const [raw, set] = useControlled(value, defaultValue ?? items.map((i) => i.id), onValueChange)
  const by = new Map(items.map((i) => [i.id, i]))
  // an item added since is not lost: it joins the end
  const ids = [...raw.filter((id) => by.has(id)), ...items.map((i) => i.id).filter((id) => !raw.includes(id))]
  const c = useCarry<HTMLDivElement>({
    lists: [ids],
    onMove: ([next]) => set(next!),
    name: (id) => by.get(id)?.label ?? id,
  })
  return (
    <div ref={c.root} className="sl-arrange">
      <ol aria-label={label} {...c.list(0)}>
        {c.lists[0]!.map((id, i) => {
          const item = by.get(id)!
          return (
            <li key={id} {...c.item(id)}>
              <button type="button" className="sl-grip" aria-label={`Move ${item.label}`} {...c.handle(id)}>
                <GripIcon size={16} />
              </button>
              {numbered && <b aria-hidden>{i + 1}</b>}
              <div>{item.content ?? item.label}</div>
              {item.end}
            </li>
          )
        })}
      </ol>
      {c.status}
    </div>
  )
}

export type BoardColumn = { id: string; label: string; color?: TagColor; items: string[] }
/** Cards in named columns. Drag a card, or focus it, press Space and use all four arrow keys. */
export function Board({
  label,
  columns,
  onColumnsChange,
  card,
  name,
  onOpen,
  add,
}: {
  label: string
  columns: BoardColumn[]
  onColumnsChange: (columns: BoardColumn[], moved: string) => void
  card: (id: string) => ReactNode
  /** What a card is called when it is read out */
  name: (id: string) => string
  /** A click or Enter that is not a move */
  onOpen?: (id: string) => void
  /** Shows an add button at the foot of each column */
  add?: { label: string; run: (column: string) => void }
}) {
  const c = useCarry<HTMLDivElement>({
    lists: columns.map((x) => x.items),
    onMove: (lists, id) =>
      onColumnsChange(
        columns.map((x, i) => ({ ...x, items: lists[i]! })),
        id,
      ),
    name,
    place: (list, index, count) => `${columns[list]?.label}, ${index + 1} of ${count}`,
  })
  const moved = useRef(false)
  const id = useId()
  return (
    <div ref={c.root} className="sl-board" role="group" aria-label={label}>
      {columns.map((col, i) => (
        <section key={col.id} data-color={col.color} aria-labelledby={id + i}>
          <header>
            <h3 id={id + i}>
              <Badge color={col.color ?? "gray"} dot>
                {col.label}
              </Badge>
            </h3>
            <span>{c.lists[i]!.length}</span>
          </header>
          <ul {...c.list(i)}>
            {c.lists[i]!.map((k) => {
              const h = c.handle(k)
              return (
                <li key={k} {...c.item(k)}>
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={name(k)}
                    aria-roledescription="card"
                    {...h}
                    aria-pressed={undefined}
                    onPointerDown={(e) => {
                      if ((e.target as Element).closest("a, button, input")) return
                      moved.current = false
                      h.onPointerDown(e)
                    }}
                    onPointerMove={() => {
                      if (c.held) moved.current = true
                    }}
                    onClick={() => {
                      if (!moved.current && !c.held) onOpen?.(k)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !c.held && onOpen && e.target === e.currentTarget) {
                        e.preventDefault()
                        onOpen(k)
                      } else h.onKeyDown(e)
                    }}
                  >
                    {card(k)}
                  </div>
                </li>
              )
            })}
          </ul>
          {add && (
            <button type="button" className="sl-board-add" onClick={() => add.run(col.id)}>
              + {add.label}
            </button>
          )}
        </section>
      ))}
      {c.status}
    </div>
  )
}

export type TreeItem = {
  id: string
  label: string
  icon?: ReactNode
  children?: TreeItem[]
  /** Buttons that show when the row is pointed at or focused. Keep the same actions reachable elsewhere. */
  actions?: ReactNode
}
/** Pages inside pages. One Tab stop; the arrow keys walk, open and close. */
export function Tree({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen = [],
  onOpenChange,
}: {
  label: string
  items: TreeItem[]
  /** The item you are on */
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  open?: string[]
  defaultOpen?: string[]
  onOpenChange?: (ids: string[]) => void
}) {
  const [at, go] = useControlled<string | undefined>(
    value,
    defaultValue,
    onValueChange as (v?: string) => void,
  )
  const [opened, setOpened] = useControlled(open, defaultOpen, onOpenChange)
  const [cursor, point] = useState<string>()
  const root = useRef<HTMLDivElement>(null)
  type Row = { item: TreeItem; depth: number; up?: string; n: number; of: number }
  const rows: Row[] = []
  const walk = (list: TreeItem[], depth: number, up?: string) =>
    list.forEach((item, i) => {
      rows.push({ item, depth, up, n: i + 1, of: list.length })
      if (item.children?.length && opened.includes(item.id)) walk(item.children, depth + 1, item.id)
    })
  walk(items, 0)
  const has = (id?: string) => id !== undefined && rows.some((r) => r.item.id === id)
  const stop = has(cursor) ? cursor : has(at) ? at : rows[0]?.item.id
  const focus = useCallback((id?: string) => {
    if (id === undefined) return
    point(id)
    root.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus()
  }, [])
  const typed = useRef({ text: "", at: 0 })
  const toggle = (id: string, on = !opened.includes(id)) =>
    setOpened(on ? [...new Set([...opened, id])] : opened.filter((x) => x !== id))
  const key = (e: KeyboardEvent<HTMLElement>, r: Row) => {
    if (e.target !== e.currentTarget || e.metaKey || e.ctrlKey || e.altKey) return
    const i = rows.indexOf(r),
      { id, children } = r.item,
      parent = !!children?.length,
      isOpen = opened.includes(id),
      rtl = getComputedStyle(e.currentTarget).direction === "rtl"
    const k = rtl ? ({ ArrowLeft: "ArrowRight", ArrowRight: "ArrowLeft" }[e.key] ?? e.key) : e.key
    if (k === "ArrowDown") focus(rows[i + 1]?.item.id)
    else if (k === "ArrowUp") focus(rows[i - 1]?.item.id)
    else if (k === "Home") focus(rows[0]?.item.id)
    else if (k === "End") focus(rows.at(-1)?.item.id)
    else if (k === "ArrowRight" && parent) isOpen ? focus(rows[i + 1]?.item.id) : toggle(id, true)
    else if (k === "ArrowLeft") parent && isOpen ? toggle(id, false) : focus(r.up)
    else if (k === "Enter" || k === " ") go(id)
    else if (k.length === 1 && /\S/.test(k)) {
      const t = typed.current
      t.text = e.timeStamp - t.at < 600 ? t.text + k : k
      t.at = e.timeStamp
      const from = t.text.length > 1 ? i : i + 1
      focus(
        [...rows.slice(from), ...rows.slice(0, from)].find((x) =>
          x.item.label.toLowerCase().startsWith(t.text.toLowerCase()),
        )?.item.id,
      )
    } else return
    e.preventDefault()
    e.stopPropagation()
  }
  return (
    <div ref={root} className="sl-tree" role="tree" aria-label={label}>
      {rows.map((r) => {
        const { id, label: text, icon, children, actions } = r.item,
          parent = !!children?.length,
          isOpen = opened.includes(id)
        return (
          <div
            key={id}
            role="treeitem"
            data-id={id}
            className={cx("sl-tree-row", parent && "sl-tree-parent")}
            aria-level={r.depth + 1}
            aria-posinset={r.n}
            aria-setsize={r.of}
            aria-expanded={parent ? isOpen : undefined}
            aria-selected={at === id}
            tabIndex={stop === id ? 0 : -1}
            style={{ "--depth": r.depth } as CSSProperties}
            onKeyDown={(e) => key(e, r)}
            onFocus={(e) => e.target === e.currentTarget && point(id)}
            onClick={(e) => {
              if (!(e.target as Element).closest("button, a")) go(id)
            }}
          >
            <i
              onClick={(e) => {
                if (!parent) return
                e.stopPropagation()
                toggle(id)
              }}
            >
              {icon && <span>{icon}</span>}
              {(parent || !icon) && <ChevronIcon size={14} />}
            </i>
            <span>{text}</span>
            {actions && <div>{actions}</div>}
          </div>
        )
      })}
    </div>
  )
}
