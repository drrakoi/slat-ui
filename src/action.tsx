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
export function Button(props: ButtonProps) {
  if (props.onRun) return <RunButton {...props} onRun={props.onRun} />
  const { tone = "plain", icon, className, children, onRun, ...rest } = props
  return (
    <button type="button" {...rest} className={cx("sl-btn", className)} data-tone={tone}>
      <span className="sl-face">
        {icon}
        {children}
      </span>
    </button>
  )
}

function RunButton({
  tone = "plain",
  icon,
  onRun,
  onClick,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps & { onRun: NonNullable<ButtonProps["onRun"]> }) {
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
      ref={morph}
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
        if (e.defaultPrevented) return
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
      <span className="sl-vh" role="status">
        {state.said}
      </span>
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
export function ButtonGroup({
  label,
  children,
  onPreview,
}: {
  label: string
  children: ReactNode
  /** Preview a direct child's button value. Null restores the committed value. */
  onPreview?: (value: string | null) => void
}) {
  const preview = (target: EventTarget, group: HTMLElement) => {
    const button = (target as Element).closest<HTMLButtonElement>("button[value]:enabled")
    onPreview?.(button?.parentElement === group ? button.value : null)
  }
  return (
    <div
      className="sl-group"
      role="group"
      aria-label={label}
      data-preview={onPreview ? "" : undefined}
      onPointerOver={onPreview && ((e) => preview(e.target, e.currentTarget))}
      onPointerLeave={onPreview && (() => onPreview(null))}
      onFocus={onPreview && ((e) => preview(e.target, e.currentTarget))}
      onBlur={
        onPreview &&
        ((e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) onPreview(null)
        })
      }
      onKeyDown={
        onPreview &&
        ((e) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) || e.defaultPrevented) return
          const buttons = [...e.currentTarget.querySelectorAll<HTMLButtonElement>(":scope > button:enabled")]
          const at = buttons.indexOf(e.target as HTMLButtonElement)
          if (at < 0) return
          e.preventDefault()
          const forward = (e.key === "ArrowRight") !== e.currentTarget.matches(":dir(rtl)")
          buttons[
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? buttons.length - 1
                : (at + (forward ? 1 : -1) + buttons.length) % buttons.length
          ]?.focus()
        })
      }
    >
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
/** Inline confirmation. The button grows into the question, then into the result, with Undo if you pass one. */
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
export function AlertDialog({
  review,
  confirmDisabled,
  onDismiss,
  description,
  label,
  icon,
  question = "Are you sure?",
  confirm = "Yes",
  keep = "Cancel",
  done = "Done",
  disabled,
  onConfirm,
  onUndo,
}: ComponentProps<typeof Confirm> & {
  description?: ReactNode
  review?: ReactNode
  confirmDisabled?: boolean
  onDismiss?: () => void
}) {
  const cancel = useRef<HTMLButtonElement>(null)
  const modal = useRef<HTMLDialogElement>(null),
    title = useId()
  const [state, set] = useState<"ready" | "busy" | "failed" | "done">("ready")
  const result = useRef<HTMLSpanElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const previous = useRef(state)
  useEffect(() => {
    if (state === "done") result.current?.focus({ preventScroll: true })
    if (previous.current === "done" && state === "ready") trigger.current?.focus({ preventScroll: true })
    previous.current = state
  }, [state])
  const busy = state === "busy"
  const submit = async () => {
    if (busy || disabled || confirmDisabled) return
    set("busy")
    try {
      await onConfirm()
      modal.current?.close()
      set("done")
    } catch {
      set("failed")
    }
  }
  return (
    <>
      {state === "done" ? (
        <span className="sl-result" ref={result} tabIndex={-1} role="status">
          <CheckIcon />
          {done}
          {onUndo && (
            <Button
              onClick={() => {
                onUndo()
                set("ready")
              }}
            >
              Undo
            </Button>
          )}
        </span>
      ) : (
        <Button
          ref={trigger}
          icon={icon}
          disabled={disabled}
          tone="danger"
          aria-haspopup="dialog"
          onClick={() => {
            set("ready")
            modal.current?.showModal()
            if (review) cancel.current?.focus({ preventScroll: true })
          }}
        >
          {label}
        </Button>
      )}
      <dialog
        ref={modal}
        className="sl-alert-dialog"
        role="alertdialog"
        aria-labelledby={title}
        aria-describedby={description ? title + "-note" : undefined}
        onCancel={(e) => {
          e.stopPropagation()
          if (busy) e.preventDefault()
          else onDismiss?.()
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation()
        }}
      >
        <div className="sl-decision" aria-busy={busy}>
          <span aria-hidden>{icon ?? <WarnIcon />}</span>
          <h2 id={title}>{question}</h2>
          {description && (
            <div id={title + "-note"} className="sl-decision-note">
              {description}
            </div>
          )}
          {review && (
            <div className="sl-decision-review" inert={busy}>
              {review}
            </div>
          )}
          {state === "failed" && <p role="alert">Couldn’t complete this action. Try again.</p>}
        </div>
        <footer className="sl-decision-actions">
          <Button
            ref={cancel}
            disabled={busy}
            onClick={() => {
              modal.current?.close()
              onDismiss?.()
            }}
          >
            {keep}
          </Button>
          <button
            type="button"
            className="sl-btn"
            data-tone="stop"
            disabled={busy || disabled || confirmDisabled}
            onClick={submit}
          >
            {busy ? "Working…" : confirm}
          </button>
        </footer>
      </dialog>
    </>
  )
}

