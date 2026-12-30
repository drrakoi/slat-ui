"use client"
import { useId, useState, useSyncExternalStore } from "react"
import { CheckIcon, WarnIcon } from "./icons"
import { Fold } from "./fold"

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

/** Replaces Toast. One line in your layout, usually at the bottom. It covers nothing, never times out, and keeps history. */
export function Ledger({
  idle = "Nothing new.",
}: {
  /** What the line says before anything has happened. Pass null to show nothing until then */ idle?:
    string | null
}) {
  const all = useSyncExternalStore(
    (f) => {
      subs.add(f)
      return () => {
        subs.delete(f)
      }
    },
    () => log,
    () => none,
  )
  const [open, setOpen] = useState(false),
    id = useId(),
    last = all[0]
  const undo = (r: Report) => {
    r.undo?.()
    put(log.map((x) => (x.id === r.id ? { ...x, undo: undefined, text: `${x.text} Undone.` } : x)))
  }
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
export const Toaster = Ledger
