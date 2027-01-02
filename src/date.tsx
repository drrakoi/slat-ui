"use client"

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { useControlled, useIsoLayoutEffect } from "./core"
import { BackIcon, CalendarIcon, ChevronIcon, ClockIcon, DownIcon } from "./icons"
import { Joined } from "./join"
import { Fuse } from "./motion"
import { Input } from "./text"

const DAY = 864e5
// UTC setters preserve years 1 through 99, including when paging across centuries.
const utc = (y: number, m: number, d: number) => new Date(0).setUTCFullYear(y, m, d)
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number)
  return utc(y!, m! - 1, d!)
}
const iso = (t: number) => new Date(t).toISOString().slice(0, 10)
const localToday = () => {
  const d = new Date()
  return iso(utc(d.getFullYear(), d.getMonth(), d.getDate()))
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
  min = "0001-01-01",
  max = "9999-12-31",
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
  const limit = (d: string) => (min && d < min ? min : max && d > max ? max : d)
  const [cursor, setCursor] = useState(() => limit(focus || "2026-01-01"))
  const [view, setView] = useState<"days" | "months" | "years">("days")
  const [base, setBase] = useState(0)
  const sheet = useRef<HTMLDivElement>(null)
  const show = (next: typeof view) => {
    if (next === "years") setBase(Math.min(9988, Math.max(1, y - 4)))
    want.current = true
    setView(next)
  }
  const grid = useRef<HTMLDivElement>(null),
    want = useRef(false)
  useEffect(() => {
    const t = localToday()
    setToday(t)
    if (!focus) {
      if (grid.current?.contains(document.activeElement)) want.current = true
      setCursor(limit(t))
    }
  }, []) // after mount, so server and client agree
  useEffect(() => {
    const next = limit(focus || cursor)
    if (next === cursor) return
    // A month change replaces the grid, including the focused day.
    if (grid.current?.contains(document.activeElement)) want.current = true
    setCursor(next)
  }, [focus, min, max])
  useIsoLayoutEffect(() => {
    if (want.current) {
      want.current = false
      const el =
        view === "days"
          ? grid.current?.querySelector<HTMLElement>(`[data-d="${cursor}"]`)
          : (sheet.current?.querySelector<HTMLElement>("[aria-pressed=true]:not(:disabled)") ??
            sheet.current?.querySelector<HTMLElement>("button:not(:disabled)"))
      el?.focus({ preventScroll: true })
    }
  }, [cursor, view, base])
  const c = new Date(parse(cursor)),
    y = c.getUTCFullYear(),
    m = c.getUTCMonth()
  const first = utc(y, m, 1),
    start = first - ((new Date(first).getUTCDay() - weekStart + 7) % 7) * DAY
  const month = (d: number) => {
    const last = new Date(utc(y, m + d + 1, 0)).getUTCDate()
    const t = utc(y, m + d, Math.min(c.getUTCDate(), last))
    return iso(Math.min(utc(9999, 11, 31), Math.max(utc(1, 0, 1), t)))
  }
  const { monthTitle, monthLong, monthShort, weekday, shortDay, fullDate } = useMemo(() => {
    const formatter = (options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format
    return {
      monthLong: formatter({ month: "long" }),
      monthShort: formatter({ month: "short" }),
      monthTitle: formatter({ month: "long", year: "numeric" }),
      weekday: formatter({ weekday: "long" }),
      shortDay: formatter({ weekday: "short" }),
      fullDate: formatter({ dateStyle: "full" }),
    }
  }, [locale])
  const title = monthTitle(first)
  const key = (e: KeyboardEvent) => {
    const t = parse(cursor),
      column = (c.getUTCDay() - weekStart + 7) % 7,
      dir = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1,
      to = {
        Home: iso(t - column * DAY),
        End: iso(t + (6 - column) * DAY),
        ArrowLeft: iso(t - dir * DAY),
        ArrowRight: iso(t + dir * DAY),
        ArrowUp: iso(t - 7 * DAY),
        ArrowDown: iso(t + 7 * DAY),
        PageUp: month(e.shiftKey ? -12 : -1),
        PageDown: month(e.shiftKey ? 12 : 1),
      }[e.key]
    if (to) {
      e.preventDefault()
      const next = limit(to.startsWith("+") ? max : to)
      want.current = next !== cursor
      setCursor(next)
      onHover?.(next)
    }
  }
  const lower = Number(min?.slice(0, 4) ?? 1),
    upper = Number(max?.slice(0, 4) ?? 9999)
  const jump = (n: number) => limit(month(n))
  const blocked = (dir: number) =>
    view === "years"
      ? dir < 0
        ? base <= lower
        : base + 11 >= upper
      : view === "months"
        ? dir < 0
          ? y <= lower
          : y >= upper
        : jump(dir).slice(0, 7) === cursor.slice(0, 7)
  const move = (dir: number) => {
    if (view === "years") setBase(Math.min(9988, Math.max(1, base + dir * 12)))
    else setCursor(jump(view === "days" ? dir : 12 * dir))
  }
  const years = view === "years"
  const unit = years ? "12 years" : view === "months" ? "year" : "month"
  return (
    <div
      className="sl-cal"
      data-escape-local={view !== "days" || undefined}
      onKeyDown={(e) => {
        if (e.key === "Escape" && view !== "days") {
          e.preventDefault()
          e.stopPropagation()
          show("days")
        }
      }}
    >
      <header>
        <button
          type="button"
          className="sl-period"
          aria-label={"Choose month, " + monthLong(first)}
          aria-expanded={view === "months"}
          onClick={() => show(view === "months" ? "days" : "months")}
        >
          <span>{monthLong(first)}</span>
          <DownIcon size={14} />
        </button>
        <button
          type="button"
          className="sl-period"
          aria-label={"Choose year, " + y}
          aria-expanded={years}
          onClick={() => show(years ? "days" : "years")}
        >
          {y}
          <DownIcon size={14} />
        </button>
        <span className="sl-vh" aria-live="polite">
          {years ? base + "–" + (base + 11) : title}
        </span>
        <button
          type="button"
          className="sl-step"
          aria-label={years ? "Previous 12 years" : "Back a " + unit}
          disabled={blocked(-1)}
          onClick={() => move(-1)}
        >
          <BackIcon />
        </button>
        <button
          type="button"
          className="sl-step"
          aria-label={"Next " + unit}
          disabled={blocked(1)}
          onClick={() => move(1)}
        >
          <ChevronIcon />
        </button>
      </header>
      {view !== "days" ? (
        <div
          className="sl-periods"
          key={view}
          ref={sheet}
          role="group"
          aria-label={years ? "Years" : "Months"}
          onKeyDown={(e) => {
            const dir = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
            const delta = { ArrowLeft: -dir, ArrowRight: dir, ArrowUp: -3, ArrowDown: 3 }[e.key]
            if (!delta) return
            e.preventDefault()
            const row = Array.from(e.currentTarget.querySelectorAll("button"))
            row[row.indexOf(e.target as HTMLButtonElement) + delta]?.focus()
          }}
        >
          {Array.from({ length: 12 }, (_, i) => {
            const year = years ? base + i : y,
              monthIndex = years ? m : i
            const date = utc(year, monthIndex, 1)
            const stamp = iso(date).slice(0, 7)
            return (
              <button
                key={i}
                type="button"
                aria-pressed={years ? year === y : i === m}
                disabled={
                  years
                    ? year < lower || year > upper
                    : !!((min && stamp < min.slice(0, 7)) || (max && stamp > max.slice(0, 7)))
                }
                aria-label={years ? String(year) : monthLong(date)}
                onClick={() => {
                  setCursor(jump((year - y) * 12 + monthIndex - m))
                  show(years ? "months" : "days")
                }}
              >
                {years ? year : monthShort(date)}
              </button>
            )
          })}
        </div>
      ) : (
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
                      disabled={t < utc(1, 0, 1) || t > utc(9999, 11, 31) || s < min || s > max}
                      aria-current={s === today ? "date" : undefined}
                      aria-label={fullDate(t)}
                      onPointerEnter={(e) => !e.currentTarget.disabled && onHover?.(s)}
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
      )}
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
type TemporalProps = Pick<DateProps, "value" | "defaultValue" | "onValueChange" | "min" | "max"> & {
  name?: string
  label?: string
  disabled?: boolean
  required?: boolean
}

function TemporalField({
  type,
  value,
  defaultValue = "",
  onValueChange,
  label,
  children,
  ...input
}: TemporalProps & {
  type: "date" | "time"
  children: (value: string, change: (value: string) => void, close: () => void) => ReactNode
}) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  const [open, setOpen] = useState(false),
    box = useRef<HTMLSpanElement>(null),
    id = useId()
  const close = () => setOpen(false)
  const calendar = type === "date",
    title = calendar ? "Calendar" : "Choose time"
  return (
    <div className="sl-combo sl-temporal" data-open={open}>
      <Input
        {...input}
        type={type}
        innerRef={box}
        value={v}
        aria-label={label}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.altKey && e.key === "ArrowDown") {
            e.preventDefault()
            setOpen(true)
          }
        }}
        onClick={(e) => e.preventDefault()}
        after={
          <button
            type="button"
            className="sl-btn sl-icon"
            data-tone="quiet"
            disabled={input.disabled}
            aria-label={title}
            aria-haspopup="dialog"
            aria-controls={open ? id : undefined}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {calendar ? <CalendarIcon /> : <ClockIcon />}
          </button>
        }
      />
      <Joined
        flush
        open={open && !input.disabled}
        onClose={close}
        anchor={box}
        id={id}
        focus
        role="dialog"
        label={label ?? title}
      >
        {children(v, set, close)}
      </Joined>
    </div>
  )
}
export function DatePicker({ locale, weekStart, ...props }: DateProps & TemporalProps) {
  return (
    <TemporalField {...props} type="date">
      {(v, set, close) => (
        <div className="sl-cal-pop">
          <Calendar
            locale={locale}
            weekStart={weekStart}
            min={props.min}
            max={props.max}
            value={v}
            onValueChange={(d) => {
              set(d)
              close()
            }}
          />
        </div>
      )}
    </TemporalField>
  )
}

