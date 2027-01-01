"use client"

import { useEffect, useId, useRef, useState, useSyncExternalStore, type PointerEvent } from "react"
import { reducedMotion, useIsoLayoutEffect } from "./core"
import { Fold } from "./fold"
import { CheckIcon, CloseIcon, InfoIcon, WarnIcon } from "./icons"

export type ReportOptions = {
  /** `warn` for a failure, `note` for plain information. Leave out for something that worked. */
  tone?: "warn" | "note"
  /** A second, quieter line */
  detail?: string
  undo?: () => void
  /** One thing to do next. Undo takes its place when both are given. */
  action?: { label: string; run: () => void }
}
export type Report = ReportOptions & { id: number; text: string; at: number; busy?: boolean }
let log: Report[] = []
const none: Report[] = [],
  subs = new Set<() => void>()
const put = (next: Report[]) => {
  log = next
  subs.forEach((f) => f())
}
let n = 0
/** Call from anywhere. For background work; for something the person just pressed, let Button or Confirm say it. */
export function report(text: string, o: ReportOptions = {}) {
  put([{ id: ++n, text, at: Date.now(), ...o }, ...log].slice(0, 100))
}
export const toast = report
/** One message that waits with the work, then says how it ended. Returns the same promise, so errors still reach you. */
export function reportWork<T>(
  work: Promise<T>,
  say: {
    busy: string
    done: string | ((value: T) => string)
    failed?: string | ((reason: unknown) => string)
  },
): Promise<T> {
  const id = ++n
  put([{ id, text: say.busy, at: Date.now(), busy: true }, ...log].slice(0, 100))
  const end = (text: string, tone?: "warn") =>
    put(log.map((r) => (r.id === id ? { id, text, at: Date.now(), tone } : r)))
  work.then(
    (v) => end(typeof say.done === "function" ? say.done(v) : say.done),
    (e) =>
      end(typeof say.failed === "function" ? say.failed(e) : (say.failed ?? "That did not work."), "warn"),
  )
  return work
}

