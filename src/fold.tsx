"use client"

import { useEffect, useId, useRef, type ReactNode } from "react"
import { cx, useControlled } from "./core"
import { ChevronIcon } from "./icons"
import { Joined } from "./join"

/** Opens content where it is, at any height, without measuring. Everything that would pop up uses this. */
export function Fold({
  open,
  children,
  className,
  ...rest
}: {
  open: boolean
  children: ReactNode
  className?: string
  id?: string
  role?: string
  "aria-label"?: string
}) {
  return (
    <div {...rest} className={cx("sl-fold", className)} inert={!open} data-open={open}>
      <div>{children}</div>
    </div>
  )
}
/** The same, sideways. */
export function FoldX({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <span className="sl-foldx" data-open={open}>
      <span>{children}</span>
    </span>
  )
}

type OpenProps = { open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }

function Section({
  label,
  children,
  on,
  set,
}: {
  label: ReactNode
  children: ReactNode
  on: boolean
  set: (o: boolean) => void
}) {
  const id = useId()
  return (
    <div>
      <button
        type="button"
        className="sl-head"
        aria-expanded={on}
        aria-controls={id}
        onClick={() => set(!on)}
      >
        <span>{label}</span>
        <ChevronIcon size={16} className="sl-turn" />
      </button>
      <Fold open={on} id={id}>
        <div className="sl-in">{children}</div>
      </Fold>
    </div>
  )
}
export function Collapsible({
  label,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
}: OpenProps & { label: ReactNode; children: ReactNode }) {
  const [on, set] = useControlled(open, defaultOpen, onOpenChange)
  return (
    <div className="sl-list-box">
      <Section label={label} on={on} set={set}>
        {children}
      </Section>
    </div>
  )
}
export type AccordionItem = { value: string; label: ReactNode; content: ReactNode }
export function Accordion({
  items,
  multiple,
  value,
  defaultValue = [],
  onValueChange,
}: {
  items: AccordionItem[]
  multiple?: boolean
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (v: string[]) => void
}) {
  const [on, set] = useControlled(value, defaultValue, onValueChange)
  return (
    <div className="sl-list-box">
      {items.map((i) => (
        <Section
          key={i.value}
          label={i.label}
          on={on.includes(i.value)}
          set={(o) => set(o ? (multiple ? [...on, i.value] : [i.value]) : on.filter((v) => v !== i.value))}
        >
          {i.content}
        </Section>
      ))}
    </div>
  )
}

/** Shows on hover, focus and press, so touch and keyboard get it too. The bubble is joined to its word. */
export function Tooltip({
  children,
  text,
  open,
  defaultOpen = false,
  onOpenChange,
}: OpenProps & { children: ReactNode; text: ReactNode }) {
  const [on, set] = useControlled(open, defaultOpen, onOpenChange),
    ref = useRef<HTMLButtonElement>(null),
    id = useId(),
    wait = useRef<ReturnType<typeof setTimeout>>(undefined)
  const go = (v: boolean, ms: number) => {
    clearTimeout(wait.current)
    wait.current = setTimeout(() => set(v), ms)
  }
  useEffect(() => () => clearTimeout(wait.current), [])
  return (
    <>
      <button
        ref={ref}
        type="button"
        className="sl-term"
        aria-describedby={on ? id : undefined}
        onPointerEnter={(e) => e.pointerType === "mouse" && go(true, 180)}
        onPointerLeave={() => go(false, 80)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && go(true, 0)}
        onBlur={() => go(false, 0)}
        onClick={() => go(true, 0)}
      >
        {children}
      </button>
      <Joined
        open={on}
        onClose={() => set(false)}
        anchor={ref}
        copy={children}
        id={id}
        role="tooltip"
        align="center"
        tone="ink"
        className="sl-tip"
      >
        {text}
      </Joined>
    </>
  )
}
/** More about something, joined to the words that opened it. It opens on press, not on hover. */
export function Popover({
  label,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  before,
  after,
}: OpenProps & { label: ReactNode; children: ReactNode; before?: ReactNode; after?: ReactNode }) {
  const [on, set] = useControlled(open, defaultOpen, onOpenChange),
    ref = useRef<HTMLButtonElement>(null),
    id = useId()
  return (
    <span>
      {before}
      <button
        ref={ref}
        type="button"
        className="sl-term sl-term-pill"
        aria-expanded={on}
        aria-controls={on ? id : undefined}
        onClick={() => set(!on)}
      >
        {label}
      </button>
      {after}
      <Joined
        open={on}
        onClose={() => set(false)}
        anchor={ref}
        copy={label}
        id={id}
        role="dialog"
        className="sl-pop"
      >
        {children}
      </Joined>
    </span>
  )
}
export const HoverCard = Popover
