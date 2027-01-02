"use client"

import {
  createContext,
  isValidElement,
  use,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type RefObject,
} from "react"
import { cx, useControlled, useIsoLayoutEffect, useSpring } from "./core"
import { CloseIcon, EyeIcon } from "./icons"

const FieldCtx = createContext<{ id: string; note?: string; bad: boolean } | null>(null)
/** Gives the control inside it a label, a hint and an error, and wires up the ids. */
export function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label: ReactNode
  hint?: ReactNode
  error?: ReactNode
  children: ReactNode
  className?: string
}) {
  const fallback = useId()
  const note = fallback + "n"
  const id = isValidElement<{ id?: string }>(children) ? (children.props.id ?? fallback) : fallback
  return (
    <div className={cx("sl-field", className)}>
      <label className="sl-label" htmlFor={id}>
        {label}
      </label>
      <FieldCtx value={{ id, note: error || hint ? note : undefined, bad: !!error }}>{children}</FieldCtx>
      {(error || hint) && (
        <div
          key={error ? "e" : "h"}
          id={note}
          role={error ? "alert" : undefined}
          className={error ? "sl-err" : "sl-hint"}
        >
          {error || hint}
        </div>
      )}
    </div>
  )
}
export function useField<P extends { id?: string; "aria-describedby"?: string; "aria-invalid"?: unknown }>(
  p: P,
) {
  const f = use(FieldCtx)
  return {
    ...p,
    id: p.id ?? f?.id,
    "aria-describedby": [p["aria-describedby"], f?.note].filter(Boolean).join(" ") || undefined,
    "aria-invalid": (p["aria-invalid"] ?? (f?.bad || undefined)) as boolean | undefined,
  }
}
export const Label = (p: ComponentProps<"label">) => <label {...p} className={cx("sl-label", p.className)} />

/** The filled box around a text control. It gives a short side-to-side nudge at the moment it becomes invalid. */
export function Box({
  bad,
  before,
  after,
  className,
  children,
  innerRef,
}: {
  innerRef?: RefObject<HTMLSpanElement | null>
  bad?: boolean
  before?: ReactNode
  after?: ReactNode
  className?: string
  children: ReactNode
}) {
  const mine = useRef<HTMLSpanElement>(null),
    ref = innerRef ?? mine,
    was = useRef(bad)
  const s = useSpring(
    0,
    (x) => {
      if (ref.current) ref.current.style.transform = x ? `translateX(${x}px)` : ""
    },
    1100,
    15,
  )
  useIsoLayoutEffect(() => {
    if (bad && !was.current) s.kick(260)
    was.current = bad
  }, [bad, s])
  return (
    <span ref={ref} className={cx("sl-box", className)} data-bad={bad || undefined}>
      {before && <span className="sl-box-side">{before}</span>}
      {children}
      {after && <span className="sl-box-side">{after}</span>}
    </span>
  )
}
const type = (el: HTMLInputElement, v: string) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(el, v)
  el.dispatchEvent(new Event("input", { bubbles: true }))
}
/** Clears itself, shows a hidden password, and shows the character budget while editing. */
export function Input({
  className,
  before,
  after,
  clearable,
  onInput,
  innerRef,
  ...props
}: ComponentProps<"input"> & {
  innerRef?: RefObject<HTMLSpanElement | null>
  before?: ReactNode
  after?: ReactNode
  clearable?: boolean
}) {
  const p = useField(props),
    box = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(false),
    [length, setLength] = useState(() => String(p.defaultValue ?? "").length)
  const used = p.value === undefined ? length : String(p.value).length
  const limit = p.maxLength
  const secret = p.type === "password",
    can =
      !p.readOnly &&
      !p.disabled &&
      (clearable ?? (!after && !secret && (!p.type || /^(text|email|search|tel|url)$/.test(p.type))))
  const input = () => box.current!.previousElementSibling as HTMLInputElement
  useEffect(() => {
    if (limit === undefined || p.value !== undefined) return
    const el = input(),
      form = el.form
    const sync = () => setLength(el.value.length)
    const reset = () => queueMicrotask(sync)
    sync()
    form?.addEventListener("reset", reset)
    return () => form?.removeEventListener("reset", reset)
  }, [limit, p.form, p.value])
  return (
    <Box innerRef={innerRef} bad={!!p["aria-invalid"]} className={className} before={before} after={after}>
      <input
        {...p}
        type={secret && shown ? "text" : p.type}
        placeholder={p.placeholder ?? " "}
        onInput={(e) => {
          onInput?.(e)
          if (p.maxLength !== undefined && p.value === undefined) setLength(e.currentTarget.value.length)
        }}
      />
      <span ref={box} className="sl-box-help">
        {limit !== undefined && limit >= 0 && !secret && (
          <small data-low={used >= limit || undefined}>
            <span aria-hidden="true">
              {used} / {limit}
            </span>
            <span className="sl-vh" role="status">
              {limit - used <= 5
                ? `${Math.abs(limit - used)} characters ${used > limit ? "over limit" : "remaining"}`
                : ""}
            </span>
          </small>
        )}
        {can && (
          <button
            type="button"
            className="sl-clear"
            aria-label="Clear"
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => {
              const el = input()
              type(el, "")
              el.focus()
            }}
          >
            <CloseIcon size={16} />
          </button>
        )}
        {secret && (
          <button
            type="button"
            disabled={p.disabled}
            className="sl-reveal"
            aria-label={shown ? "Hide password" : "Show password"}
            aria-pressed={shown}
            onClick={() => setShown(!shown)}
          >
            <EyeIcon size={18} />
          </button>
        )}
      </span>
    </Box>
  )
}
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  const p = useField(props)
  return (
    <Box bad={!!p["aria-invalid"]} className={className}>
      <textarea {...p} />
    </Box>
  )
}
/** An Input with something inside its box: an icon, a unit, a button. */
export const InputGroup = Input
export function InputOTP({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  onComplete,
  ...props
}: Omit<ComponentProps<"input">, "value" | "defaultValue"> & {
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
  onComplete?: (v: string) => void
}) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  return (
    <span className="sl-otp">
      <input
        {...useField(props)}
        inputMode="numeric"
        autoComplete="one-time-code"
        value={v}
        onChange={(e) => {
          props.onChange?.(e)
          const n = e.target.value.replace(/\D/g, "").slice(0, length)
          if (n === v) return
          set(n)
          if (n.length === length) onComplete?.(n)
        }}
      />
      {Array.from({ length }, (_, i) => (
        <b key={i} aria-hidden data-full={i < v.length} data-on={i === Math.min(v.length, length - 1)}>
          {v[i] && <span key={v[i]}>{v[i]}</span>}
        </b>
      ))}
    </span>
  )
}