const two = (v: number) => String(v).padStart(2, "0")
function TimeRail({
  label,
  count,
  value,
  disabled,
  onSelect,
}: {
  label: string
  count: number
  value: number
  disabled: (v: number) => boolean
  onSelect: (v: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useIsoLayoutEffect(() => {
    const el = ref.current!
    const center = () => {
      const choice = el.querySelector<HTMLElement>("[aria-checked=true]")
      if (choice && el.clientHeight)
        el.scrollTop = choice.offsetTop - (el.clientHeight - choice.offsetHeight) / 2
    }
    center()
    const ro = new ResizeObserver(center)
    ro.observe(el)
    return () => ro.disconnect()
  }, [value])
  return (
    <div className="sl-time-column">
      <strong>{label}</strong>
      <div
        ref={ref}
        role="radiogroup"
        aria-label={label}
        className="sl-time-rail"
        onKeyDown={(e) => {
          const step = { ArrowUp: -1, ArrowDown: 1, Home: -1, End: 1 }[e.key]
          if (!step) return
          e.preventDefault()
          let n = e.key === "Home" ? 0 : e.key === "End" ? count - 1 : value + step
          while (n >= 0 && n < count && disabled(n)) n += step
          if (n >= 0 && n < count) {
            onSelect(n)
            ;(e.currentTarget.children[n] as HTMLElement)?.focus({ preventScroll: true })
          }
        }}
      >
        {Array.from({ length: count }, (_, n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === value}
            tabIndex={n === value ? 0 : -1}
            data-autofocus={n === value || undefined}
            disabled={disabled(n)}
            onClick={() => onSelect(n)}
          >
            {two(n)}
          </button>
        ))}
      </div>
    </div>
  )
}
function Clock({
  value,
  min = "00:00",
  max = "23:59",
  set,
  close,
}: {
  value: string
  min?: string
  max?: string
  set: (s: string) => void
  close: () => void
}) {
  const valid = (s: string) => (min <= max ? s >= min && s <= max : s >= min || s <= max)
  const current = value && valid(value) ? value : min
  const hour = Number(current.slice(0, 2)),
    minute = Number(current.slice(3, 5))
  const time = (h: number, m: number) => two(h) + ":" + two(m)
  const first = (h: number) => (h === Number(min.slice(0, 2)) ? min : time(h, 0))
  return (
    <div
      className="sl-clock"
      onKeyDown={(e) => {
        if (e.key === "Enter" && (e.target as HTMLElement).matches("[role=radio]")) {
          e.preventDefault()
          close()
        }
      }}
    >
      <TimeRail
        label="Hours"
        count={24}
        value={hour}
        disabled={(h) => !valid(first(h))}
        onSelect={(h) => set(valid(time(h, minute)) ? time(h, minute) : first(h))}
      />
      <TimeRail
        label="Minutes"
        count={60}
        value={minute}
        disabled={(m) => !valid(time(hour, m))}
        onSelect={(m) => set(time(hour, m))}
      />
      <button
        type="button"
        className="sl-btn"
        data-tone="act"
        onClick={() => {
          if (current !== value) set(current)
          close()
        }}
      >
        Done · {current}
      </button>
    </div>
  )
}
/** Local wall time, in HH:mm. Native typing and 24-hour columns share the same value. */
export function TimeInput(props: TemporalProps) {
  return (
    <TemporalField {...props} type="time">
      {(value, set, close) => <Clock {...{ value, set, close }} min={props.min} max={props.max} />}
    </TemporalField>
  )
}
