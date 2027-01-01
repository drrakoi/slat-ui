"use client"

import { useId, useRef, useState, type ReactNode } from "react"
import { Button } from "./action"
import { clamp, useControlled } from "./core"
import { Input } from "./text"

/** Two non-interactive visual layers. Position is the percentage of the left layer exposed. */
export function Wipe({ left, right, position }: { left: ReactNode; right: ReactNode; position: number }) {
  const x = Number.isFinite(position) ? clamp(position, 0, 100) : 50
  return (
    <div className="sl-wipe" inert>
      <div>{right}</div>
      <div style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>{left}</div>
    </div>
  )
}

export function ProofCompare({
  label,
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  value,
  defaultValue = 50,
  onValueChange,
  disabled,
}: {
  label: string
  before: ReactNode
  after: ReactNode
  beforeLabel?: string
  afterLabel?: string
  value?: number
  defaultValue?: number
  onValueChange?: (n: number) => void
  disabled?: boolean
}) {
  const [raw, set] = useControlled(value, defaultValue, onValueChange)
  const x = Number.isFinite(raw) ? clamp(Math.round(raw), 0, 100) : 50
  return (
    <figure className="sl-proof">
      <div className="sl-proof-frame">
        <Wipe position={x} left={before} right={after} />
        <div aria-hidden className="sl-divider" style={{ left: x + "%" }}>
          <b style={{ transform: `translateX(${17 - x * 0.34}px)` }}>‹ ›</b>
        </div>
        <input
          type="range"
          dir="ltr"
          aria-label={label}
          aria-valuetext={`${beforeLabel} ${x}%, ${afterLabel} ${100 - x}%`}
          value={x}
          disabled={disabled}
          onChange={(e) => set(e.target.valueAsNumber)}
        />
      </div>
      <figcaption dir="ltr">
        <bdi>{beforeLabel}</bdi>
        <span>
          {x}% / {100 - x}%
        </span>
        <bdi>{afterLabel}</bdi>
      </figcaption>
    </figure>
  )
}

/** Stage edits against a saved value, with one level of undo. */
export function useCheckpoint<T>(initial: T) {
  const [state, update] = useState<{ saved: T; draft: T; previous?: { value: T } }>({
    saved: initial,
    draft: initial,
  })
  const dirty = !Object.is(state.draft, state.saved)
  return {
    previous: state.previous,
    saved: state.saved,
    draft: state.draft,
    dirty,
    canUndo: !!state.previous && !dirty,
    edit: (draft: T) => update((s) => ({ ...s, draft })),
    discard: () => update((s) => ({ ...s, draft: s.saved })),
    commit: () =>
      update((s) =>
        Object.is(s.draft, s.saved) ? s : { saved: s.draft, draft: s.draft, previous: { value: s.saved } },
      ),
    undo: () =>
      update((s) =>
        s.previous && Object.is(s.draft, s.saved) ? { saved: s.previous.value, draft: s.previous.value } : s,
      ),
  }
}

export function RevisionField({
  label,
  initialValue,
  onCommit,
  disabled,
}: {
  label: string
  initialValue: string
  onCommit?: (next: string) => void
  disabled?: boolean
}) {
  const id = useId(),
    field = useCheckpoint(initialValue),
    input = useRef<HTMLInputElement>(null)
  const save = () => {
    if (!field.dirty || disabled) return
    field.commit()
    onCommit?.(field.draft)
    input.current?.focus()
  }
  return (
    <div className="sl-revision">
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        ref={input}
        value={field.draft}
        disabled={disabled}
        aria-describedby={id + "-state"}
        onChange={(e) => field.edit(e.target.value)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return
          if (e.key === "Enter") {
            e.preventDefault()
            save()
          }
          if (e.key === "Escape" && field.dirty) {
            e.preventDefault()
            e.stopPropagation()
            field.discard()
          }
        }}
      />
      <div className="sl-revision-foot">
        <span id={id + "-state"} role="status">
          {field.dirty ? (
            <>
              Was <del>{field.saved || "Empty"}</del>
            </>
          ) : field.canUndo ? (
            "Applied"
          ) : (
            "Edit to compare"
          )}
        </span>
        {field.dirty ? (
          <>
            <Button
              disabled={disabled}
              tone="quiet"
              onClick={() => {
                field.discard()
                input.current?.focus()
              }}
            >
              Discard
            </Button>
            <Button disabled={disabled} tone="act" onClick={save}>
              Apply
            </Button>
          </>
        ) : (
          field.canUndo && (
            <Button
              tone="quiet"
              disabled={disabled}
              onClick={() => {
                field.undo()
                onCommit?.(field.previous!.value)
                input.current?.focus()
              }}
            >
              Undo
            </Button>
          )
        )}
      </div>
    </div>
  )
}