export type Action = {
  /** Short description of the result, shown before committing. */
  hint?: string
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
      data-hint={i.hint ? "" : undefined}
      disabled={i.disabled}
      onClick={() => {
        after()
        i.onSelect()
      }}
    >
      {i.icon}
      <span>
        {i.label}
        {i.hint && <small className="sl-action-hint">{i.hint}</small>}
      </span>
      {i.keys && <kbd className="sl-kbd">{i.keys}</kbd>}
    </button>
  ))

/** A menu that grows out of its button and stays joined to it. */
export function DropdownMenu({
  label,
  icon,
  iconOnly,
  slide,
  items,
  open,
  onOpenChange,
  align,
}: {
  label: string
  icon?: ReactNode
  iconOnly?: boolean
  /** Press and slide onto an action. Destructive actions still require a separate click. */
  slide?: boolean
  items: Action[]
  open?: boolean
  onOpenChange?: (o: boolean) => void
  align?: "start" | "end"
}) {
  const [on, set] = useControlled(open, false, onOpenChange),
    trigger = useRef<HTMLButtonElement>(null),
    id = useId()
  const marked = useRef<HTMLButtonElement | null>(null)
  const mark = (target: Element | null) => {
    const hit = target?.closest<HTMLButtonElement>('button[role="menuitem"]:enabled')
    const next = hit?.closest('[role="menu"]')?.id === id ? hit : null
    if (next !== marked.current) {
      marked.current?.removeAttribute("data-slide")
      next?.setAttribute("data-slide", "")
      marked.current = next
    }
    return next
  }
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
        style={slide ? { touchAction: "pinch-zoom" } : undefined}
        onPointerDown={
          slide
            ? (e) => {
                if (!e.isPrimary || e.button !== 0) return
                e.preventDefault()
                e.currentTarget.setPointerCapture(e.pointerId)
                e.currentTarget.focus({ preventScroll: true })
                set(!on)
              }
            : undefined
        }
        onPointerMove={
          slide
            ? (e) => {
                if (on && e.currentTarget.hasPointerCapture(e.pointerId))
                  mark(document.elementFromPoint(e.clientX, e.clientY))
              }
            : undefined
        }
        onPointerUp={
          slide
            ? (e) => {
                if (!on || !e.currentTarget.hasPointerCapture(e.pointerId)) return
                const target = document.elementFromPoint(e.clientX, e.clientY)
                const item = mark(target)
                if (item?.dataset.tone === "danger") item.focus()
                else if (item) item.click()
                else if (!target?.closest(".sl-join-face") && !e.currentTarget.contains(target)) set(false)
              }
            : undefined
        }
        onLostPointerCapture={
          slide
            ? () => {
                mark(null)
              }
            : undefined
        }
        onPointerCancel={slide ? () => set(false) : undefined}
        onClick={(e) => {
          if (!slide || !e.detail) set(!on)
        }}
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
      onKeyDown={(e) => {
        if (e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey)) {
          e.preventDefault()
          root.current?.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }))
        }
      }}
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
      <Joined
        open={on}
        onClose={() => set(false)}
        anchor={dot}
        copy={null}
        className="sl-context"
        role="menu"
        label={label}
        focus
      >
        <div className="sl-menu" onKeyDown={rove}>
          <strong aria-hidden>{label}</strong>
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
