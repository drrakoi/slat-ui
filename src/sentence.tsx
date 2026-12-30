"use client"
import { Children, isValidElement, useId, useMemo, useRef, useState, type ReactNode } from "react"
import { CheckIcon, DownIcon } from "./icons"
import { Joined, rove } from "./join"
import { Fuse } from "./motion"

/** A form that reads like a sentence. Text and `Blank`s sit side by side; colour runs through the words as they are answered. */
export function Sentence({ children, label }: { children: ReactNode; label: string }) {
  // each blank colours itself and the words after it, up to the next blank
  let on = false,
    k = 0
  const parts: ReactNode[] = []
  const marks: string[] = []
  Children.forEach(children, (c) => {
    if (typeof c === "string")
      for (const w of c.split(/\s+/).filter(Boolean)) {
        marks.push(on ? "1" : "0")
        parts.push(
          <span key={k++} data-fuse={on}>
            {w}
          </span>,
        )
      }
    else if (isValidElement<BlankProps>(c)) {
      const v = c.props.value
      on = Array.isArray(v) ? v.length > 0 : v !== undefined && v !== ""
      marks.push(on ? `1${v}` : "0")
      parts.push(
        <span key={k++} data-fuse={on} className="sl-blank-slot">
          {c}
        </span>,
      )
    }
  })
  return (
    <div className="sl-sentence" role="group" aria-label={label}>
      <Fuse at={marks.join()} radius={20} reach={46} trace="none" />
      {parts}
    </div>
  )
}
export type BlankProps = {
  label: string
  placeholder: string
  value: string | string[] | undefined
  onValueChange: (v: any) => void
  options?: { value: string; label: string; hint?: string }[]
  /** Your own panel, such as a calendar or a slider */ children?: ReactNode
  /** How the answer reads in the sentence */ say?: (v: any) => ReactNode
}
/** One gap in a Sentence. Give it a list of options, with an array as value for several, or your own panel. */
export function Blank({ label, placeholder, value, onValueChange, options, children, say }: BlankProps) {
  const [open, setOpen] = useState(false),
    ref = useRef<HTMLButtonElement>(null),
    id = useId()
  const many = Array.isArray(value),
    has = (v: string) => (many ? value.includes(v) : value === v),
    full = many ? value.length > 0 : !!value
  const words = useMemo(() => {
    if (!full) return placeholder
    if (say) return say(value)
    const n = (many ? value : [value!]).map((v) => options?.find((o) => o.value === v)?.label ?? v)
    return n.length > 1 ? `${n.slice(0, -1).join(", ")} and ${n.at(-1)}` : n[0]
  }, [value, full, many, options, placeholder, say])
  const face = (
    <>
      <span>{words}</span>
      <DownIcon size={18} className="sl-flip" />
    </>
  )
  return (
    <>
      <button
        ref={ref}
        type="button"
        className="sl-blank"
        data-full={full}
        aria-haspopup={options ? "listbox" : "dialog"}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`${label}: ${full ? "" : "not chosen, "}${typeof words === "string" ? words : ""}`}
        onClick={() => setOpen(!open)}
      >
        {face}
      </button>
      <Joined
        open={open}
        onClose={() => setOpen(false)}
        anchor={ref}
        copy={<span className="sl-blank">{face}</span>}
        id={id}
        role={options ? "listbox" : "dialog"}
        label={label}
        reserveBelow
        focus
        className="sl-blank-panel"
      >
        {options ? (
          <div
            className="sl-menu"
            aria-multiselectable={many || undefined}
            onKeyDown={(e) => rove(e, "[role=option]")}
          >
            {options.map((o) => (
              <button
                type="button"
                key={o.value}
                role="option"
                aria-selected={has(o.value)}
                className="sl-item-btn"
                onClick={() => {
                  if (many)
                    onValueChange(has(o.value) ? value.filter((x) => x !== o.value) : [...value, o.value])
                  else {
                    onValueChange(o.value)
                    setOpen(false)
                    ref.current?.focus({ preventScroll: true })
                  }
                }}
              >
                <span>{o.label}</span>
                {o.hint && <small>{o.hint}</small>}
                <i>{has(o.value) && <CheckIcon size={16} />}</i>
              </button>
            ))}
          </div>
        ) : (
          children
        )}
      </Joined>
    </>
  )
}
