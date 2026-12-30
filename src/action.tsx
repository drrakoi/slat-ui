"use client"
import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react"
import { cx, useControlled } from "./core"
import { CheckIcon, DownIcon, WarnIcon } from "./icons"
import { Joined, rove } from "./join"
import { useMorph } from "./motion"

export type Tone = "plain" | "act" | "danger" | "quiet"
type ButtonProps = Omit<ComponentProps<"button">, "onError"> & {
  tone?: Tone
  icon?: ReactNode
  /** Async work. The button shows it is busy, then says what happened: return the words to show.
   *  If it throws, the button shows the error message. This replaces most toasts. */
  onRun?: () => Promise<string | void>
}
export function Button({
  tone = "plain",
  icon,
  onRun,
  onClick,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  const [state, setState] = useState<{ busy?: boolean; said?: string; bad?: boolean }>({})
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const live = useRef(true)
  const phase = state.busy ? "busy" : state.said ? `said ${state.said}` : "rest"
  const morph = useMorph<HTMLButtonElement>(phase)
  useEffect(() => {
    live.current = true
    return () => {
      live.current = false
      clearTimeout(timer.current)
    }
  }, [])
  return (
    <button
      type="button"
      {...rest}
      ref={onRun ? morph : rest.ref}
      disabled={disabled}
      className={cx("sl-btn", className)}
      data-tone={state.bad ? "danger" : tone}
      data-state={state.said ? (state.bad ? "bad" : "good") : undefined}
      aria-busy={state.busy || undefined}
      onClick={async (e) => {
        if (state.busy) {
          e.preventDefault()
          return
        }
        onClick?.(e)
        if (!onRun || e.defaultPrevented) return
        clearTimeout(timer.current)
        setState({ busy: true })
        let next: typeof state
        try {
          next = { said: (await onRun()) || undefined }
        } catch (err) {
          next = { bad: true, said: err instanceof Error ? err.message : "That did not work" }
        }
        if (!live.current) return
        setState(next)
        if (next.said) timer.current = setTimeout(() => setState({}), next.bad ? 6000 : 2600)
      }}
    >
      <span key={phase} className={phase === "rest" ? "sl-face" : "sl-face sl-swap"}>
        {state.busy ? (
          <i className="sl-ring" />
        ) : state.said ? (
          state.bad ? (
            <WarnIcon size={16} />
          ) : (
            <CheckIcon size={16} className="sl-draw" />
          )
        ) : (
          icon
        )}
        {state.busy ? <span className="sl-vh">Working</span> : (state.said ?? children)}
      </span>
      {onRun && (
        <span className="sl-vh" role="status">
          {state.said}
        </span>
      )}
    </button>
  )
}

/** An icon button. `reveal` slides its name out on hover and focus; otherwise the name is only for screen readers. */
export function IconButton({
  icon,
  label,
  reveal,
  className,
  ...rest
}: Omit<ButtonProps, "children" | "onRun" | "icon"> & { icon: ReactNode; label: string; reveal?: boolean }) {
  return (
    <Button
      {...rest}
      aria-label={label}
      title={reveal ? undefined : label}
      className={cx("sl-icon", className)}
      icon={icon}
    >
      {reveal && (
        <span className="sl-foldx" aria-hidden>
          <span>
            <span>{label}</span>
          </span>
        </span>
      )}
    </Button>
  )
}
export function ButtonGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="sl-group" role="group" aria-label={label}>
      {children}
    </div>
  )
}
export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  ...rest
}: Omit<ButtonProps, "onRun"> & {
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (p: boolean) => void
}) {
  const [on, set] = useControlled(pressed, defaultPressed, onPressedChange)
  return (
    <Button
      {...rest}
      className={cx("sl-toggle", rest.className)}
      aria-pressed={on}
      onClick={(e) => {
        rest.onClick?.(e)
        if (!e.defaultPrevented) set(!on)
      }}
    />
  )
}
/** Replaces Alert Dialog. The button grows into the question, then into the result, with Undo if you pass one. */
export function Confirm({
  label,
  icon,
  question = "Are you sure?",
  confirm = "Yes",
  keep = "Cancel",
  done = "Done",
  onConfirm,
  onUndo,
  disabled,
}: {
  label: string
  icon?: ReactNode
  question?: ReactNode
  confirm?: string
  keep?: string
  done?: string
  disabled?: boolean
  onConfirm: () => void | Promise<void>
  onUndo?: () => void
}) {
  const [mode, setMode] = useState<"idle" | "ask" | "busy" | "done" | "bad">("idle")
  const root = useMorph<HTMLSpanElement>(mode)
  const moved = useRef(false)
  const go = (m: typeof mode) => {
    moved.current = true
    setMode(m)
  }
  useEffect(() => {
    if (moved.current) root.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true })
  }, [mode, root])
  const run = async () => {
    go("busy")
    try {
      await onConfirm()
      go("done")
    } catch {
      go("bad")
    }
  }
  return (
    <span
      ref={root}
      className="sl-confirm"
      role="group"
      aria-label={label}
      data-mode={mode}
      onKeyDown={(e) => {
        if (e.key === "Escape" && mode === "ask") {
          e.stopPropagation()
          go("idle")
        }
      }}
    >
      <span role="status" className="sl-vh">
        {{ idle: "", ask: question, busy: "Working", done, bad: "That did not work" }[mode]}
      </span>
      <span key={mode} className={moved.current ? "sl-face sl-swap" : "sl-face"}>
        {mode === "idle" && (
          <button
            type="button"
            className="sl-btn"
            data-tone="danger"
            disabled={disabled}
            onClick={() => go("ask")}
          >
            <span className="sl-face">
              {icon}
              {label}
            </span>
          </button>
        )}
        {mode === "ask" && (
          <>
            <span aria-hidden>{question}</span>
            <button type="button" className="sl-btn" onClick={() => go("idle")}>
              {keep}
            </button>
            <button type="button" className="sl-btn" data-tone="stop" onClick={run}>
              {confirm}
            </button>
          </>
        )}
        {mode === "busy" && (
          <span aria-hidden>
            <i className="sl-ring" />
          </span>
        )}
        {mode === "done" && (
          <>
            <span aria-hidden className="sl-ok">
              <CheckIcon size={16} className="sl-draw" />
              {done}
            </span>
            {onUndo && (
              <button
                type="button"
                className="sl-btn"
                onClick={() => {
                  onUndo()
                  go("idle")
                }}
              >
                Undo
              </button>
            )}
          </>
        )}
        {mode === "bad" && (
          <>
            <span aria-hidden>That did not work</span>
            <button type="button" className="sl-btn" onClick={() => go("ask")}>
              Try again
            </button>
          </>
        )}
      </span>
    </span>
  )
}
export const AlertDialog = Confirm

