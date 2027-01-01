"use client"

import {
  useDeferredValue,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type PointerEvent,
  type ReactNode,
} from "react"
import { cx, useControlled, useIsoLayoutEffect } from "./core"
import {
  CheckIcon,
  CloseIcon,
  CommandIcon,
  DownIcon,
  ReturnIcon,
  SearchIcon,
  StackIcon,
  UpDownIcon,
} from "./icons"
import { Joined, rove } from "./join"
import { Fuse, useGlide } from "./motion"
import { Box, useField } from "./text"

export type Option = { value: string; label: string; hint?: string; disabled?: boolean; icon?: ReactNode }
type One = {
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
  name?: string
  disabled?: boolean
}

type Strip = {
  label: string
  options: Option[]
  name?: string
  disabled?: boolean
  /** Stretch to the full width */ fill?: boolean
  /** Show icons, keep the words for screen readers */ iconsOnly?: boolean
  /** A pale body, for settings and filters that should not compete with the page */ soft?: boolean
}
const Mark = ({ on }: { on?: boolean }) => (
  <svg className="sl-mark" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d={on ? "M2.6 7.500 5.700 10.500 11.400 3.900" : "M7 3v8M3 7h8"} />
  </svg>
)
const Face = ({
  o,
  iconsOnly,
  many,
  on,
}: {
  o: Option
  iconsOnly?: boolean
  many?: boolean
  on?: boolean
}) => (
  <>
    {many && !o.icon && <Mark on={on} />}
    {o.icon}
    {!iconsOnly && <span>{o.label}</span>}
    {o.hint && <small>{o.hint}</small>}
  </>
)
const Copies = ({ options, iconsOnly, many }: { options: Option[]; iconsOnly?: boolean; many?: boolean }) =>
  options.map((o) => (
    <span key={o.value} className="sl-peb">
      <Face o={o} iconsOnly={iconsOnly} many={many} on />
    </span>
  ))
/** Finds the option under a finger that is sliding across a strip. */
function useSweep(over: (value: string, first: boolean) => void) {
  const from = useRef<{ x: number; y: number; on: boolean; last: string } | null>(null)
  const under = (e: PointerEvent) =>
    document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-v]")
  const swept = useRef(false)
  const end = () => {
    from.current = null
  }
  return {
    swept,
    on: {
      onPointerDown: (e: PointerEvent<HTMLElement>) => {
        if (!e.isPrimary || e.button !== 0) return
        swept.current = false
        from.current = { x: e.clientX, y: e.clientY, on: false, last: "" }
      },
      onPointerMove: (e: PointerEvent<HTMLElement>) => {
        const f = from.current
        if (!f || !e.buttons) return
        if (!f.on) {
          if (Math.hypot(e.clientX - f.x, e.clientY - f.y) < 7) return
          f.on = swept.current = true
          const first = document.elementFromPoint(f.x, f.y)?.closest<HTMLElement>("[data-v]")
          if (first && e.currentTarget.contains(first)) {
            f.last = first.dataset.v!
            over(f.last, true)
          }
        }
        const el = under(e)
        if (el && e.currentTarget.contains(el) && el.dataset.v !== f.last) {
          f.last = el.dataset.v!
          over(f.last, false)
        }
      },
      onPointerUp: end,
      onPointerCancel: end,
      onPointerLeave: end,
    },
  }
}
/** One of a few. The options lie loose on the page and one body flows from choice to choice.
 *  Slide across it to choose. Native radio inputs, so forms, arrow keys and screen readers work.
 *  For 2 to 6 short options; use Combobox above that. */