export type Share = { id: string; label: string; amount: number; locked?: boolean }

function shareTotal(items: readonly Share[]) {
  const total = items.reduce((n, item) => n + item.amount, 0)
  if (
    !Number.isSafeInteger(total) ||
    items.some((i) => i.amount < 0 || !Number.isInteger(i.amount)) ||
    new Set(items.map((i) => i.id)).size !== items.length
  )
    throw new RangeError("Allocation needs unique IDs and non-negative integer shares with a safe total.")
  return total
}

/** Allocate integer units by largest remainder, preserving locked shares and the original total. */
export function rebalance(items: readonly Share[], id: string, amount: number): Share[] {
  shareTotal(items)
  const target = items.find((i) => i.id === id)
  const others = items.filter((i) => i.id !== id && !i.locked)
  if (!target || target.locked || !others.length || !Number.isFinite(amount)) return [...items]
  const pool = others.reduce((n, i) => n + i.amount, 0)
  const next = clamp(Math.round(amount), 0, pool + target.amount)
  const remaining = pool + target.amount - next
  // Integer division keeps the sum exact even when the intermediate product exceeds MAX_SAFE_INTEGER.
  const denominator = BigInt(pool || others.length)
  const ranked = others
    .map((item) => {
      const numerator = BigInt(remaining) * BigInt(pool ? item.amount : 1)
      return { item, amount: Number(numerator / denominator), fraction: Number(numerator % denominator) }
    })
    .sort((a, b) => b.fraction - a.fraction)
  const extra = remaining - ranked.reduce((n, row) => n + row.amount, 0)
  const shares = new Map(ranked.map((row, i) => [row.item.id, row.amount + Number(i < extra)]))
  shares.set(id, next)
  return items.map((i) => (shares.has(i.id) ? { ...i, amount: shares.get(i.id)! } : i))
}

export function Allocation({
  label,
  value,
  defaultValue = [],
  onValueChange,
  disabled,
}: {
  label: string
  value?: Share[]
  defaultValue?: Share[]
  onValueChange?: (v: Share[]) => void
  disabled?: boolean
}) {
  const [items, set] = useControlled(value, defaultValue, onValueChange)
  const start = useRef<Share[] | null>(null)
  const endDrag = () => {
    start.current = null
  }
  const total = shareTotal(items)
  const available = items.filter((i) => !i.locked)
  const limit = available.reduce((n, i) => n + i.amount, 0)
  return (
    <fieldset className="sl-allocation" disabled={disabled}>
      <legend>
        {label} · {total}
      </legend>
      <div className="sl-allocation-bar" aria-hidden>
        {items.map((item, i) => (
          <span key={item.id} style={{ flex: item.amount, opacity: 1 - (i % 4) * 0.22 }} />
        ))}
      </div>
      {items.map((item) => (
        <div key={item.id}>
          <label>
            <span>{item.label}</span>
            <input
              type="range"
              min={0}
              max={item.locked ? item.amount : limit}
              value={item.amount}
              disabled={item.locked || available.length < 2 || !limit}
              onPointerDown={() => {
                start.current = items
              }}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onLostPointerCapture={endDrag}
              onBlur={endDrag}
              onKeyDown={endDrag}
              onChange={(e) => set(rebalance(start.current ?? items, item.id, e.target.valueAsNumber))}
            />
          </label>
          <span>{item.amount}</span>
          <Button
            tone="quiet"
            aria-label={"Lock " + item.label}
            aria-pressed={!!item.locked}
            onClick={() => {
              endDrag()
              set(items.map((i) => (i.id === item.id ? { ...i, locked: !i.locked } : i)))
            }}
          >
            {item.locked ? "Locked" : "Lock"}
          </Button>
        </div>
      ))}
    </fieldset>
  )
}
