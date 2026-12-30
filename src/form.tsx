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
  type FormEvent,
  type ReactNode,
} from "react"
import { cx, reducedMotion, useIsoLayoutEffect } from "./core"
import { Button } from "./action"
import { Fold } from "./fold"
import { CheckIcon, CloseIcon, PlusIcon } from "./icons"
import { Fuse } from "./motion"
import { Field } from "./text"

type Part = {
  id: string
  label: string
  done: boolean
  bad: boolean
  needed: boolean
  el: HTMLElement | null
}
const Ctx = createContext<{
  put(p: Part): void
  drop(id: string): void
  tried: boolean
  calm(then: () => void): void
} | null>(null)

/** Every answer that holds up takes colour and joins the ones around it, so progress is something you see grow.
 *  What is open stays neutral, and a mistake stands apart in red. When everything is answered the footer joins in too.
 *  The footer counts what is left, names it, and takes you there. */
export function Form({
  children,
  submit,
  onSubmit,
  ready = "Everything is in place",
  label,
  columns = 2,
}: {
  children: ReactNode
  submit: string
  label: string
  ready?: string
  columns?: 1 | 2
  /** Return words to show on the button. Throw to show an error. */ onSubmit: () =>
    void | string | Promise<string | void>
}) {
  const [parts, setParts] = useState<Part[]>([])
  const [tried, setTried] = useState(false),
    sheet = useRef<HTMLFormElement>(null)
  // a question left alone in its row takes the whole row, so the sheet never has a hole in it
  useIsoLayoutEffect(() => {
    let half: Element | null = null
    for (const grid of sheet.current?.querySelectorAll("[data-grid]") ?? []) {
      half = null
      for (const c of [...grid.children].filter((e) => e.classList.contains("sl-cell"))) {
        c.removeAttribute("data-alone")
        if (c.hasAttribute("data-wide")) {
          half?.setAttribute("data-alone", "")
          half = null
        } else half = half ? null : c
      }
      half?.setAttribute("data-alone", "")
    }
  })
  const button = useRef<HTMLButtonElement>(null)
  const put = useCallback(
    (p: Part) =>
      setParts((all) => {
        const i = all.findIndex((x) => x.id === p.id)
        if (i < 0) return [...all, p]
        const next = [...all]
        next[i] = p
        return next
      }),
    [],
  )
  const drop = useCallback((id: string) => setParts((all) => all.filter((x) => x.id !== id)), [])
  // An error that appears between press and release moves the page under the finger, and the click is lost.
  // So anything that changes the layout waits until the press is over.
  const pressing = useRef(false)
  const pending = useRef(new Set<() => void>())
  useEffect(() => {
    const on = () => {
        pressing.current = true
      },
      off = () => {
        pressing.current = false
        for (const then of pending.current) setTimeout(then)
        pending.current.clear()
      }
    addEventListener("pointerdown", on, true)
    addEventListener("pointerup", off, true)
    addEventListener("pointercancel", off, true)
    return () => {
      removeEventListener("pointerdown", on, true)
      removeEventListener("pointerup", off, true)
      removeEventListener("pointercancel", off, true)
    }
  }, [])
  const calm = useCallback((then: () => void) => {
    if (pressing.current) pending.current.add(then)
    else then()
  }, [])
  const ctx = useMemo(() => ({ put, drop, tried, calm }), [put, drop, tried, calm])
  const asked = parts
      .filter((p) => p.needed)
      .sort((a, b) => (a.el && b.el && a.el.compareDocumentPosition(b.el) & 2 ? 1 : -1)),
    missing = asked.filter((p) => !p.done)
  const whole = !missing.length
  const go = (p: Part) => {
    p.el?.scrollIntoView({ block: "nearest", behavior: reducedMotion() ? "instant" : "smooth" })
    p.el
      ?.querySelector<HTMLElement>("input:not([type=hidden]), select, textarea, button, [tabindex='0']")
      ?.focus({ preventScroll: true })
  }
  const stop = (e: FormEvent) => {
    e.preventDefault()
    button.current?.click()
  }
  const stamp = parts.map((p) => p.id + p.done + p.bad).join()
  return (
    <Ctx value={ctx}>
      <Stamp value={stamp}>
        <form
          ref={sheet}
          className="sl-form"
          data-columns={columns}
          noValidate
          aria-label={label}
          onSubmit={stop}
        >
          <Group stamp={stamp}>{children}</Group>
          <div className="sl-form-end" data-whole={whole}>
            <div className="sl-steps" aria-hidden data-whole={whole}>
              {asked.map((p) => (
                <i key={p.id} data-on={p.done} />
              ))}
            </div>
            <div role="status">
              {whole ? (
                <strong key="ok" className="sl-swap">
                  {ready}
                </strong>
              ) : (
                <span key="no">{missing.length} left: </span>
              )}
              {!whole &&
                missing.slice(0, 3).map((p) => (
                  <button type="button" className="sl-term" key={p.id} onClick={() => go(p)}>
                    {p.label}
                  </button>
                ))}
              {missing.length > 3 && <span>and {missing.length - 3} more</span>}
            </div>
            <Button
              tone="act"
              onClick={(e) => {
                if (!whole) {
                  e.preventDefault()
                  setTried(true)
                  go(missing[0]!)
                }
              }}
              onRun={async () => {
                const said = await onSubmit()
                setTried(false)
                return said
              }}
            >
              <span
                ref={(el) => {
                  button.current = el?.closest("button") ?? null
                }}
              >
                {submit}
              </span>
            </Button>
          </div>
        </form>
      </Stamp>
    </Ctx>
  )
}
const Stamp = createContext("")
const Group = ({ stamp, children }: { stamp: string; children: ReactNode }) => (
  <div className="sl-form-grid" data-grid>
    <Fuse at={stamp} radius={22} reach={40} trace="none" />
    {children}
  </div>
)
/** A titled part of a longer form. Its answers join with each other. */
export function FormSection({
  title,
  hint,
  children,
}: {
  title: string
  hint?: ReactNode
  children: ReactNode
}) {
  const stamp = use(Stamp),
    id = useId()
  return (
    <section className="sl-form-part" aria-labelledby={id}>
      <header>
        <h3 id={id}>{title}</h3>
        {hint && <p>{hint}</p>}
      </header>
      <Group stamp={stamp}>{children}</Group>
    </section>
  )
}
/** One question. `value` is the answer so far; `check` returns what is wrong with it, or nothing.
 *  Mistakes are only pointed out after the person has left the field, or tried to submit. */
