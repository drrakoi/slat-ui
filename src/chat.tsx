"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Select, type Option } from "./choice"
import { useControlled } from "./core"
import { Fold } from "./fold"
import { ArrowDownIcon, ChevronIcon, CloseIcon, FileIcon } from "./icons"
import { Avatar } from "./show"

export const Bubble = ({ children }: { children: ReactNode }) => <div className="sl-bubble">{children}</div>
export const Message = ({
  from,
  side = "start",
  time,
  children,
}: {
  from: string
  side?: "start" | "end"
  time?: string
  children: ReactNode
}) => (
  <article className="sl-msg" data-side={side} aria-label={`${from}${time ? `, ${time}` : ""}`}>
    <Avatar name={from} />
    <div>
      <Bubble>{children}</Bubble>
      {time && <small>{time}</small>}
    </div>
  </article>
)
/** A line across a conversation: a date, or "Mara joined". */
export const Marker = ({ children }: { children: ReactNode }) => <div className="sl-marker">{children}</div>
export function Attachment({
  name,
  size,
  progress,
  onRemove,
}: {
  name: string
  size?: string
  progress?: number
  onRemove?: () => void
}) {
  if (progress !== undefined) progress = Math.max(0, Math.min(progress, 100))
  const busy = progress !== undefined && progress < 100
  return (
    <div className="sl-attach">
      <b aria-hidden>
        <FileIcon />
      </b>
      <span title={name}>
        <span>{name}</span>
        <small>{busy ? `Uploading, ${progress}%` : size}</small>
      </span>
      {onRemove && (
        <button
          type="button"
          className="sl-btn sl-icon"
          data-tone="quiet"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
        >
          <CloseIcon size={16} />
        </button>
      )}
      {busy && <i style={{ transform: `scaleX(${progress! / 100})`, width: "100%" }} />}
    </div>
  )
}
/** Stays at the newest message, unless the reader has scrolled up. Then it counts what they missed. */
export function MessageScroller({
  label,
  count,
  children,
}: {
  label: string
  count: number
  children: ReactNode
}) {
  const box = useRef<HTMLDivElement>(null),
    stuck = useRef(true),
    seen = useRef(count)
  const [missed, setMissed] = useState(0)
  const down = () => {
    const el = box.current!
    el.scrollTop = el.scrollHeight
    stuck.current = true
    seen.current = count
    setMissed(0)
  }
  useEffect(() => {
    if (stuck.current) down()
    else setMissed(Math.max(0, count - seen.current))
  }, [count])
  return (
    <div className="sl-chat">
      <div
        ref={box}
        role="log"
        aria-label={label}
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget
          stuck.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40
          if (stuck.current) {
            seen.current = count
            setMissed(0)
          }
        }}
      >
        {children}
      </div>
      {missed > 0 && (
        <button type="button" className="sl-btn" data-tone="act" onClick={down}>
          <ArrowDownIcon size={16} />
          {missed} new
        </button>
      )}
    </div>
  )
}
export type Question = { id: string; ask: string; options: Option[] }
/** One question at a time. Answers fold into lines you can press to change. */
export function Questionnaire({
  questions,
  value,
  defaultValue = {},
  onValueChange,
  onDone,
}: {
  questions: Question[]
  value?: Record<string, string>
  defaultValue?: Record<string, string>
  onValueChange?: (v: Record<string, string>) => void
  onDone?: (v: Record<string, string>) => void
}) {
  const [v, set] = useControlled(value, defaultValue, onValueChange)
  const [at, setAt] = useState(0)
  const [pick, setPick] = useState<string>()
  const q = questions[at],
    now = q && (pick ?? v[q.id] ?? q.options.find((o) => !o.disabled)?.value)
  const open = (i: number) => {
    setPick(undefined)
    setAt(i)
  }
  return (
    <div className="sl-quest">
      {questions.map((x, i) =>
        i === at ? (
          <section key={x.id} aria-label={`Question ${i + 1} of ${questions.length}`}>
            <strong>{x.ask}</strong>
            <Select fill label={x.ask} options={x.options} value={now} onValueChange={setPick} />
            <div>
              <button
                type="button"
                className="sl-btn"
                data-tone="act"
                disabled={!q?.options.some((o) => !o.disabled && o.value === now)}
                onClick={() => {
                  const n = { ...v, [x.id]: now! }
                  set(n)
                  const next = questions.findIndex((y) => !(y.id in n))
                  open(next < 0 ? questions.length : next)
                  if (next < 0) onDone?.(n)
                }}
              >
                {i === questions.length - 1 ? "Finish" : "Next"}
              </button>
            </div>
          </section>
        ) : v[x.id] !== undefined ? (
          <button
            type="button"
            key={x.id}
            aria-label={`${x.ask} ${x.options.find((o) => o.value === v[x.id])?.label}. Change`}
            onClick={() => open(i)}
          >
            <span>{x.ask}</span>
            <b>{x.options.find((o) => o.value === v[x.id])?.label}</b>
            <ChevronIcon size={16} />
          </button>
        ) : null,
      )}
    </div>
  )
}
export type TraceStep = {
  id: string
  label: string
  start: number
  ms: number
  tone?: "warn"
  detail?: ReactNode
  steps?: TraceStep[]
}
/** What ran, when and for how long. Steps open in place. */
export function Trace({
  label,
  steps,
  total,
  format = (ms) => (ms >= 1000 ? `${(ms / 1000).toFixed(1)} s` : `${ms} ms`),
}: {
  label: string
  steps: TraceStep[]
  total?: number
  format?: (ms: number) => string
}) {
  const end = Math.max(1, total ?? steps.reduce((max, s) => Math.max(max, s.start + s.ms), 0))
  return (
    <ol className="sl-trace" aria-label={label}>
      {steps.map((s) => (
        <TraceLine key={s.id} s={s} end={end} format={format} />
      ))}
    </ol>
  )
}
function TraceLine({ s, end, format }: { s: TraceStep; end: number; format: (ms: number) => string }) {
  const [on, set] = useState(false)
  const row = {
    className: "sl-trace-row",
    "data-tone": s.tone,
    style: {
      "--w": `${Math.max((s.ms / end) * 100, 1)}%`,
      "--l": `${(s.start / end) * 100}%`,
    } as React.CSSProperties,
  }
  const more = !!(s.steps || s.detail)
  const cells = (
    <>
      <span>
        {more && <ChevronIcon size={14} className="sl-turn" />}
        {s.label}
        {s.tone === "warn" && " (failed)"}
      </span>
      <i aria-hidden />
      <span>{format(s.ms)}</span>
    </>
  )
  return (
    <li>
      {more ? (
        <button type="button" {...row} aria-expanded={on} onClick={() => set(!on)}>
          {cells}
        </button>
      ) : (
        <div {...row}>{cells}</div>
      )}
      {more && (
        <Fold open={on}>
          {s.detail}
          {s.steps && <Trace label={s.label} steps={s.steps} total={end} format={format} />}
        </Fold>
      )}
    </li>
  )
}