export function Select({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
  fill,
  iconsOnly,
  soft,
}: One & Strip) {
  const [v, set] = useControlled(
    value,
    defaultValue ?? options.find((o) => !o.disabled)?.value ?? "",
    onValueChange,
  )
  const id = useId()
  const sweep = useSweep((x) => {
    if (!disabled && x !== v && !options.find((o) => o.value === x)?.disabled) set(x)
  })
  return (
    <fieldset
      className="sl-strip-set"
      data-fill={fill}
      data-soft={soft || undefined}
      disabled={disabled}
      aria-label={label}
      {...sweep.on}
    >
      <Fuse one at={`${v} ${options.length}`}>
        <Copies options={options} iconsOnly={iconsOnly} />
      </Fuse>
      {options.map((o) => (
        <label
          key={o.value}
          className="sl-peb"
          data-v={o.value}
          data-fuse={o.value === v}
          title={iconsOnly ? o.label : undefined}
        >
          <input
            type="radio"
            name={name ?? id}
            value={o.value}
            checked={o.value === v}
            disabled={o.disabled}
            onChange={() => set(o.value)}
          />
          <Face o={o} iconsOnly={iconsOnly} />
          {iconsOnly && <span className="sl-vh">{o.label}</span>}
        </label>
      ))}
    </fieldset>
  )
}
/** Any number of a few. Each option keeps its own mark, a plus that becomes a tick, so items stay easy to tell apart.
 *  Picks that sit side by side link up along the row. Press and sweep to pick or drop several in one stroke.
 *  Native checkboxes underneath. */
export function MultiSelect({
  label,
  options,
  value,
  defaultValue = [],
  onValueChange,
  name,
  disabled,
  fill,
  iconsOnly,
  soft,
  max,
}: Strip & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (v: string[]) => void
  max?: number
}) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  const put = (x: string, on: boolean) => {
    if (
      disabled ||
      options.find((o) => o.value === x)?.disabled ||
      v.includes(x) === on ||
      (on && max !== undefined && v.length >= max)
    )
      return
    set(on ? options.map((o) => o.value).filter((o) => o === x || v.includes(o)) : v.filter((o) => o !== x))
  }
  const adding = useRef(true)
  const sweep = useSweep((x, first) => {
    if (first) adding.current = !v.includes(x)
    put(x, adding.current)
  })
  return (
    <fieldset
      className="sl-strip-set"
      data-many="true"
      data-fill={fill}
      data-soft={soft || undefined}
      disabled={disabled}
      aria-label={label}
      {...sweep.on}
    >
      <Fuse rows at={`${v} ${options.length}`}>
        <Copies many options={options} iconsOnly={iconsOnly} />
      </Fuse>
      {options.map((o) => {
        const on = v.includes(o.value)
        return (
          <label
            key={o.value}
            className="sl-peb"
            data-v={o.value}
            data-fuse={on}
            title={iconsOnly ? o.label : undefined}
            onClick={(e) => {
              if (e.detail && sweep.swept.current) e.preventDefault()
            }}
          >
            <input
              type="checkbox"
              name={name}
              value={o.value}
              checked={on}
              disabled={o.disabled || (!on && max !== undefined && v.length >= max)}
              onChange={() => put(o.value, !on)}
            />
            <Face many o={o} iconsOnly={iconsOnly} />
            {iconsOnly && <span className="sl-vh">{o.label}</span>}
          </label>
        )
      })}
    </fieldset>
  )
}
/** The same thing under the name shadcn uses. */
export const ToggleGroup = MultiSelect
/** Any number out of thousands. Picks sit in the field as tokens, the list opens as part of the same surface,
 *  and picked rows keep their tick, so one place shows both. Backspace takes back the last pick. */
