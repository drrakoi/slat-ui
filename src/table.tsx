"use client"

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { Checkbox } from "./choice"
import { cx, useControlled, useIsoLayoutEffect } from "./core"
import { ChevronIcon } from "./icons"

export const Table = (p: ComponentProps<"table">) => (
  <div className="sl-scroll sl-sheet" tabIndex={0} role="group" aria-label={p["aria-label"] ?? "Table"}>
    <table {...p} className={cx("sl-table", p.className)} />
  </div>
)

const headerHeight = 42
export type Column<R> = {
  key: string
  header: string
  width?: string
  num?: boolean
  /** What to sort by. Leave out for a column that cannot be sorted. */
  sort?: (row: R) => string | number
  cell: (row: R) => ReactNode
}
/** Only visible rows exist in the page, so 10,000 or 100,000 rows scroll the same.
 *  Click or press Enter on a row to open `detail` under it, instead of a side panel or a menu. */
export function DataTable<R>({
  label,
  rows,
  columns,
  rowKey,
  detail,
  detailHeight = 128,
  height = 420,
  rowHeight: fullRow,
  minWidth: fullMin = 640,
  selected,
  defaultSelected,
  onSelectedChange,
  selectable,
  compact,
  compactHeight = 68,
  empty = "Nothing here yet.",
}: {
  label: string
  rows: R[]
  columns: Column<R>[]
  rowKey: (row: R) => string
  detail?: (row: R) => ReactNode
  detailHeight?: number
  /** What a row shows when there is no room for columns (under 560px) */ compact?: (row: R) => ReactNode
  compactHeight?: number
  height?: number | string
  rowHeight?: number
  minWidth?: number
  selectable?: boolean
  selected?: ReadonlySet<string>
  defaultSelected?: ReadonlySet<string>
  onSelectedChange?: (s: ReadonlySet<string>) => void
  empty?: ReactNode
}) {
  const [sort, setSort] = useState<{ key: string; down: boolean } | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const [active, setActive] = useState(0)
  const [gliding, setGliding] = useState(false)
  const [view, setView] = useState({ top: 0, h: 600, w: 1000 })
  const [sel, setSel] = useControlled<ReadonlySet<string>>(
    selected,
    defaultSelected ?? new Set(),
    onSelectedChange,
  )
  const [measured, setMeasured] = useState(48)
  const slim = !!compact && view.w < 560,
    rowHeight = slim ? compactHeight : (fullRow ?? measured),
    minWidth = slim ? 0 : fullMin
  const box = useRef<HTMLDivElement>(null),
    wantFocus = useRef(false),
    anchor = useRef(0)
  const data = useMemo(() => {
    const by = sort && columns.find((c) => c.key === sort.key)?.sort
    if (!by) return rows
    const s = sort.down ? -1 : 1
    return rows
      .map((r) => [by(r), r] as const)
      .sort(([a], [b]) => (a < b ? -s : a > b ? s : 0))
      .map(([, r]) => r)
  }, [rows, sort, columns])
  const expandable = !!detail
  const openAt = useMemo(
    () => (!expandable || open === null ? -1 : data.findIndex((r) => rowKey(r) === open)),
    [data, open, rowKey, expandable],
  )
  useEffect(() => {
    const el = box.current!
    const probe = el.querySelector<HTMLElement>(".sl-grid-measure")!
    const ro = new ResizeObserver(() => {
      setMeasured(probe.offsetHeight || 48)
      setView((v) => ({ ...v, h: el.clientHeight, w: el.clientWidth }))
    })
    ro.observe(probe)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (box.current) box.current.scrollTop = 0
    setView((v) => (v.top ? { ...v, top: 0 } : v))
    setActive(0)
    anchor.current = 0
  }, [rows, sort])

  // Keep the same record under the header when density or the compact layout changes.
  const lastHeight = useRef(rowHeight)
  useIsoLayoutEffect(() => {
    const el = box.current!
    const previous = lastHeight.current
    lastHeight.current = rowHeight
    if (previous === rowHeight || !el.scrollTop) return
    const offset =
      openAt < 0 ? 0 : Math.min(detailHeight, Math.max(0, el.scrollTop - (openAt + 1) * previous))
    el.scrollTop = ((el.scrollTop - offset) / previous) * rowHeight + offset
    setView((v) => ({ ...v, top: el.scrollTop }))
  }, [rowHeight, openAt, detailHeight])

  const reveal = useRef(false)
  useEffect(() => {
    if (!reveal.current || openAt < 0) return
    reveal.current = false
    const el = box.current!
    const top = openAt * rowHeight
    const bottom = top + rowHeight + detailHeight + headerHeight
    if (top < el.scrollTop) el.scrollTop = top
    else if (bottom > el.scrollTop + el.clientHeight) el.scrollTop = Math.min(top, bottom - el.clientHeight)
  }, [openAt, rowHeight, detailHeight])
  const flip = (k: string | null) => {
    reveal.current = k !== null
    setGliding(true)
    setOpen(k)
  }
  useEffect(() => {
    if (!gliding) return
    const t = setTimeout(() => setGliding(false), 460)
    return () => clearTimeout(t)
  }, [gliding, open])

  const extra = openAt >= 0 ? detailHeight : 0
  const topOf = (i: number) => i * rowHeight + (openAt >= 0 && i > openAt ? extra : 0)
  const indexAt = (y: number) => {
    const i = Math.floor(y / rowHeight)
    return openAt >= 0 && i > openAt ? Math.max(openAt, Math.floor((y - extra) / rowHeight)) : i
  }
  const from = Math.max(0, indexAt(view.top) - 6),
    to = Math.min(data.length, indexAt(view.top + view.h) + 7)
  useEffect(() => {
    if (wantFocus.current) {
      wantFocus.current = false
      box.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.focus({ preventScroll: true })
    }
  })

  const moveTo = (i: number) => {
    const n = Math.max(0, Math.min(data.length - 1, i)),
      el = box.current!,
      y = topOf(n),
      head = headerHeight
    if (y < el.scrollTop) el.scrollTop = y
    else if (y + rowHeight + head > el.scrollTop + el.clientHeight)
      el.scrollTop = y + rowHeight + head - el.clientHeight
    setView((v) => ({ ...v, top: el.scrollTop }))
    wantFocus.current = true
    setActive(n)
  }
  const toggle = (i: number, range = false) => {
    const next = new Set(sel),
      k = rowKey(data[i]!),
      on = !next.has(k)
    const [a, b] =
      range && anchor.current < data.length
        ? [Math.min(anchor.current, i), Math.max(anchor.current, i)]
        : [i, i]
    for (let j = a; j <= b; j++) {
      const kk = rowKey(data[j]!)
      if (on) next.add(kk)
      else next.delete(kk)
    }
    anchor.current = i
    setSel(next)
  }
  const key = (e: KeyboardEvent, i: number) => {
    if (e.target !== e.currentTarget) {
      if (e.key === "Escape" && open !== null) {
        e.stopPropagation()
        setActive(i)
        wantFocus.current = true
        flip(null)
      }
      return
    }
    const page = Math.max(1, Math.floor(view.h / rowHeight) - 2)
    const to = {
      ArrowDown: i + 1,
      ArrowUp: i - 1,
      PageDown: i + page,
      PageUp: i - page,
      Home: 0,
      End: data.length - 1,
    }[e.key]
    if (to !== undefined) {
      e.preventDefault()
      moveTo(to)
    } else if (e.key === "Enter" && detail) {
      e.preventDefault()
      const k = rowKey(data[i]!)
      flip(open === k ? null : k)
    } else if (e.key === " " && selectable) {
      e.preventDefault()
      toggle(i, e.shiftKey)
    } else if (e.key === "Escape" && open !== null) {
      e.stopPropagation()
      flip(null)
    }
  }
  const cols =
    (selectable ? (slim ? "40px " : "52px ") : "") +
    (slim ? "minmax(0, 1fr)" : columns.map((c) => c.width ?? "minmax(0, 1fr)").join(" ")) +
    (detail ? (slim ? " 32px" : " 44px") : "")
  const selection = useMemo(() => {
    if (!selectable || !sel.size || !data.length) return { all: false, some: false }
    let count = 0
    for (const r of data) if (sel.has(rowKey(r))) count++
    return { all: count === data.length, some: count > 0 }
  }, [data, sel, selectable, rowKey])
  const toggleAll = () => {
    const next = new Set(sel)
    for (const r of data) {
      if (selection.all) next.delete(rowKey(r))
      else next.add(rowKey(r))
    }
    setSel(next)
  }
  return (
    <div
      ref={box}
      className="sl-grid"
      role={detail ? "treegrid" : "grid"}
      aria-label={label}
      aria-rowcount={data.length + 1}
      aria-multiselectable={selectable || undefined}
      tabIndex={-1}
      data-slim={slim || undefined}
      style={
        {
          height,
          "--sl-head-height": headerHeight + "px",
          "--cols": cols,
          "--rh": `${rowHeight}px`,
          "--minw": `${minWidth}px`,
          "--sl-detail-in": selectable ? "70px" : "20px",
          containerType: "inline-size",
        } as React.CSSProperties
      }
      onScroll={(e) => {
        const top = Math.max(0, e.currentTarget.scrollTop)
        setView((v) => (Math.floor(v.top / rowHeight) === Math.floor(top / rowHeight) ? v : { ...v, top }))
      }}
    >
      <i className="sl-grid-measure" aria-hidden />
      <div className="sl-grid-head sl-row" role="row" aria-rowindex={1}>
        {selectable && (
          <span role="columnheader" aria-label="Select">
            <Checkbox
              aria-label="Select all rows"
              checked={selection.all}
              disabled={!data.length}
              indeterminate={selection.some && !selection.all}
              onChange={toggleAll}
            />
          </span>
        )}
        {slim ? (
          <span role="columnheader">{label}</span>
        ) : (
          columns.map((c) => {
            const on = sort?.key === c.key
            return (
              <span
                key={c.key}
                role="columnheader"
                data-num={c.num}
                aria-sort={on ? (sort!.down ? "descending" : "ascending") : undefined}
              >
                {c.sort ? (
                  <button
                    type="button"
                    onClick={() =>
                      setSort(
                        on ? (sort!.down ? null : { key: c.key, down: true }) : { key: c.key, down: false },
                      )
                    }
                  >
                    {c.header}
                  </button>
                ) : (
                  c.header
                )}
              </span>
            )
          })
        )}
        {detail && (
          <span role="columnheader">
            <span className="sl-vh">Details</span>
          </span>
        )}
      </div>
      {data.length === 0 ? (
        <div role="row">
          <div role="gridcell" style={{ padding: 20 }}>
            {empty}
          </div>
        </div>
      ) : (
        <div
          role="rowgroup"
          data-glide={gliding || undefined}
          className="sl-grid-body"
          style={{ height: data.length * rowHeight + extra }}
        >
          {data.slice(from, to).map((r, j) => {
            const i = from + j,
              k = rowKey(r),
              isOpen = i === openAt
            return (
              <div
                key={k}
                data-i={i}
                role="row"
                aria-rowindex={i + 2}
                aria-selected={selectable ? sel.has(k) : undefined}
                aria-expanded={detail ? isOpen : undefined}
                data-open={isOpen}
                tabIndex={
                  i === active || (active < from && j === 0) || (active >= to && i === to - 1) ? 0 : -1
                }
                className="sl-grid-row"
                style={{
                  transform: `translateY(${topOf(i)}px)`,
                  height: isOpen ? rowHeight + detailHeight : rowHeight,
                }}
                onKeyDown={(e) => key(e, i)}
                onFocus={(e) => {
                  if (e.target === e.currentTarget) setActive(i)
                }}
                onClick={(e) => {
                  if (
                    !detail ||
                    (e.target as HTMLElement).closest(
                      "button, a, input, label, select, textarea, .sl-grid-detail",
                    )
                  )
                    return
                  setActive(i)
                  flip(isOpen ? null : k)
                }}
              >
                <div className="sl-row" role="presentation">
                  {selectable && (
                    <span role="gridcell">
                      <Checkbox
                        aria-label={`Select row ${i + 1}`}
                        tabIndex={-1}
                        checked={sel.has(k)}
                        onChange={(e) => toggle(i, (e.nativeEvent as unknown as MouseEvent).shiftKey)}
                      />
                    </span>
                  )}
                  {slim ? (
                    <span role="gridcell" className="sl-slim">
                      {compact!(r)}
                    </span>
                  ) : (
                    columns.map((c) => (
                      <span key={c.key} role="gridcell" data-num={c.num}>
                        {c.cell(r)}
                      </span>
                    ))
                  )}
                  {detail && (
                    <span role="gridcell" className="sl-more">
                      <ChevronIcon size={16} className="sl-turn" />
                    </span>
                  )}
                </div>
                {isOpen && (
                  <div className="sl-grid-detail" role="gridcell" style={{ height: detailHeight }}>
                    {detail!(r)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