function subscribe(f: () => void) {
  subs.add(f)
  return () => {
    subs.delete(f)
  }
}
function undo(r: Report) {
  r.undo?.()
  put(log.map((x) => (x.id === r.id ? { ...x, undo: undefined, text: r.text + " Undone." } : x)))
}
/** Activity history. One line in your layout, usually at the bottom. It covers nothing, never times out, and keeps history. */
export function Ledger({
  idle = "Nothing new.",
}: {
  /** What the line says before anything has happened. Pass null to show nothing until then */ idle?:
    string | null
}) {
  const all = useSyncExternalStore(
    subscribe,
    () => log,
    () => none,
  )
  const [open, setOpen] = useState(false),
    id = useId(),
    last = all[0]
  return (
    <section className={!last && idle === null ? "sl-vh" : "sl-ledger"} aria-label="Activity">
      <div>
        {last &&
          (last.busy ? (
            <i className="sl-ring" aria-hidden />
          ) : last.tone === "warn" ? (
            <WarnIcon size={16} />
          ) : last.tone ? (
            <InfoIcon size={16} />
          ) : (
            <CheckIcon size={16} key={last.id} className="sl-draw" />
          ))}
        <p role="status" data-tone={last?.tone}>
          <span key={last?.id} className={last && "sl-swap"}>
            {last?.text ?? idle}
          </span>
        </p>
        {last?.undo && (
          <button type="button" onClick={() => undo(last)}>
            Undo
          </button>
        )}
        {all.length > 1 && (
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {open ? "Fold" : `${all.length - 1} earlier`}
          </button>
        )}
      </div>
      <Fold open={open && all.length > 1} id={id}>
        <ol>
          {all.slice(1).map((r) => (
            <li key={r.id}>
              <time>{new Date(r.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>
              <span data-tone={r.tone}>{r.text}</span>
              {r.undo && (
                <button type="button" onClick={() => undo(r)}>
                  Undo
                </button>
              )}
            </li>
          ))}
        </ol>
      </Fold>
    </section>
  )
}
export type ToastPosition = `${"top" | "bottom"}-${"left" | "center" | "right"}`
/** Put one in your root layout. It sits in the browser's top layer, so a message is never behind a dialog.
 *  Time stops while the pointer or the keyboard is on a message, or the tab is hidden. Swipe one aside to dismiss it. */
export function Toaster({
  position = "bottom-right",
  duration = 4500,
}: { position?: ToastPosition; duration?: number } = {}) {
  const all = useSyncExternalStore(
    subscribe,
    () => log,
    () => none,
  )
  const box = useRef<HTMLElement>(null)
  const [since] = useState(() => Date.now())
  const [gone, drop] = useState<ReadonlySet<number>>(() => new Set())
  const [held, hold] = useState(false)
  const [blocked, block] = useState(false)
  const visible = all.filter((r) => (r.busy || r.at >= since) && !gone.has(r.id)).slice(0, 3)
  const newest = visible[0]
  const some = visible.length > 0
  // The newest element in the top layer is in front, so move up again for each message and each dialog that opens.
  useIsoLayoutEffect(() => {
    const el = box.current
    if (!el?.showPopover) return
    const raise = () => {
      if (el.matches(":popover-open")) el.hidePopover()
      el.showPopover()
    }
    if (!some) {
      if (el.matches(":popover-open")) el.hidePopover()
      hold(false)
      return
    }
    raise()
    const look = () => block(!!document.querySelector("dialog:modal"))
    const opened = (e: Event) => {
      if (!(e.target instanceof HTMLDialogElement)) return
      if (e.target.open) raise()
      look()
    }
    look()
    document.addEventListener("toggle", opened, true)
    return () => document.removeEventListener("toggle", opened, true)
  }, [some, newest?.id])
  useEffect(() => {
    const look = () => hold(document.hidden)
    document.addEventListener("visibilitychange", look)
    return () => document.removeEventListener("visibilitychange", look)
  }, [])
  return (
    <>
      {/* always mounted: a live region has to exist before its text changes */}
      <div className="sl-vh" role="status">
        {newest && newest.tone !== "warn" ? [newest.text, newest.detail].filter(Boolean).join(" ") : ""}
      </div>
      <div className="sl-vh" role="alert">
        {newest?.tone === "warn" ? [newest.text, newest.detail].filter(Boolean).join(" ") : ""}
      </div>
      <aside
        ref={box}
        popover="manual"
        className="sl-toaster"
        data-position={position}
        aria-label="Notifications"
        onPointerEnter={(e) => e.pointerType === "mouse" && hold(true)}
        onPointerLeave={() => hold(false)}
        onFocus={() => hold(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && hold(false)}
      >
        {visible.map((r) => (
          <Toast
            key={r.id}
            report={r}
            // A modal dialog makes everything outside it inert, so wait until the button can be pressed.
            held={held || (blocked && !!(r.undo || r.action))}
            duration={duration}
            gone={() => drop((ids) => new Set([...ids].slice(-99)).add(r.id))}
          />
        ))}
      </aside>
    </>
  )
}
function Toast({
  report: r,
  held,
  duration,
  gone,
}: {
  report: Report
  held: boolean
  duration: number
  gone: () => void
}) {
  const el = useRef<HTMLDivElement>(null)
  const [leaving, leave] = useState(false)
  const left = useRef(duration),
    from = useRef<number | null>(null),
    end = useRef(gone)
  useIsoLayoutEffect(() => {
    end.current = gone
  })
  useIsoLayoutEffect(() => {
    left.current = duration
  }, [r.at, duration])
  useEffect(() => {
    if (held || r.busy || leaving) return
    const start = Date.now(),
      timer = setTimeout(() => leave(true), Math.max(left.current, 0))
    return () => {
      clearTimeout(timer)
      // never snatch a message away the moment the pointer moves off it
      left.current = Math.max(left.current - (Date.now() - start), 1200)
    }
  }, [held, r.busy, r.at, duration, leaving])
  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(() => end.current(), reducedMotion() ? 0 : 150)
    return () => clearTimeout(timer)
  }, [leaving])
  const slide = (x: number) => {
    el.current!.style.transform = x ? `translateX(${x}px)` : ""
    el.current!.style.opacity = x ? String(Math.max(1 - Math.abs(x) / 240, 0)) : ""
  }
  const release = (e: PointerEvent) => {
    if (from.current === null) return
    const x = e.type === "pointercancel" ? 0 : e.clientX - from.current
    from.current = null
    el.current!.dataset.away = ""
    if (Math.abs(x) < 72) return slide(0)
    slide(Math.sign(x) * 260)
    setTimeout(() => end.current(), reducedMotion() ? 0 : 160)
  }
  const then = r.undo ? { label: "Undo", run: () => undo(r) } : r.action
  return (
    <div
      ref={el}
      className="sl-toast"
      data-tone={r.tone}
      data-leaving={leaving || undefined}
      onPointerDown={(e) => {
        if (e.button || (e.target as Element).closest("button")) return
        from.current = e.clientX
        delete el.current!.dataset.away
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => from.current !== null && slide(e.clientX - from.current)}
      onPointerUp={release}
      onPointerCancel={release}
    >
      {r.busy ? (
        <i className="sl-ring" aria-hidden />
      ) : r.tone === "warn" ? (
        <WarnIcon />
      ) : r.tone ? (
        <InfoIcon />
      ) : (
        <CheckIcon className="sl-draw" />
      )}
      <div>
        {r.text}
        {r.detail && <small>{r.detail}</small>}
      </div>
      {then && !r.busy && (
        <button
          type="button"
          onClick={() => {
            leave(true)
            then.run()
          }}
        >
          {then.label}
        </button>
      )}
      {!r.busy && (
        <button type="button" aria-label="Dismiss" onClick={() => leave(true)}>
          <CloseIcon size={15} />
        </button>
      )}
    </div>
  )
}