export function MultiCombobox({
  label,
  options,
  value,
  defaultValue = [],
  onValueChange,
  name,
  disabled,
  placeholder = "Type to add",
  rows = 5,
  show = 6,
}: {
  label?: string
  options: Option[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (v: string[]) => void
  name?: string
  disabled?: boolean
  placeholder?: string
  rows?: number
  /** Tokens shown before the rest is counted */ show?: number
}) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState(""),
    [all, setAll] = useState(false)
  const byId = useMemo(() => new Map(options.map((o) => [o.value, o])), [options])
  const field = useRef<HTMLInputElement>(null),
    box = useRef<HTMLSpanElement>(null)
  const flip = (x: string) => set(v.includes(x) ? v.filter((o) => o !== x) : [...v, x])
  const s = useSieve(
    options,
    query,
    (o) => {
      flip(o.value)
      setQuery("")
    },
    rows,
    true,
    open,
  )
  const close = () => {
    setOpen(false)
    setQuery("")
    setAll(false)
  }
  const f = useField<ComponentProps<"input">>({})
  const seen = all || v.length <= show + 1 ? v : v.slice(-show),
    glide = useGlide<HTMLSpanElement>(seen.join(" "))
  return (
    <div
      className="sl-combo"
      data-open={open}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close()
      }}
    >
      <Box innerRef={box} bad={!!f["aria-invalid"]} className="sl-tokens" after={open ? s.count : undefined}>
        <span
          ref={glide}
          className="sl-token-row"
          role="group"
          aria-label={`${label ?? "Choices"}, ${v.length} picked`}
        >
          {seen.length < v.length && (
            <button
              type="button"
              className="sl-token"
              data-key="more"
              disabled={disabled}
              onClick={() => setAll(true)}
            >
              +{v.length - seen.length}
            </button>
          )}
          {seen.map((x) => (
            <button
              type="button"
              key={x}
              data-key={x}
              className="sl-token"
              disabled={disabled}
              aria-label={`Remove ${byId.get(x)?.label ?? x}`}
              onClick={() => {
                flip(x)
                field.current?.focus({ preventScroll: true })
              }}
            >
              <span>{byId.get(x)?.label ?? x}</span>
              <CloseIcon size={12} />
            </button>
          ))}
          <input
            {...f}
            ref={field}
            aria-label={label}
            role="combobox"
            aria-expanded={open}
            aria-controls={open ? s.id : undefined}
            aria-autocomplete="list"
            aria-activedescendant={open ? s.activeId : undefined}
            autoComplete="off"
            spellCheck={false}
            disabled={disabled}
            placeholder={v.length ? "Add more" : placeholder}
            value={query}
            onClick={() => setOpen(true)}
            onChange={(e) => {
              setOpen(true)
              setQuery(e.target.value)
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return
              if (e.key === "Escape" && open) {
                e.stopPropagation()
                close()
              } else if (e.key === "Backspace" && !query && v.length) set(v.slice(0, -1))
              else if (!open && e.key === "ArrowDown") {
                e.preventDefault()
                setOpen(true)
              } else if (open && s.onKey(e.key)) e.preventDefault()
            }}
          />
        </span>
      </Box>
      {name && v.map((x) => <input key={x} type="hidden" disabled={disabled} name={name} value={x} />)}
      <Joined flush open={open} onClose={close} anchor={box}>
        {s.render(label ?? "Options", v)}
      </Joined>
    </div>
  )
}
export function RadioGroup({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
}: One & { label: string; options: (Omit<Option, "label"> & { label: ReactNode })[] }) {
  const [v, set] = useControlled(value, defaultValue ?? "", onValueChange)
  const id = useId()
  return (
    <div className="sl-radios sl-list-box" role="radiogroup" aria-label={label}>
      <Fuse one at={v} radius={18} />
      {options.map((o) => (
        <label key={o.value} className="sl-check" data-kind="radio" data-fuse={o.value === v}>
          <input
            type="radio"
            name={name ?? id}
            value={o.value}
            checked={o.value === v}
            disabled={disabled || o.disabled}
            onChange={() => set(o.value)}
          />
          <i />
          <span>
            {o.label}
            {o.hint && <small>{o.hint}</small>}
          </span>
        </label>
      ))}
    </div>
  )
}
export function Checkbox({
  children,
  hint,
  indeterminate = false,
  className,
  ...rest
}: Omit<ComponentProps<"input">, "type"> & { hint?: ReactNode; indeterminate?: boolean }) {
  const ref = useRef<HTMLInputElement>(null)
  useIsoLayoutEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate
  }, [indeterminate])
  return (
    <label className={cx("sl-check", className)}>
      <input {...rest} ref={ref} type="checkbox" />
      <i>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path className="a" d="m5.6 10.4 3 3 5.800-6.600" />
          <path className="b" d="M6 10h8" />
        </svg>
      </i>
      {(children || hint) && (
        <span>
          {children}
          {hint && <small>{hint}</small>}
        </span>
      )}
    </label>
  )
}
/** The thumb stretches under the finger, then slides over and draws a tick, so on and off differ by more than colour.
 *  Pass `off` and `on` to say the state in words beside it. */
