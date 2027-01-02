"use client"

import { createContext, use, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react"
import { cx, useIsoLayoutEffect, useSpring } from "./core"
import { CheckIcon, CopyIcon, InfoIcon, WarnIcon } from "./icons"

type Tone = "plain" | "act" | "good" | "note" | "warn"
export const Alert = ({
  title,
  tone = "plain",
  action,
  children,
}: {
  title: string
  tone?: "plain" | "note" | "warn"
  action?: ReactNode
  children?: ReactNode
}) => (
  <div className="sl-alert" data-tone={tone} role={tone === "warn" ? "alert" : "note"}>
    <span className="sl-signal" aria-hidden>
      {tone === "warn" ? <WarnIcon size={21} /> : <InfoIcon size={21} />}
    </span>
    <div>
      <strong>{title}</strong>
      {children}
    </div>
    {action && <div className="sl-alert-action">{action}</div>}
  </div>
)
export const AspectRatio = ({ ratio = 16 / 9, ...p }: ComponentProps<"div"> & { ratio?: number }) => (
  <div {...p} style={{ aspectRatio: ratio, overflow: "clip", ...p.style }} />
)
export function Avatar({ name, src }: { name: string; src?: string }) {
  const [bad, setBad] = useState<string>()
  const initials = name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
  return (
    <span className="sl-avatar" role="img" aria-label={name}>
      {src && bad !== src ? (
        <img src={src} alt="" onError={() => setBad(src)} />
      ) : (
        <span aria-hidden>{initials}</span>
      )}
    </span>
  )
}
export type TagColor =
  "gray" | "brown" | "orange" | "yellow" | "green" | "teal" | "blue" | "purple" | "pink" | "red"
/** A state in words. `tone` carries meaning. `color` only tells categories apart, and shows no dot unless you ask. */
export const Badge = ({
  tone = "plain",
  color,
  dot = !color,
  ...p
}: Omit<ComponentProps<"span">, "color"> & { tone?: Tone; color?: TagColor; dot?: boolean }) => (
  <span
    {...p}
    data-tone={color ? undefined : tone}
    data-color={color}
    className={cx("sl-badge", p.className)}
  >
    {dot && <i aria-hidden />}
    {p.children}
  </span>
)
export const Card = ({
  title,
  children,
  ...p
}: Omit<ComponentProps<"section">, "title"> & { title?: ReactNode }) => (
  <section {...p} className={cx("sl-card", p.className)}>
    {title && <h3>{title}</h3>}
    {children}
  </section>
)
export const Empty = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="sl-empty">
    <strong>{title}</strong>
    {children}
  </div>
)
export const Item = ({
  before,
  title,
  hint,
  after,
}: {
  before?: ReactNode
  title: ReactNode
  hint?: ReactNode
  after?: ReactNode
}) => (
  <div className="sl-item">
    {before}
    <div>
      {title}
      {hint && <small>{hint}</small>}
    </div>
    {after}
  </div>
)
export const Kbd = (p: ComponentProps<"kbd">) => <kbd {...p} className={cx("sl-kbd", p.className)} />
export const Separator = ({ orientation = "horizontal" }: { orientation?: "horizontal" | "vertical" }) =>
  orientation === "horizontal" ? (
    <hr className="sl-sep" />
  ) : (
    <div role="separator" aria-orientation="vertical" className="sl-sep" />
  )
export const Skeleton = ({
  width = "100%",
  height,
}: {
  width?: string | number
  height?: string | number
}) => <span className="sl-skel" aria-hidden style={{ width, height }} />
export const Spinner = ({ label = "Loading" }: { label?: string }) => (
  <span className="sl-spin" role="status" aria-label={label}>
    <i />
    <i />
    <i />
  </span>
)
export const ScrollArea = ({ label, ...p }: ComponentProps<"div"> & { label: string }) => (
  <div {...p} tabIndex={0} role="group" aria-label={label} className={cx("sl-scroll", p.className)} />
)
export const Typography = (p: ComponentProps<"div">) => <div {...p} className={cx("sl-prose", p.className)} />

