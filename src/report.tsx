"use client"

import { useEffect, useId, useState, useSyncExternalStore } from "react"
import { Fold } from "./fold"
import { CheckIcon, CloseIcon, WarnIcon } from "./icons"

export type Report = { id: number; text: string; at: number; tone?: "warn"; undo?: () => void }
let log: Report[] = []
const none: Report[] = [],
  subs = new Set<() => void>()
const put = (next: Report[]) => {
  log = next
  subs.forEach((f) => f())
}
let n = 0
/** Call from anywhere. For background work; for something the person just pressed, let Button or Confirm say it. */
export function report(text: string, o: { tone?: "warn"; undo?: () => void } = {}) {
  put([{ id: ++n, text, at: Date.now(), ...o }, ...log].slice(0, 100))
}
export const toast = report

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
          (last.tone ? <WarnIcon size={16} /> : <CheckIcon size={16} key={last.id} className="sl-draw" />)}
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
export function Toaster({
  position = "bottom-right",
  duration = 4500,
}: { position?: ToastPosition; duration?: number; idle?: string | null } = {}) {
  const all = useSyncExternalStore(
    subscribe,
    () => log,
    () => none,
  )
  const [since] = useState(() => Date.now())
  const [now, tick] = useState(since)
  const [hidden, hide] = useState<number[]>([])
  const visible = all
    .filter((r) => r.at >= since && r.at + duration > now && !hidden.includes(r.id))
    .slice(0, 3)
  const next = visible.at(-1)?.at
  useEffect(() => {
    if (next === undefined) return
    const timer = setTimeout(
      () => tick(Math.max(Date.now(), next + duration)),
      Math.max(0, next + duration - Date.now()),
    )
    return () => clearTimeout(timer)
  }, [next, duration])
  if (!visible.length) return null
  return (
    <aside className="sl-toaster" data-position={position} aria-label="Notifications" aria-live="polite">
      {visible.map((r) => {
        const dismiss = () => hide((ids) => [r.id, ...ids.slice(0, 99)])
        return (
          <div key={r.id} className="sl-toast" data-tone={r.tone}>
            {r.tone ? <WarnIcon /> : <CheckIcon className="sl-draw" />}
            <span>{r.text}</span>
            {r.undo && (
              <button
                type="button"
                onClick={() => {
                  dismiss()
                  undo(r)
                }}
              >
                Undo
              </button>
            )}
            <button type="button" aria-label="Dismiss" onClick={dismiss}>
              <CloseIcon size={16} />
            </button>
          </div>
        )
      })}
    </aside>
  )
}