export function Switch({
  label,
  off,
  on,
  checked,
  defaultChecked = false,
  onCheckedChange,
  ...rest
}: Omit<ComponentProps<"input">, "type" | "checked" | "defaultChecked"> & {
  label: string
  off?: string
  on?: string
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (c: boolean) => void
}) {
  const [v, set] = useControlled(checked, defaultChecked, onCheckedChange),
    word = v ? on : off
  return (
    <label className="sl-switch">
      <input
        {...rest}
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={v}
        onChange={(e) => {
          rest.onChange?.(e)
          set(e.target.checked)
        }}
      />
      <i aria-hidden>
        <b>
          <svg viewBox="0 0 14 14" width="12" height="12">
            <path d="M2.6 7.500 5.700 10.500 11.400 3.900" />
          </svg>
        </b>
      </i>
      {word && (
        <span key={word} aria-hidden className="sl-swap">
          {word}
        </span>
      )}
    </label>
  )
}
export function NativeSelect({
  options,
  className,
  ...props
}: ComponentProps<"select"> & { options: Option[] }) {
  const p = useField(props)
  return (
    <Box bad={!!p["aria-invalid"]} className={className} after={<UpDownIcon size={16} />}>
      <select {...p}>
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
    </Box>
  )
}

/* ---- long lists. Only the visible rows exist in the page. ---- */
const PAD = 6
const has = (c: string | string[] | undefined, v: string) => (Array.isArray(c) ? c.includes(v) : c === v)
/** Input plus filtered, virtual list. Shared by Combobox and Command. */
export function useSieve(
  options: Option[],
  query: string,
  pick: (o: Option) => void,
  rows: number,
  stay = false,
  open = true,
) {
  rows = Math.max(1, Math.floor(rows) || 1)
  const q = useDeferredValue(query.trim().toLowerCase())
  const found = useMemo(() => {
    if (!q) return options
    const start: Option[] = [],
      rest: Option[] = []
    const words = q.split(/\s+/)
    for (const o of options) {
      const l = o.label.toLowerCase()
      if (l.startsWith(q)) start.push(o)
      else if (words.every((word) => l.includes(word) || o.hint?.toLowerCase().includes(word))) rest.push(o)
    }
    return start.concat(rest)
  }, [options, q])
  const [index, setActive] = useState(0)
  const active = Math.max(0, Math.min(index, found.length - 1))
  const [top, setTop] = useState(0)
  const list = useRef<HTMLDivElement>(null)
  const id = useId()
  const [rowHeight, measure] = useState(40)
  const cursor = useRef<HTMLElement>(null)
  useIsoLayoutEffect(() => {
    const el = cursor.current
    if (!open || !el) return
    const update = () => measure(el.offsetHeight || 40)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [open, !!found.length])
  const first = useMemo(
    () =>
      Math.max(
        0,
        found.findIndex((o) => !o.disabled),
      ),
    [found],
  )
  useIsoLayoutEffect(() => {
    if (!open) return
    setActive(first)
    const top = Math.max(0, first - rows + 1) * rowHeight
    setTop(top)
    if (list.current) list.current.scrollTop = top
  }, [q, first, open, rows, rowHeight])
  const move = (i: number) => {
    let n = Math.max(0, Math.min(found.length - 1, i))
    const el = list.current
    while (found[n]?.disabled) n += i > active ? 1 : -1
    if (!found[n]) return
    setActive(n)
    if (el) {
      if (n * rowHeight < el.scrollTop) el.scrollTop = n * rowHeight
      else if ((n + 1) * rowHeight + PAD * 2 > el.scrollTop + el.clientHeight)
        el.scrollTop = (n + 1) * rowHeight + PAD * 2 - el.clientHeight
      setTop(el.scrollTop)
    }
  }
  const onKey = (key: string) => {
    if (query.trim().toLowerCase() !== q && key === "Enter") return true
    if (key === "ArrowDown") move(active + 1)
    else if (key === "ArrowUp") move(active - 1)
    else if (key === "PageDown") move(active + rows)
    else if (key === "PageUp") move(active - rows)
    else if (key === "Enter") {
      const o = found[active]
      if (o && !o.disabled) pick(o)
    } else return false
    return true
  }
  const from = Math.max(0, Math.floor(top / rowHeight) - 3),
    to = Math.min(found.length, from + rows + 7)
  const count = (
    <small role="status">
      {found.length ? (
        <>
          {found.length.toLocaleString()}
          <span className="sl-vh"> matches</span>
        </>
      ) : (
        "No match"
      )}
    </small>
  )
  const render = (label: string, chosen?: string | string[]) =>
    found.length === 0 ? (
      <div id={id} role="listbox" aria-label={label} aria-multiselectable={stay || undefined}>
        <p role="option" aria-disabled="true" aria-selected="false" className="sl-none">
          Nothing matches. Try fewer letters.
        </p>
      </div>
    ) : (
      <div
        ref={list}
        className="sl-list"
        role="listbox"
        id={id}
        aria-label={label}
        aria-multiselectable={stay || undefined}
        tabIndex={-1}
        style={{ height: Math.min(rows, found.length) * rowHeight + PAD * 2 }}
        onScroll={(e) => setTop(e.currentTarget.scrollTop)}
      >
        <div role="presentation" style={{ height: found.length * rowHeight + PAD * 2 }}>
          <i
            className="sl-cursor"
            ref={cursor}
            style={{ transform: `translateY(${active * rowHeight + PAD}px)` }}
          />
          {found.slice(from, to).map((o, k) => {
            const i = from + k
            return (
              <div
                key={o.value}
                id={`${id}-${i}`}
                role="option"
                aria-selected={has(chosen, o.value)}
                aria-disabled={o.disabled}
                aria-setsize={found.length}
                aria-posinset={i + 1}
                data-active={i === active}
                className="sl-opt"
                style={{ top: i * rowHeight + PAD, height: rowHeight }}
                onPointerDown={(e) => e.preventDefault()}
                onPointerMove={() => !o.disabled && i !== active && setActive(i)}
                onClick={() => !o.disabled && pick(o)}
              >
                {o.icon ?? (
                  <span aria-hidden className="sl-initial">
                    {o.label.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span>{o.label}</span>
                {o.hint && <small>{o.hint}</small>}
                <i>
                  {has(chosen, o.value) ? (
                    <CheckIcon size={16} className="sl-draw" />
                  ) : (
                    i === active && <ReturnIcon size={15} />
                  )}
                </i>
              </div>
            )
          })}
        </div>
      </div>
    )
  return {
    onKey,
    render,
    count,
    id,
    current: found[active],
    activeId: active >= from && active < to && !found[active]?.disabled ? `${id}-${active}` : undefined,
  }
}
/** The classic select: a field that shows the choice, with the list joined under it. For 4 to 15 options. */
export function Picker({
  label,
  options,
  value,
  defaultValue = "",
  onValueChange,
  name,
  disabled,
  placeholder = "Choose",
}: One & { label?: string; options: Option[]; placeholder?: string }) {
  const [v, set] = useControlled(value, defaultValue, onValueChange),
    [open, setOpen] = useState(false),
    ref = useRef<HTMLButtonElement>(null),
    id = useId()
  const f = useField<{ id?: string; "aria-describedby"?: string; "aria-invalid"?: boolean }>({}),
    now = options.find((o) => o.value === v)
  const take = (o: Option) => {
    set(o.value)
    setOpen(false)
    ref.current?.focus({ preventScroll: true })
  }
  return (
    <>
      <button
        ref={ref}
        type="button"
        {...f}
        className="sl-box sl-picker"
        data-open={open}
        data-bad={f["aria-invalid"] || undefined}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={label ? `${label}${now ? `: ${now.label}` : ""}` : undefined}
        disabled={disabled}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (/^Arrow(Down|Up)$/.test(e.key)) {
            e.preventDefault()
            setOpen(true)
          }
        }}
      >
        {now?.icon ?? <StackIcon />}
        <span data-empty={!now || undefined}>{now?.label ?? placeholder}</span>
        {now?.hint && <small>{now.hint}</small>}
        <DownIcon size={16} className="sl-flip" />
      </button>
      {name && <input type="hidden" disabled={disabled} name={name} value={v} />}
      <Joined
        flush
        open={open}
        onClose={() => setOpen(false)}
        anchor={ref}
        id={id}
        role="listbox"
        label={label ?? "Options"}
        focus
      >
        <div
          className="sl-menu sl-pick-list"
          onKeyDown={(e) => {
            if (e.key === "Tab") setOpen(false)
            rove(e, "[role=option]:not(:disabled)")
            if (e.key.length === 1 && e.key.trim() && !e.altKey && !e.ctrlKey && !e.metaKey) {
              const buttons = [
                ...e.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"),
              ]
              const start = buttons.indexOf(document.activeElement as HTMLButtonElement) + 1
              ;[...buttons.slice(start), ...buttons.slice(0, start)]
                .find((b) => b.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()))
                ?.focus()
            }
          }}
        >
          {options.map((o) => (
            <button
              type="button"
              key={o.value}
              role="option"
              aria-selected={o.value === v}
              disabled={o.disabled}
              className="sl-item-btn"
              onClick={() => take(o)}
            >
              <i className="sl-stop" aria-hidden>
                {o.value === v && <CheckIcon size={14} />}
              </i>
              {o.icon}
              <span>{o.label}</span>
              {o.hint && <small>{o.hint}</small>}
            </button>
          ))}
        </div>
      </Joined>
    </>
  )
}
/** For long lists. Type to sieve; the list opens under the field, in the page. Tested with 10,000 options. */
export function Combobox({
  label,
  options,
  value,
  defaultValue = "",
  onValueChange,
  name,
  disabled,
  placeholder = "Type to search",
  rows = 5,
}: One & { label?: string; options: Option[]; placeholder?: string; rows?: number }) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const chosen = useMemo(() => options.find((o) => o.value === v), [options, v])
  const box = useRef<HTMLSpanElement>(null),
    close = () => {
      setOpen(false)
      setQuery("")
    }
  const s = useSieve(
    options,
    query,
    (o) => {
      set(o.value)
      close()
    },
    rows,
    false,
    open,
  )
  const f = useField<ComponentProps<"input">>({})
  return (
    <div
      className="sl-combo"
      data-open={open}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close()
      }}
    >
      <Box
        innerRef={box}
        bad={!!f["aria-invalid"]}
        before={
          open ? (
            <SearchIcon size={17} />
          ) : (
            (chosen?.icon ?? (
              <span aria-hidden className="sl-initial">
                {chosen?.label.slice(0, 1).toUpperCase() ?? <SearchIcon size={15} />}
              </span>
            ))
          )
        }
        after={open ? s.count : <UpDownIcon size={16} />}
      >
        <input
          {...f}
          aria-label={label}
          role="combobox"
          aria-expanded={open}
          aria-controls={open ? s.id : undefined}
          aria-autocomplete="list"
          aria-activedescendant={open ? s.activeId : undefined}
          autoComplete="off"
          spellCheck={false}
          disabled={disabled}
          placeholder={chosen?.label ?? placeholder}
          value={open ? query : (chosen?.label ?? "")}
          onClick={() => setOpen(true)}
          onChange={(e) => {
            setOpen(true)
            setQuery(e.target.value)
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === "Escape" && open) {
              e.stopPropagation()
              close()
            } else if (!open && e.key === "ArrowDown") {
              e.preventDefault()
              setOpen(true)
            } else if (open && s.onKey(e.key)) e.preventDefault()
          }}
        />
      </Box>
      {name && <input type="hidden" disabled={disabled} name={name} value={v} />}
      <Joined flush open={open} onClose={close} anchor={box}>
        {s.render(label ?? "Options", v)}
      </Joined>
    </div>
  )
}
/** Search everything. Put it in a Dialog, a sidebar or straight on the page. */
export function Command({
  label,
  items,
  placeholder = "Search or jump to",
  rows = 8,
  autoFocus,
}: {
  label: string
  items: (Option & { onSelect: () => void })[]
  placeholder?: string
  rows?: number
  autoFocus?: boolean
}) {
  const [query, setQuery] = useState("")
  const field = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (autoFocus) field.current?.focus({ preventScroll: true })
  }, [autoFocus])
  const s = useSieve(
    items,
    query,
    (o) => {
      setQuery("")
      ;(o as (typeof items)[number]).onSelect()
    },
    rows,
  )
  return (
    <div className="sl-combo sl-command">
      <Box before={<CommandIcon size={19} />} after={s.count}>
        <input
          ref={field}
          data-autofocus={autoFocus || undefined}
          role="combobox"
          aria-label={label}
          aria-expanded
          aria-controls={s.id}
          aria-autocomplete="list"
          aria-activedescendant={s.activeId}
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === "Escape" && query) {
              e.stopPropagation()
              setQuery("")
            } else if (s.onKey(e.key)) e.preventDefault()
          }}
        />
      </Box>
      {s.render(label)}
      <div className="sl-command-end">
        <span>
          <kbd>↑</kbd>
          <kbd>↓</kbd> Move
        </span>
        <button type="button" disabled={!s.current || s.current.disabled} onClick={() => s.onKey("Enter")}>
          <span>{s.current?.label ?? "Run"}</span>
          <ReturnIcon size={15} />
        </button>
      </div>
    </div>
  )
}
