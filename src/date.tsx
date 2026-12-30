"use client"
import { useEffect, useMemo, useId, useRef, useState, type KeyboardEvent } from "react"
import { useControlled } from "./core"
import { Joined } from "./join"
import { BackIcon, CalendarIcon, ChevronIcon } from "./icons"
import { Fuse } from "./motion"
import { Input } from "./text"

const DAY = 864e5
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number)
  return Date.UTC(y!, m! - 1, d)
}
const iso = (t: number) => new Date(t).toISOString().slice(0, 10)
const localToday = () => {
  const d = new Date()
  return iso(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
}
type DateProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
  min?: string
  max?: string
  locale?: string
  weekStart?: 0 | 1
}

type GridProps = {
  min?: string
  max?: string
  locale?: string
  weekStart?: 0 | 1
  focus: string
  held: (d: string) => boolean
  end?: (d: string) => boolean
  mark: string
  onPick: (d: string) => void
  onHover?: (d: string | null) => void
  many?: boolean
}
function Grid({
  min,
  max,
  locale = "en-GB",
  weekStart = 1,
  focus,
  held,
  end,
  mark,
  onPick,
  onHover,
  many,
}: GridProps) {
  const [today, setToday] = useState("")
  const [cursor, setCursor] = useState(focus || "2026-01-01")
  const grid = useRef<HTMLDivElement>(null),
    want = useRef(false)
  useEffect(() => {
    const t = localToday()
    setToday(t)
    if (!focus) setCursor(min && t < min ? min : max && t > max ? max : t)
  }, []) // after mount, so server and client agree
  const limit = (d: string) => (min && d < min ? min : max && d > max ? max : d)
  useEffect(() => {
    setCursor((c) => limit(focus || c))
  }, [focus, min, max])
  useEffect(() => {
    if (want.current) {
      want.current = false
      grid.current?.querySelector<HTMLElement>(`[data-d="${cursor}"]`)?.focus()
    }
  }, [cursor])
  const c = new Date(parse(cursor)),
    y = c.getUTCFullYear(),
    m = c.getUTCMonth()
  const first = Date.UTC(y, m, 1),
    start = first - ((new Date(first).getUTCDay() - weekStart + 7) % 7) * DAY
  const month = (d: number) => {
    const last = new Date(Date.UTC(y, m + d + 1, 0)).getUTCDate()
    return iso(Date.UTC(y, m + d, Math.min(c.getUTCDate(), last)))
  }
  const { monthTitle, weekday, shortDay, fullDate } = useMemo(() => {
    const formatter = (options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format
    return {
      monthTitle: formatter({ month: "long", year: "numeric" }),
      weekday: formatter({ weekday: "long" }),
      shortDay: formatter({ weekday: "short" }),
      fullDate: formatter({ dateStyle: "full" }),
    }
  }, [locale])
  const title = monthTitle(first)
  const key = (e: KeyboardEvent) => {
    const t = parse(cursor),
      dir = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1,
      to = {
        ArrowLeft: iso(t - dir * DAY),
        ArrowRight: iso(t + dir * DAY),
        ArrowUp: iso(t - 7 * DAY),
        ArrowDown: iso(t + 7 * DAY),
        PageUp: month(-1),
        PageDown: month(1),
      }[e.key]
    if (to) {
      e.preventDefault()
      const next = limit(to)
      want.current = next !== cursor
      setCursor(next)
      onHover?.(next)
    }
  }
  return (
    <div className="sl-cal">
      <header>
        <b aria-live="polite">{title}</b>
        <button
          type="button"
          className="sl-btn sl-icon"
          data-tone="quiet"
          aria-label="Back a month"
          disabled={limit(month(-1)).slice(0, 7) === cursor.slice(0, 7)}
          onClick={() => setCursor(limit(month(-1)))}
        >
          <BackIcon />
        </button>
        <button
          type="button"
          className="sl-btn sl-icon"
          data-tone="quiet"
          aria-label="Next month"
          disabled={limit(month(1)).slice(0, 7) === cursor.slice(0, 7)}
          onClick={() => setCursor(limit(month(1)))}
        >
          <ChevronIcon />
        </button>
      </header>
      <div
        ref={grid}
        key={first}
        className="sl-month"
        role="grid"
        aria-multiselectable={many || undefined}
        aria-label={title}
        onKeyDown={key}
        onPointerLeave={() => onHover?.(null)}
      >
        <Fuse at={`${first} ${mark}`} one={!many} runs={many} radius={19} reach={38} />
        <div className="sl-week" role="row">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} role="columnheader" aria-label={weekday(start + i * DAY)}>
              {shortDay(start + i * DAY)}
            </span>
          ))}
        </div>
        {Array.from({ length: 6 }, (_, w) => (
          <div key={w} className="sl-week" role="row">
            {Array.from({ length: 7 }, (_, i) => {
              const t = start + (w * 7 + i) * DAY,
                s = iso(t),
                on = held(s)
              return (
                <div
                  key={s}
                  role="gridcell"
                  aria-selected={on}
                  data-end={end?.(s) || undefined}
                  data-fuse={on}
                >
                  <button
                    type="button"
                    data-d={s}
                    data-out={new Date(t).getUTCMonth() !== m}
                    tabIndex={s === cursor ? 0 : -1}
                    disabled={(!!min && s < min) || (!!max && s > max)}
                    aria-current={s === today ? "date" : undefined}
                    aria-label={fullDate(t)}
                    onPointerEnter={() => onHover?.(limit(s))}
                    onClick={() => onPick(s)}
                  >
                    {new Date(t).getUTCDate()}
                  </button>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
/** Dates are plain "2026-12-30" strings, so time zones cannot shift them. */
export function Calendar({ value, defaultValue = "", onValueChange, ...rest }: DateProps) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  return <Grid {...rest} focus={v} mark={v} held={(d) => d === v} onPick={set} />
}
export type Span = { from: string; to: string }
/** Two presses make a range, and the days join into one body that wraps with the weeks. */
export function DateRange({
  value,
  defaultValue = { from: "", to: "" },
  onValueChange,
  fold,
  label = "Dates",
  ...rest
}: Omit<DateProps, "value" | "defaultValue" | "onValueChange"> & {
  value?: Span
  defaultValue?: Span
  onValueChange?: (v: Span) => void
  /** Show one line, and open the calendar under it */ fold?: boolean
  label?: string
}) {
  const [v, set] = useControlled(value, defaultValue, onValueChange),
    [open, setOpen] = useState(false),
    id = useId(),
    line = useRef<HTMLButtonElement>(null)
  const [from, setFrom] = useState<string | null>(null),
    [over, setOver] = useState<string | null>(null)
  const close = () => {
    setOpen(false)
    setFrom(null)
    setOver(null)
  }
  const a = from ?? v.from,
    z = from ? (over ?? from) : v.to,
    [lo, hi] = a <= z ? [a, z] : [z, a]
  const days = lo && hi ? Math.round((parse(hi) - parse(lo)) / DAY) + 1 : 0
  const say = (d: string) =>
    new Intl.DateTimeFormat(rest.locale ?? "en-GB", {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }).format(parse(d))
  const status = from
    ? `${say(from)}, now pick the last day`
    : days
      ? `${say(lo)} to ${say(hi)}`
      : fold
        ? "Pick two days"
        : "Pick the first day"
  const grid = (
    <Grid
      {...rest}
      many
      focus={from ?? v.from}
      mark={`${lo} ${hi}`}
      held={(d) => !!lo && d >= lo && d <= hi}
      end={(d) => d === lo || d === hi}
      onHover={(d) => from && setOver(d)}
      onPick={(d) => {
        if (from) {
          const [x, y] = d < from ? [d, from] : [from, d]
          setFrom(null)
          setOver(null)
          set({ from: x, to: y })
          if (fold) setOpen(false)
        } else setFrom(d)
      }}
    />
  )
  const count = days > 0 && !from && (
    <small>
      {days} {days === 1 ? "day" : "days"}
    </small>
  )
  if (!fold)
    return (
      <div className="sl-range">
        {grid}
        <p role="status">
          <span>{status}</span>
          {count}
        </p>
      </div>
    )
  return (
    <>
      <button
        ref={line}
        type="button"
        className="sl-box sl-picker"
        data-open={open}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <b className="sl-vh">{label}: </b>
        <span data-empty={!days || undefined}>{status}</span>
        {count}
        <CalendarIcon />
      </button>
      <Joined flush open={open} onClose={close} anchor={line} id={id} focus role="dialog" label={label}>
        <div className="sl-cal-pop">{grid}</div>
      </Joined>
    </>
  )
}
/** A native date field you can type in, with the calendar opening under it. */
export function DatePicker({
  value,
  defaultValue = "",
  onValueChange,
  name,
  label,
  ...cal
}: DateProps & { name?: string; label?: string }) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  const [open, setOpen] = useState(false),
    box = useRef<HTMLSpanElement>(null)
  return (
    <div className="sl-combo" data-open={open}>
      <Input
        innerRef={box}
        type="date"
        name={name}
        aria-label={label}
        value={v}
        min={cal.min}
        max={cal.max}
        onChange={(e) => set(e.target.value)}
        onClick={(e) => e.preventDefault()}
        after={
          <button
            type="button"
            className="sl-btn sl-icon"
            data-tone="quiet"
            aria-label="Calendar"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <CalendarIcon />
          </button>
        }
      />
      <Joined
        flush
        open={open}
        onClose={() => setOpen(false)}
        anchor={box}
        focus
        role="dialog"
        label={label ?? "Calendar"}
      >
        <div className="sl-cal-pop">
          <Calendar
            {...cal}
            value={v}
            onValueChange={(d) => {
              set(d)
              setOpen(false)
            }}
          />
        </div>
      </Joined>
    </div>
  )
}