export function FormField<V>({
  name,
  label,
  hint,
  value,
  check,
  optional,
  wide,
  group,
  children,
}: {
  name: string
  label: string
  hint?: ReactNode
  value: V
  check?: (v: V) => string | undefined
  optional?: boolean
  wide?: boolean
  /** Set when the control is a set of inputs, such as Select */ group?: boolean
  children: ReactNode
}) {
  const form = use(Ctx)
  if (!form) throw new Error("Slat: put <FormField> inside a <Form>.")
  const cell = useRef<HTMLDivElement>(null),
    [left, setLeft] = useState(false)
  const empty =
    value === undefined ||
    value === null ||
    (typeof value === "string" && !value.trim()) ||
    (Array.isArray(value) && !value.length)
  const wrong = empty ? (optional ? undefined : "Still needed") : check?.(value)
  const done = !empty && !wrong,
    { put, drop, tried } = form
  const error = wrong && (tried || (left && !empty)) ? wrong : undefined,
    bad = !!error
  useIsoLayoutEffect(() => {
    put({
      id: name,
      label,
      done: done || (!!optional && empty),
      bad,
      needed: !optional || !empty,
      el: cell.current,
    })
  }, [name, label, done, bad, optional, empty, put])
  useIsoLayoutEffect(() => () => drop(name), [name, drop])
  const note = hint
  return (
    <div
      ref={cell}
      className={cx("sl-cell", error && "sl-cell-bad")}
      data-wide={wide || undefined}
      data-fuse={done && !error}
      data-done={done || undefined}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) form.calm(() => setLeft(true))
      }}
    >
      {group ? (
        <div className="sl-field">
          <span className="sl-label" aria-hidden>
            {label}
            {optional && <i>Optional</i>}
          </span>
          {children}
          {(error || note) && (
            <div
              key={error ? 1 : 0}
              role={error ? "alert" : undefined}
              className={error ? "sl-err" : "sl-hint"}
            >
              {error || note}
            </div>
          )}
        </div>
      ) : (
        <Field
          label={
            optional ? (
              <>
                {label}
                <i>Optional</i>
              </>
            ) : (
              label
            )
          }
          hint={note}
          error={error}
        >
          {children}
        </Field>
      )}
      <CheckIcon size={14} className="sl-cell-tick" />
    </div>
  )
}
/** Rows a person can add and remove, for "one or more of these" inside a form. */
export function Repeat<T>({
  items,
  onItemsChange,
  blank,
  children,
  add = "Add another",
  name,
  min = 0,
}: {
  items: T[]
  onItemsChange: (i: T[]) => void
  blank: () => T
  children: (item: T, set: (t: T) => void, index: number) => ReactNode
  add?: string
  name: string
  min?: number
}) {
  const ids = useRef<number[]>([]),
    n = useRef(0),
    root = useRef<HTMLDivElement>(null)
  while (ids.current.length < items.length) ids.current.push(n.current++)
  return (
    <div ref={root} className="sl-repeat">
      {items.map((it, i) => (
        <Arrive key={ids.current[i]}>
          <div className="sl-repeat-row" role="group" aria-label={`${name} ${i + 1}`}>
            <div>{children(it, (t) => onItemsChange(items.map((x, j) => (j === i ? t : x))), i)}</div>
            <Button
              className="sl-icon"
              tone="quiet"
              aria-label={`Remove ${name.toLowerCase()} ${i + 1}`}
              disabled={items.length <= min}
              icon={<CloseIcon size={15} />}
              onClick={() => {
                ids.current.splice(i, 1)
                onItemsChange(items.filter((_, j) => j !== i))
                root.current?.querySelector<HTMLElement>(".sl-repeat-add")?.focus()
              }}
            />
          </div>
        </Arrive>
      ))}
      <Button
        className="sl-repeat-add"
        tone="quiet"
        icon={<PlusIcon size={16} />}
        onClick={() => {
          onItemsChange([...items, blank()])
          setTimeout(() => {
            const all = root.current?.querySelectorAll<HTMLElement>(".sl-repeat-row")
            all?.[all.length - 1]?.querySelector("input")?.focus({ preventScroll: true })
          }, 50)
        }}
      >
        {add}
      </Button>
    </div>
  )
}
function Arrive({ children }: { children: ReactNode }) {
  const [on, set] = useState(false)
  useEffect(() => set(true), [])
  return <Fold open={on}>{children}</Fold>
}