export type Action = {
  label: string
  icon?: ReactNode
  onSelect: () => void
  tone?: "danger"
  disabled?: boolean
  keys?: string
}
const Items = ({ items, after }: { items: Action[]; after: () => void }) =>
  items.map((i) => (
    <button
      type="button"
      role="menuitem"
      key={i.label}
      className="sl-item-btn"
      data-tone={i.tone}
      disabled={i.disabled}
      onClick={() => {
        after()
        i.onSelect()
      }}
    >
      {i.icon}
      <span>{i.label}</span>
      {i.keys && <kbd className="sl-kbd">{i.keys}</kbd>}
    </button>
  ))

/** A menu that grows out of its button and stays joined to it. */
export function DropdownMenu({
  label,
  icon,
  iconOnly,
  items,
  open,
  onOpenChange,
  align,
}: {
  label: string
  icon?: ReactNode
  iconOnly?: boolean
  items: Action[]
  open?: boolean
  onOpenChange?: (o: boolean) => void
  align?: "start" | "end"
}) {
  const [on, set] = useControlled(open, false, onOpenChange),
    trigger = useRef<HTMLButtonElement>(null),
    id = useId()
  const face = (
    <span className="sl-face">
      {icon}
      {!iconOnly && label}
      {!iconOnly && <DownIcon size={15} className="sl-flip" />}
    </span>
  )
  return (
    <>
      <Button
        ref={trigger}
        className={iconOnly ? "sl-icon" : undefined}
        aria-haspopup="menu"
        aria-expanded={on}
        aria-controls={on ? id : undefined}
        aria-label={iconOnly ? label : undefined}
        onClick={() => set(!on)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault()
            set(true)
          }
        }}
      >
        {face}
      </Button>
      <Joined
        open={on}
        onClose={() => set(false)}
        anchor={trigger}
        copy={face}
        id={id}
        role="menu"
        label={label}
        align={align}
        focus
      >
        <div className="sl-menu" onKeyDown={rove}>
          <Items
            items={items}
            after={() => {
              set(false)
              trigger.current?.focus({ preventScroll: true })
            }}
          />
        </div>
      </Joined>
    </>
  )
}
export function Menubar({ label, menus }: { label: string; menus: { label: string; items: Action[] }[] }) {
  const [on, set] = useState<string | null>(null)
  return (
    <div className="sl-row-set" role="group" aria-label={label}>
      {menus.map((m) => (
        <DropdownMenu
          key={m.label}
          {...m}
          open={on === m.label}
          onOpenChange={(o) => set((c) => (o ? m.label : c === m.label ? null : c))}
        />
      ))}
    </div>
  )
}
/** Right-click, Shift+F10 or the menu key. The menu grows out of the point that was pressed. */
export function ContextMenu({
  label,
  items,
  children,
}: {
  label: string
  items: Action[]
  children: ReactNode
}) {
  const [on, set] = useState(false),
    dot = useRef<HTMLSpanElement>(null),
    from = useRef<HTMLElement | null>(null),
    root = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={root}
      className="sl-ctx"
      data-open={on}
      onContextMenu={(e) => {
        e.preventDefault()
        const r = root.current!.getBoundingClientRect(),
          key = e.clientX === 0 && e.clientY === 0
        dot.current!.style.left = `${key ? 24 : e.clientX - r.left - 7}px`
        dot.current!.style.top = `${key ? r.height / 2 : e.clientY - r.top - 7}px`
        from.current = document.activeElement as HTMLElement
        set(true)
      }}
    >
      {children}
      <span ref={dot} className="sl-ctx-dot" />
      <Joined open={on} onClose={() => set(false)} anchor={dot} copy={null} role="menu" label={label} focus>
        <div className="sl-menu" onKeyDown={rove}>
          <Items
            items={items}
            after={() => {
              set(false)
              from.current?.focus({ preventScroll: true })
            }}
          />
        </div>
      </Joined>
    </div>
  )
}
