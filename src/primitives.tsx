"use client"

import { useId, type ComponentProps, type ReactNode } from "react"
import { cx, useControlled } from "./core"
import { Fold } from "./fold"
import { Fuse } from "./motion"

type Space = "none" | "xs" | "sm" | "md" | "lg" | "xl"
type BoxProps = ComponentProps<"div">
type Layout = BoxProps & { gap?: Space }
export function Surface({
  padding = "md",
  radius = "md",
  raised,
  className,
  ...props
}: BoxProps & {
  padding?: Space
  radius?: "sm" | "md" | "lg"
  raised?: boolean
}) {
  return (
    <div
      {...props}
      className={cx("sl-surface", className)}
      data-padding={padding}
      data-radius={radius}
      data-raised={raised}
    />
  )
}
export function Stack({ gap = "sm", className, ...props }: Layout) {
  return <div {...props} data-gap={gap} className={cx("sl-stack", className)} />
}
export function Inline({ gap = "sm", className, ...props }: Layout) {
  return <div {...props} data-gap={gap} className={cx("sl-inline", className)} />
}
export function Pressable({ className, ...props }: ComponentProps<"button">) {
  return <button type="button" {...props} className={cx("sl-pressable", className)} />
}
export function VisuallyHidden({ className, ...props }: ComponentProps<"span">) {
  return <span {...props} className={cx("sl-vh", className)} />
}
export const Reveal = Fold

type Selection<T> = { value?: T; defaultValue?: T; onValueChange?: (value: T) => void }
type CollectionProps = {
  label: string
  name?: string
  disabled?: boolean
  options: readonly { value: string; label: ReactNode; disabled?: boolean }[]
  className?: string
} & (({ selection?: "single" } & Selection<string>) | ({ selection: "multiple" } & Selection<string[]>))

/** Native radios or checkboxes with custom option content. */
export function Collection(props: CollectionProps & { connected?: boolean }) {
  const id = useId()
  const many = props.selection === "multiple"
  const [current, set] = useControlled<string | string[] | undefined>(
    props.value,
    props.defaultValue ?? (many ? [] : undefined),
    (next) => {
      if (props.selection === "multiple") {
        if (Array.isArray(next)) props.onValueChange?.(next)
      } else if (typeof next === "string") props.onValueChange?.(next)
    },
  )
  const values = current === undefined ? [] : Array.isArray(current) ? current : [current]
  return (
    <fieldset
      className={cx("sl-collection", props.className)}
      disabled={props.disabled}
      aria-label={props.label}
    >
      {props.connected && (
        <Fuse one={!many} at={JSON.stringify([current, props.options.map((o) => o.value)])} />
      )}
      {props.options.map(({ value, label, disabled }) => (
        <label key={value} data-fuse={values.includes(value)}>
          <input
            className="sl-vh"
            type={many ? "checkbox" : "radio"}
            name={props.name ?? id}
            value={value}
            disabled={disabled}
            checked={values.includes(value)}
            onChange={(e) =>
              set(!many ? value : e.target.checked ? [...values, value] : values.filter((v) => v !== value))
            }
          />
          {label}
        </label>
      ))}
    </fieldset>
  )
}
export function Cluster(props: CollectionProps) {
  return <Collection {...props} connected />
}