const DirCtx = createContext<"ltr" | "rtl">("ltr")
export const useDirection = () => use(DirCtx)
export const Direction = ({ dir, children }: { dir: "ltr" | "rtl"; children: ReactNode }) => (
  <DirCtx value={dir}>
    <div dir={dir}>{children}</div>
  </DirCtx>
)

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [said, setSaid] = useState("")
  useEffect(() => {
    if (!said) return
    const t = setTimeout(() => setSaid(""), 2000)
    return () => clearTimeout(t)
  }, [said])
  return (
    <div className="sl-code">
      <header>
        <span>{title}</span>
        <button
          type="button"
          className="sl-btn sl-icon"
          data-tone="quiet"
          aria-label={said || "Copy"}
          onClick={() => {
            Promise.resolve()
              .then(() => navigator.clipboard.writeText(code))
              .then(
                () => setSaid("Copied"),
                () => setSaid("Select it to copy"),
              )
          }}
        >
          {said === "Copied" ? <CheckIcon size={16} className="sl-draw" /> : <CopyIcon size={16} />}
          <span className="sl-vh" role="status">
            {said}
          </span>
        </button>
      </header>
      <pre tabIndex={0} aria-label={title ?? "Code"}>
        {code}
      </pre>
    </div>
  )
}

function Bar({ share }: { share: number }) {
  const ref = useRef<HTMLElement>(null)
  const s = useSpring(
    0,
    (y) => {
      if (ref.current) ref.current.style.clipPath = `inset(${100 - Math.max(y, 0)}% 0 0 0 round 7px)`
    },
    260,
    26,
  )
  useIsoLayoutEffect(() => s.to(share * 100), [share, s])
  return <i ref={ref} />
}
/** One series of bars. The caption reads out the bar under the pointer or focus, so there is no floating tooltip. */
export function Chart({
  title,
  data,
  format = String,
  height = 140,
}: {
  title: string
  data: { label: string; value: number }[]
  format?: (n: number) => string
  height?: number
}) {
  const [at, setAt] = useState<number | null>(null)
  const top = data.reduce((max, d) => Math.max(max, d.value), 0),
    d = at === null ? null : data[at]
  const labels = data.length <= 7 ? data : data.filter((_, i) => i === 0 || i === data.length - 1)
  return (
    <figure className="sl-chart" style={{ "--ht": `${height}px` } as React.CSSProperties}>
      <figcaption>
        <strong>{title}</strong>
        <span aria-live="polite">
          {d ? `${d.label}: ${format(d.value)}` : data.length ? `Highest: ${format(top)}` : "No data"}
        </span>
      </figcaption>
      <div
        data-hot={!!d || undefined}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setAt(null)
        }}
        onPointerLeave={(e) => {
          const i = Array.from(e.currentTarget.children).indexOf(document.activeElement!)
          setAt(i < 0 ? null : i)
        }}
        onKeyDown={(e) => {
          const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
          if (k) {
            e.preventDefault()
            const i = Array.from(e.currentTarget.children).indexOf(e.target as Element)
            const step = getComputedStyle(e.currentTarget).direction === "rtl" ? -k : k
            ;(e.currentTarget.children[i + step] as HTMLElement | undefined)?.focus({ preventScroll: true })
          }
        }}
      >
        {data.map((b, i) => (
          <button
            type="button"
            key={i}
            tabIndex={i === (d ? at : 0) ? 0 : -1}
            data-at={i === at || undefined}
            aria-label={`${b.label}: ${format(b.value)}`}
            onPointerMove={(e) => {
              if (e.pointerType !== "touch" && (e.movementX || e.movementY)) setAt(i)
            }}
            onFocus={() => setAt(i)}
            onClick={() => setAt(i)}
          >
            <Bar share={top ? Math.max(0, b.value) / top : 0} />
          </button>
        ))}
      </div>
      <footer aria-hidden data-ends={labels !== data || undefined}>
        {labels.map((b, i) => (
          <span key={i}>{b.label}</span>
        ))}
      </footer>
    </figure>
  )
}
